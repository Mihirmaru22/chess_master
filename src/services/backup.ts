import { db, CURRENT_DB_VERSION, TABLE_NAMES, type TableName } from '../db/schema';
import { checkFen } from '../chess/validation';

export const BACKUP_FORMAT = 'chess-quest-backup';
export const MAX_BACKUP_BYTES = 50 * 1024 * 1024;

export interface BackupFile {
  format: typeof BACKUP_FORMAT;
  schemaVersion: number;
  appVersion: string;
  exportedAt: string;
  tables: Partial<Record<TableName, unknown[]>>;
}

/** Export every user-data table as one JSON document. */
export async function exportAll(): Promise<BackupFile> {
  const tables: Partial<Record<TableName, unknown[]>> = {};
  await db.transaction('r', TABLE_NAMES.map((t) => db.table(t)), async () => {
    for (const t of TABLE_NAMES) tables[t] = await db.table(t).toArray();
  });
  // Never put secrets into a file that may be shared or synced: the optional
  // Lichess token stays only in this browser.
  tables.settings = (tables.settings ?? []).filter((r) => (r as { key?: string }).key !== 'lichessToken');
  return { format: BACKUP_FORMAT, schemaVersion: CURRENT_DB_VERSION, appVersion: '1.0.0', exportedAt: new Date().toISOString(), tables };
}

type Validator = (row: Record<string, unknown>) => string | null;

const isNum = (v: unknown) => typeof v === 'number' && Number.isFinite(v);
const isStr = (v: unknown, max = 100_000) => typeof v === 'string' && v.length <= max;
const isArr = (v: unknown) => Array.isArray(v);
const fenOk = (v: unknown) => isStr(v, 120) && checkFen(v as string).ok;

/** Minimal structural validation for each table. Unknown tables are rejected. */
const VALIDATORS: Record<TableName, Validator> = {
  profile: (r) => (r.id === 'me' && isStr(r.name, 80) && isNum(r.createdAt) && isNum(r.puzzleRating) ? null : 'invalid profile'),
  lessonProgress: (r) => (isStr(r.lessonId, 100) && isStr(r.status, 20) ? null : 'invalid lesson progress'),
  puzzleAttempts: (r) => (isStr(r.puzzleId, 40) && typeof r.correct === 'boolean' && isNum(r.createdAt) ? null : 'invalid puzzle attempt'),
  games: (r) => (isStr(r.pgn, 200_000) && isArr(r.moves) && (r.moves as unknown[]).every((m) => isStr(m, 10)) && fenOk(r.startFen) ? null : 'invalid game'),
  gameAnalysis: (r) => (isNum(r.gameId) && isNum(r.ply) && fenOk(r.fen) ? null : 'invalid analysis row'),
  reviewCards: (r) => (fenOk(r.fen) && isArr(r.solution) && isNum(r.nextReviewAt) && isStr(r.dedupeKey, 200) ? null : 'invalid review card'),
  reviewLogs: (r) => (isNum(r.cardId) && isNum(r.reviewedAt) ? null : 'invalid review log'),
  dailyMissions: (r) => (isStr(r.id, 40) && isStr(r.date, 10) && isNum(r.target) && isNum(r.progress) ? null : 'invalid mission'),
  achievements: (r) => (isStr(r.id, 60) && isNum(r.unlockedAt) ? null : 'invalid achievement'),
  trainingSessions: (r) => (isStr(r.date, 10) && isNum(r.duration) && (r.duration as number) >= 0 && (r.duration as number) < 86_400 ? null : 'invalid session'),
  xpEvents: (r) => (isNum(r.amount) && (r.amount as number) >= 0 && (r.amount as number) <= 1000 && isStr(r.source, 40) ? null : 'invalid XP event'),
  openingRepertoire: (r) => (isStr(r.openingName, 200) && isArr(r.moves) ? null : 'invalid repertoire entry'),
  settings: (r) => (isStr(r.key, 60) && r.key !== 'lichessToken' ? null : 'invalid setting'),
  socraticAnswers: (r) => (isStr(r.treeId, 60) && typeof r.correct === 'boolean' ? null : 'invalid answer'),
  externalTasks: (r) => (isStr(r.id, 80) && isStr(r.status, 10) ? null : 'invalid external task'),
  ratingSnapshots: (r) => (isNum(r.rating) && isNum(r.date) && isStr(r.source, 60) ? null : 'invalid rating snapshot'),
  endgameProgress: (r) => (isStr(r.exerciseId, 80) && isNum(r.attempts) ? null : 'invalid endgame progress'),
  diagnosticResults: (r) => (isNum(r.completedAt) && isArr(r.answers) ? null : 'invalid diagnostic result'),
  savedPositions: (r) => (fenOk(r.fen) && isStr(r.title, 200) ? null : 'invalid saved position'),
};

export type ImportCheck = { ok: true; backup: BackupFile; counts: Record<string, number> } | { ok: false; error: string };

/** Parse and validate a backup file without touching the database. */
export function validateBackup(text: string): ImportCheck {
  if (text.length > MAX_BACKUP_BYTES) return { ok: false, error: 'The file is too large to be a Chess Quest backup.' };
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    return { ok: false, error: 'The file is not valid JSON.' };
  }
  if (!data || typeof data !== 'object') return { ok: false, error: 'The file is not a Chess Quest backup.' };
  const b = data as Partial<BackupFile>;
  if (b.format !== BACKUP_FORMAT) return { ok: false, error: 'The file is not a Chess Quest backup.' };
  if (!isNum(b.schemaVersion) || (b.schemaVersion as number) > CURRENT_DB_VERSION) {
    return { ok: false, error: 'This backup was made by a newer version of Chess Quest.' };
  }
  if (!b.tables || typeof b.tables !== 'object') return { ok: false, error: 'The backup has no data.' };
  const counts: Record<string, number> = {};
  for (const [name, rows] of Object.entries(b.tables)) {
    if (!(TABLE_NAMES as readonly string[]).includes(name)) return { ok: false, error: `Unknown table "${name.slice(0, 40)}".` };
    if (!Array.isArray(rows)) return { ok: false, error: `Table "${name}" is not a list.` };
    const v = VALIDATORS[name as TableName];
    for (let i = 0; i < rows.length; i++) {
      const row = rows[i];
      if (!row || typeof row !== 'object' || Array.isArray(row)) return { ok: false, error: `Row ${i + 1} of "${name}" is not an object.` };
      const err = v(row as Record<string, unknown>);
      if (err) return { ok: false, error: `Row ${i + 1} of "${name}": ${err}.` };
      for (const k of Object.keys(row)) if (k === '__proto__' || k === 'constructor' || k === 'prototype') return { ok: false, error: 'The backup contains forbidden keys.' };
    }
    counts[name] = rows.length;
  }
  return { ok: true, backup: b as BackupFile, counts };
}

/**
 * Replace all user data with the backup in a single transaction: if anything
 * fails, nothing is changed.
 */
export async function restoreBackup(backup: BackupFile): Promise<void> {
  await db.transaction('rw', TABLE_NAMES.map((t) => db.table(t)), async () => {
    for (const t of TABLE_NAMES) await db.table(t).clear();
    for (const t of TABLE_NAMES) {
      const rows = backup.tables[t];
      if (rows && rows.length) await db.table(t).bulkAdd(rows);
    }
  });
}

export async function resetAllData(): Promise<void> {
  await db.transaction('rw', TABLE_NAMES.map((t) => db.table(t)), async () => {
    for (const t of TABLE_NAMES) await db.table(t).clear();
  });
}

export function downloadText(filename: string, text: string, mime = 'application/json') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

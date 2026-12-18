import { beforeEach, describe, expect, it } from 'vitest';
import Dexie from 'dexie';
import { ChessQuestDB, SCHEMA_V1, db } from './schema';
import { exportAll, resetAllData, restoreBackup, validateBackup } from '../services/backup';
import { defaultProfile, saveProfile } from '../services/profile';
import { getSettings, setSetting, DEFAULT_SETTINGS } from '../services/settings';
import { addReviewCard, answerReview, dueCount, isCorrectAnswer } from '../services/reviews';
import { completeLesson } from '../services/lessons';
import { ensureTodayMissions, recordActivity } from '../services/activity';
import { importPgnGames } from '../services/games';
import { loadAnalytics } from '../services/analytics';
import { loadDashboard } from '../services/dashboard';
import { LESSONS } from '../content/curriculum';
import { totalXp } from '../services/stats';

const FEN_FORK = 'r5k1/8/8/8/8/8/8/3QK3 w - - 0 1'; // Qd5+ forks king and rook

beforeEach(async () => {
  await resetAllData();
  await saveProfile(defaultProfile('Tester'));
});

describe('migrations', () => {
  it('upgrades a v1 database to v2 and backfills new fields', async () => {
    const name = `mig-${Math.random()}`;
    const v1 = new Dexie(name);
    v1.version(1).stores(SCHEMA_V1);
    await v1.open();
    await v1.table('profile').put({ id: 'me', name: 'Old', createdAt: 1 });
    await v1.table('settings').put({ key: 'puzzleRating', value: 1234 });
    await v1.table('reviewCards').add({ dedupeKey: 'k', fen: FEN_FORK, solution: ['Qd5+'], category: 'missed-mate', nextReviewAt: 0, sourceType: 'game', status: 'new' });
    v1.close();

    const v2 = new ChessQuestDB(name);
    await v2.open();
    expect(v2.verno).toBe(2);
    const card = (await v2.reviewCards.toArray())[0]!;
    expect(card.priority).toBeGreaterThan(0);
    expect(card.lapses).toBe(0);
    const p = await v2.profile.get('me');
    expect(p?.puzzleRating).toBe(1234);
    expect(await v2.settings.get('puzzleRating')).toBeUndefined();
    // New v2 tables exist and are usable.
    await v2.savedPositions.add({ fen: FEN_FORK, title: 't', note: '', source: 'x', createdAt: 1 });
    expect(await v2.savedPositions.count()).toBe(1);
    v2.close();
  });
});

describe('empty database handling', () => {
  it('returns defaults and empty data instead of failing', async () => {
    await resetAllData();
    expect(await getSettings()).toEqual(DEFAULT_SETTINGS);
    expect(await dueCount()).toBe(0);
    expect(await totalXp()).toBe(0);
    const a = await loadAnalytics('6m');
    expect(a.weeklyMinutes).toEqual([]);
    expect(a.puzzleRating).toEqual([]);
    expect(a.platform).toEqual([]);
    expect(a.gamesMonthly).toEqual([]);
    await expect(loadDashboard()).resolves.toBeTruthy();
  });
});

describe('persistence across reloads', () => {
  it('sees data written before a "refresh" (new connection to the same database)', async () => {
    await setSetting('theme', 'light');
    await addReviewCard({ sourceType: 'manual', sourceId: '1', fen: FEN_FORK, solution: ['Qd5+'], category: 'position', explanation: 'fork', themes: [] });
    db.close();
    const reopened = new ChessQuestDB();
    await reopened.open();
    expect((await reopened.settings.get('theme'))?.value).toBe('light');
    expect(await reopened.reviewCards.count()).toBe(1);
    reopened.close();
    await db.open();
  });
});

describe('export and import', () => {
  it('round-trips every table and never exports the Lichess token', async () => {
    await setSetting('lichessToken', 'secret-token');
    await setSetting('theme', 'light');
    await addReviewCard({ sourceType: 'manual', sourceId: '1', fen: FEN_FORK, solution: ['Qd5+'], category: 'position', explanation: 'fork', themes: [] });
    await recordActivity({ xp: { source: 'lesson', refId: 'x', amount: 50, reason: 'test' } });
    const json = JSON.stringify(await exportAll());
    expect(json).not.toContain('secret-token');

    const check = validateBackup(json);
    expect(check.ok).toBe(true);
    if (!check.ok) return;
    await resetAllData();
    expect(await db.reviewCards.count()).toBe(0);
    await restoreBackup(check.backup);
    expect(await db.reviewCards.count()).toBe(1);
    expect((await db.profile.get('me'))?.name).toBe('Tester');
    expect((await getSettings()).theme).toBe('light');
    expect(await totalXp()).toBe(50);
  });

  it('rejects invalid or malicious backups without touching the database', async () => {
    const good = await exportAll();
    const cases: [string, string][] = [
      ['not json', '{oops'],
      ['wrong format', JSON.stringify({ ...good, format: 'other' })],
      ['newer schema', JSON.stringify({ ...good, schemaVersion: 99 })],
      ['unknown table', JSON.stringify({ ...good, tables: { ...good.tables, evil: [] } })],
      ['bad FEN', JSON.stringify({ ...good, tables: { reviewCards: [{ fen: 'not a fen', solution: [], nextReviewAt: 0, dedupeKey: 'x' }] } })],
      ['rows not a list', JSON.stringify({ ...good, tables: { games: {} } })],
      ['proto key', `{"format":"chess-quest-backup","schemaVersion":2,"appVersion":"1","exportedAt":"x","tables":{"settings":[{"key":"a","__proto__":{"x":1}}]}}`],
      ['token in settings', JSON.stringify({ ...good, tables: { settings: [{ key: 'lichessToken', value: 'x' }] } })],
      ['xp out of range', JSON.stringify({ ...good, tables: { xpEvents: [{ amount: 1e9, source: 'lesson' }] } })],
    ];
    for (const [label, text] of cases) {
      const r = validateBackup(text);
      expect(r.ok, label).toBe(false);
    }
    expect((await db.profile.get('me'))?.name).toBe('Tester');
  });
});

describe('review cards', () => {
  it('dedupes positions and promotes repeated game blunders', async () => {
    const input = { sourceType: 'game' as const, sourceId: 'g1', fen: FEN_FORK, solution: ['Qd5+'], category: 'blunder' as const, explanation: 'x', themes: [] };
    const a = await addReviewCard(input);
    const b = await addReviewCard({ ...input, sourceId: 'g2' });
    expect(a.created).toBe(true);
    expect(b.created).toBe(false);
    expect((await db.reviewCards.get(a.id))?.category).toBe('repeated-blunder');
  });

  it('rejects illegal solutions and malformed FENs', async () => {
    await expect(addReviewCard({ sourceType: 'manual', sourceId: 'x', fen: FEN_FORK, solution: ['Qh8'], category: 'position', explanation: '', themes: [] })).rejects.toThrow();
    await expect(addReviewCard({ sourceType: 'manual', sourceId: 'x', fen: '8/8/8 w', solution: ['e4'], category: 'position', explanation: '', themes: [] })).rejects.toThrow();
  });

  it('a wrong answer is always scheduled as Again', async () => {
    const { id } = await addReviewCard({ sourceType: 'manual', sourceId: '1', fen: FEN_FORK, solution: ['Qd5+'], category: 'position', explanation: '', themes: [] });
    const card = (await db.reviewCards.get(id))!;
    expect(isCorrectAnswer(card, 'Qd5+')).toBe(true);
    expect(isCorrectAnswer(card, 'Qd8+')).toBe(false);
    const now = Date.now();
    await answerReview(id, 'easy', false, 'Qd8+', now);
    const after = (await db.reviewCards.get(id))!;
    expect(after.nextReviewAt - now).toBeLessThan(60 * 60 * 1000);
    expect(after.incorrectCount).toBe(1);
    await answerReview(id, 'good', true, 'Qd5+', now);
    expect((await db.reviewCards.get(id))!.correctCount).toBe(1);
    expect(await db.reviewLogs.count()).toBe(2);
  });
});

describe('lessons, XP and missions', () => {
  it('completes a lesson once for full XP and adds its review cards', async () => {
    const lesson = LESSONS.find((l) => l.id === 'p1-forks') ?? LESSONS[5]!;
    const r1 = await completeLesson(lesson, 1, 3);
    expect(r1.firstCompletion).toBe(true);
    expect(r1.xp).toBeGreaterThan(0);
    expect((await db.lessonProgress.get(lesson.id))?.status).toBe('completed');
    const r2 = await completeLesson(lesson, 1, 3);
    expect(r2.firstCompletion).toBe(false);
    expect(r2.xp).toBeLessThan(r1.xp);
  });

  it('daily missions are generated once per day and persist', async () => {
    const now = Date.now();
    const a = await ensureTodayMissions(now);
    const b = await ensureTodayMissions(now + 1000);
    expect(a.length).toBeGreaterThan(0);
    expect(b.map((m) => m.id)).toEqual(a.map((m) => m.id));
    await db.dailyMissions.update(a[0]!.id, { progress: 1 });
    const c = await ensureTodayMissions(now + 2000);
    expect(c[0]!.progress).toBe(1);
  });

  it('XP for the same source is capped per day', async () => {
    for (let i = 0; i < 40; i++) await recordActivity({ xp: { source: 'puzzle-repeat', refId: `r${i}`, amount: 2, reason: 't' } });
    expect(await totalXp()).toBeLessThanOrEqual(20);
  });
});

describe('PGN import', () => {
  const PGN = `[Event "Casual"]
[White "alice"]
[Black "bob"]
[Result "1-0"]
[Date "2024.05.01"]

1. e4 e5 2. Bc4 Nc6 3. Qh5 Nf6 4. Qxf7# 1-0`;

  it('imports valid games, detects the user colour and skips duplicates', async () => {
    const r = await importPgnGames(PGN, { username: 'alice' });
    expect(r.imported).toHaveLength(1);
    const g = (await db.games.get(r.imported[0]!))!;
    expect(g.userColor).toBe('w');
    expect(g.outcome).toBe('win');
    expect(g.moves).toHaveLength(7);
    const again = await importPgnGames(PGN, { username: 'alice' });
    expect(again.duplicates).toBe(1);
    expect(again.imported).toHaveLength(0);
  });

  it('rejects illegal games', async () => {
    const r = await importPgnGames('1. e4 e5 2. Ke3 Ke6 3. Qxh8 *');
    expect(r.imported).toHaveLength(0);
    expect(r.errors.length).toBe(1);
  });
});

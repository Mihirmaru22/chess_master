import { Chess } from 'chess.js';
import { db } from '../db/schema';
import type { GameAnalysisRow, GameAnalysisSummary, GameRecord } from '../db/types';
import { GameState, describeStatus, hangingPieces, pvToSan, uciToSan } from '../chess/game';
import { checkFen, splitPgnGames } from '../chess/validation';
import { getAnalysisEngine } from '../engine/service';
import type { UciEngine } from '../engine/engine';
import { toWhitePov, type Score } from '../engine/uci';
import { accuracyFromLosses, classifyMove, explainMove, gamePhase, type ClassifyThresholds } from '../analysis/classify';
import { identifyOpening } from '../content/openings';
import { recordActivity } from './activity';
import { addReviewCard } from './reviews';
import { getSettings } from './settings';
import { ANALYSIS_PROFILES } from '../engine/levels';

export async function saveGame(game: Omit<GameRecord, 'id'>): Promise<number> {
  const opening = await identifyOpening(game.startFen, game.moves).catch(() => null);
  return db.games.add({ ...game, ...(opening ? { opening: { eco: opening.eco, name: opening.name } } : {}) });
}

export interface AnalysisProgress {
  done: number;
  total: number;
}

const PIECE_NAMES: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen' };

/**
 * Analyse every position of a game with the local engine and store one
 * GameAnalysis row per move. Positions are analysed once each; the
 * evaluation after move N is the evaluation of position N+1.
 */
export async function analyzeGame(
  gameId: number,
  opts: { depth?: number; thresholds?: ClassifyThresholds; engine?: UciEngine; onProgress?: (p: AnalysisProgress) => void; signal?: AbortSignal } = {},
): Promise<GameAnalysisSummary> {
  const game = await db.games.get(gameId);
  if (!game) throw new Error('Game not found.');
  const settings = await getSettings();
  const depth = opts.depth ?? ANALYSIS_PROFILES[settings.analysisProfile].gameDepth;
  const thresholds = opts.thresholds ?? settings.thresholds;
  const engine = opts.engine ?? getAnalysisEngine();
  const g = GameState.fromMoves(game.startFen, game.moves);
  const fens = g.fens();
  const evals: { score: Score; best: string | null; pv: string[] }[] = [];

  for (let i = 0; i < fens.length; i++) {
    if (opts.signal?.aborted) throw new DOMException('Analysis cancelled', 'AbortError');
    const fen = fens[i]!;
    const c = new Chess(fen);
    if (c.isCheckmate()) {
      // Checkmate on the board: ±100000 is the "game over" sentinel (White POV).
      evals.push({ score: { type: 'cp', value: c.turn() === 'w' ? -100000 : 100000 }, best: null, pv: [] });
    } else if (c.isStalemate() || c.isInsufficientMaterial()) {
      evals.push({ score: { type: 'cp', value: 0 }, best: null, pv: [] });
    } else {
      const handle = engine.search({ fen, limits: { depth }, options: { multiPv: 1, hashMb: ANALYSIS_PROFILES[settings.analysisProfile].hashMb } });
      const onAbort = () => handle.cancel();
      opts.signal?.addEventListener('abort', onAbort);
      const res = await handle.promise;
      opts.signal?.removeEventListener('abort', onAbort);
      if (res.stopped && opts.signal?.aborted) throw new DOMException('Analysis cancelled', 'AbortError');
      const line = res.lines[0];
      const score = line?.score ? toWhitePov(line.score, c.turn()) : { type: 'cp' as const, value: 0 };
      evals.push({ score, best: res.bestMove, pv: line?.pv ?? (res.bestMove ? [res.bestMove] : []) });
    }
    opts.onProgress?.({ done: i + 1, total: fens.length });
  }

  const rows: GameAnalysisRow[] = [];
  const userLosses: number[] = [];
  const summary: GameAnalysisSummary = { blunders: 0, mistakes: 0, inaccuracies: 0, missedMates: 0, missedTactics: 0, avgWinLoss: 0, accuracy: 100, openingErrors: 0, endgameErrors: 0 };

  g.moves.forEach((mv, i) => {
    const before = evals[i]!;
    const after = evals[i + 1]!;
    const fen = fens[i]!;
    const c = new Chess(fen);
    const legal = c.moves({ verbose: true });
    const bestMove = before.best ? legal.find((m) => `${m.from}${m.to}${m.promotion ?? ''}` === before.best) : undefined;
    const phase = gamePhase(fen);
    const playedUci = `${mv.from}${mv.to}${mv.promotion ?? ''}`;
    const r = classifyMove(
      {
        color: mv.color,
        before: before.score,
        after: after.score,
        playedUci,
        bestUci: before.best,
        legalMoveCount: legal.length,
        bestIsForcing: Boolean(bestMove && (bestMove.captured || bestMove.san.includes('+') || bestMove.san.includes('#'))),
        ply: i,
        phase,
      },
      thresholds,
    );
    const hanging = (() => {
      const h = hangingPieces(mv.after, mv.color);
      const p = h[0] ? new Chess(mv.after).get(h[0] as never) : undefined;
      return p && (r.classification === 'mistake' || r.classification === 'blunder') ? PIECE_NAMES[p.type] ?? null : null;
    })();
    const bestSan = before.best ? uciToSan(fen, before.best) : null;
    const bestLine = pvToSan(fen, before.pv, 8);
    rows.push({
      gameId,
      ply: i,
      moveNumber: Math.floor(i / 2) + g.startMoveNumber(),
      color: mv.color,
      fen,
      playedMove: mv.san,
      playedUci,
      bestMove: bestSan,
      bestUci: before.best,
      bestLine,
      evalBefore: normalize(before.score),
      evalAfter: normalize(after.score),
      winBefore: r.winBefore,
      winAfter: r.winAfter,
      classification: r.classification,
      tags: r.tags,
      phase,
      explanation: explainMove({ classification: r.classification, tags: r.tags, played: mv.san, best: bestSan, bestLine, hangsPiece: hanging }),
    });
    const isUser = game.userColor === null || game.userColor === mv.color;
    if (isUser) {
      userLosses.push(r.loss);
      if (r.classification === 'blunder') summary.blunders++;
      if (r.classification === 'mistake') summary.mistakes++;
      if (r.classification === 'inaccuracy') summary.inaccuracies++;
      if (r.tags.includes('missed-mate')) summary.missedMates++;
      if (r.tags.includes('missed-tactic')) summary.missedTactics++;
      if (r.tags.includes('opening')) summary.openingErrors++;
      if (r.tags.includes('endgame')) summary.endgameErrors++;
    }
  });
  summary.avgWinLoss = userLosses.length ? Math.round((userLosses.reduce((a, b) => a + b, 0) / userLosses.length) * 10) / 10 : 0;
  summary.accuracy = accuracyFromLosses(userLosses);

  await db.transaction('rw', db.gameAnalysis, db.games, async () => {
    await db.gameAnalysis.where('gameId').equals(gameId).delete();
    await db.gameAnalysis.bulkAdd(rows);
    await db.games.update(gameId, { analyzed: true, analysisDepth: depth, summary });
  });
  await recordActivity({
    xp: { source: 'game-review', refId: `game-${gameId}`, amount: 35, reason: 'Game analysed' },
    mission: { type: 'analyze-game' },
  });
  return summary;
}

function normalize(s: Score): { type: 'cp' | 'mate'; value: number } {
  if (s.type === 'cp') return { type: 'cp', value: Math.max(-100000, Math.min(100000, s.value)) };
  return s;
}

/** Save a mistake from an analysed game to the spaced-repetition queue. */
export async function saveMistakeForReview(row: GameAnalysisRow, note?: string) {
  if (!row.bestMove) throw new Error('No engine move available for this position.');
  const category = row.tags.includes('missed-mate')
    ? 'missed-mate'
    : row.tags.includes('opening')
      ? 'opening-mistake'
      : row.tags.includes('endgame')
        ? 'endgame-mistake'
        : row.classification === 'blunder'
          ? 'blunder'
          : 'mistake';
  return addReviewCard({
    sourceType: 'game',
    sourceId: `${row.gameId}:${row.ply}`,
    fen: row.fen,
    solution: [row.bestMove],
    line: row.bestLine,
    category,
    originalMove: row.playedMove,
    explanation: row.explanation,
    whyOriginalFailed: `${row.playedMove} changed the evaluation from ${fmt(row.evalBefore)} to ${fmt(row.evalAfter)} (White's view).`,
    themes: row.tags,
    ...(note ? { note } : {}),
  });
}

function fmt(e: { type: 'cp' | 'mate'; value: number }): string {
  if (e.type === 'mate') return `mate in ${Math.abs(e.value)}`;
  if (Math.abs(e.value) >= 100000) return e.value > 0 ? 'White mated Black' : 'Black mated White';
  return `${e.value > 0 ? '+' : ''}${(e.value / 100).toFixed(2)}`;
}

export async function deleteGame(id: number) {
  await db.transaction('rw', db.games, db.gameAnalysis, async () => {
    await db.gameAnalysis.where('gameId').equals(id).delete();
    await db.games.delete(id);
  });
}

export interface ImportResult {
  imported: number[];
  duplicates: number;
  errors: string[];
}

const MAX_IMPORT_GAMES = 200;

/**
 * Import one or more PGN games. Every game is re-validated move by move with
 * chess.js; headers are sanitised and stored as text only. If `username` is
 * given, the user's colour is detected from the White/Black tags.
 */
export async function importPgnGames(text: string, opts: { username?: string; platform?: string } = {}): Promise<ImportResult> {
  const parts = splitPgnGames(text).slice(0, MAX_IMPORT_GAMES);
  const existing = await db.games.where('source').equals('import').toArray();
  const keys = new Set(existing.map(importKey));
  const out: ImportResult = { imported: [], duplicates: 0, errors: [] };
  for (const [i, part] of parts.entries()) {
    const parsed = GameState.fromPgn(part);
    if (!parsed.ok) {
      out.errors.push(`Game ${i + 1}: ${parsed.error}`);
      continue;
    }
    const g = parsed.value;
    const h = g.headers;
    if (g.ply() === 0) {
      out.errors.push(`Game ${i + 1}: no moves.`);
      continue;
    }
    const user = opts.username?.trim().toLowerCase();
    const userColor: 'w' | 'b' | null = user ? (h.White?.toLowerCase() === user ? 'w' : h.Black?.toLowerCase() === user ? 'b' : null) : null;
    const tag = h.Result && ['1-0', '0-1', '1/2-1/2', '*'].includes(h.Result) ? (h.Result as GameRecord['result']) : g.result();
    const outcome: GameRecord['outcome'] = !userColor ? 'n/a' : tag === '*' ? 'unfinished' : tag === '1/2-1/2' ? 'draw' : (tag === '1-0') === (userColor === 'w') ? 'win' : 'loss';
    const date = parsePgnDate(h.UTCDate ?? h.Date);
    const rec: Omit<GameRecord, 'id'> = {
      pgn: g.pgn({ Result: tag }),
      startFen: g.startFen,
      moves: g.history(),
      result: tag,
      outcome,
      termination: h.Termination ?? (g.isOver() ? describeStatus(g.status()) : tag === '*' ? 'Unfinished' : 'Decided'),
      userColor,
      opponent: userColor ? (userColor === 'w' ? h.Black : h.White) ?? 'Unknown' : `${h.White ?? '?'} vs ${h.Black ?? '?'}`,
      timeControl: h.TimeControl ?? '-',
      source: 'import',
      startedAt: date ?? Date.now(),
      completedAt: date ?? Date.now(),
      analyzed: false,
      ...(opts.platform ? { difficulty: opts.platform } : {}),
    };
    const key = importKey(rec);
    if (keys.has(key)) {
      out.duplicates++;
      continue;
    }
    keys.add(key);
    out.imported.push(await saveGame(rec));
  }
  return out;
}

function importKey(g: Pick<GameRecord, 'startFen' | 'moves' | 'opponent' | 'startedAt'>): string {
  return `${g.startFen}|${g.moves.join(' ')}|${g.opponent}|${new Date(g.startedAt).toISOString().slice(0, 10)}`;
}

function parsePgnDate(d: string | undefined): number | null {
  const m = d?.match(/^(\d{4})\.(\d{2})\.(\d{2})$/);
  if (!m) return null;
  const t = Date.UTC(+m[1]!, +m[2]! - 1, +m[3]!, 12);
  return Number.isFinite(t) && t <= Date.now() + 86_400_000 ? t : null;
}

/** Create a game record from a single position (for analysis from a FEN). */
export async function saveBookmarkedPosition(fen: string, title: string, note = '', source = 'manual') {
  const res = checkFen(fen);
  if (!res.ok) throw new Error(res.error);
  return db.savedPositions.add({ fen: res.value, title: title.slice(0, 120) || 'Saved position', note: note.slice(0, 2000), source, createdAt: Date.now() });
}

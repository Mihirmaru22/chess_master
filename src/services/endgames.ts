import { db } from '../db/schema';
import type { EndgameExercise } from '../content/types';
import { getAnalysisEngine } from '../engine/service';
import type { UciEngine } from '../engine/engine';
import { scoreToCp, toWhitePov, type Score } from '../engine/uci';
import { uciToSan } from '../chess/game';
import { recordActivity } from './activity';
import { addReviewCard } from './reviews';

/** Thresholds (centipawns, user's point of view) used to judge play-out exercises. */
export const ENDGAME_THRESHOLDS = {
  /** A "win" exercise is considered thrown away below this. */
  stillWinning: 150,
  /** A "draw" exercise is considered lost below this. */
  stillHolding: -250,
  verifyDepth: 14,
} as const;

export interface EngineVerdict {
  /** Evaluation from the user's point of view. */
  score: Score;
  cp: number;
  bestSan: string | null;
  bestUci: string | null;
}

/** Evaluate a position for the user (who is NOT to move in `fen`). */
export async function verifyPosition(fen: string, user: 'w' | 'b', engine: UciEngine = getAnalysisEngine(), depth: number = ENDGAME_THRESHOLDS.verifyDepth): Promise<EngineVerdict> {
  const res = await engine.search({ fen, limits: { depth } }).promise;
  const stm = fen.split(' ')[1] === 'b' ? 'b' : 'w';
  const line = res.lines[0];
  const white = line?.score ? toWhitePov(line.score, stm) : ({ type: 'cp', value: 0 } as Score);
  const score: Score = user === 'w' ? white : white.type === 'cp' ? { type: 'cp', value: -white.value } : { type: 'mate', value: -white.value };
  return { score, cp: scoreToCp(score), bestSan: res.bestMove ? uciToSan(fen, res.bestMove) : null, bestUci: res.bestMove };
}

/** Best move for the side to move (used to build a review card after a mistake). */
export async function bestMoveSan(fen: string, engine: UciEngine = getAnalysisEngine()): Promise<string | null> {
  const res = await engine.search({ fen, limits: { depth: ENDGAME_THRESHOLDS.verifyDepth } }).promise;
  return res.bestMove ? uciToSan(fen, res.bestMove) : null;
}

export async function recordEndgameResult(ex: EndgameExercise, success: boolean, result: 'win' | 'draw' | 'loss', mistake?: { fen: string; played: string; best: string | null; why: string }) {
  const now = Date.now();
  const prev = await db.endgameProgress.get(ex.id);
  const rank = { loss: 0, draw: 1, win: 2 } as const;
  const best = prev?.bestResult && rank[prev.bestResult] >= rank[result] ? prev.bestResult : result;
  await db.endgameProgress.put({
    exerciseId: ex.id,
    attempts: (prev?.attempts ?? 0) + 1,
    successes: (prev?.successes ?? 0) + (success ? 1 : 0),
    bestResult: best,
    lastAttemptAt: now,
    ...(prev?.completedAt ? { completedAt: prev.completedAt } : success ? { completedAt: now } : {}),
  });
  if (mistake?.best) {
    await addReviewCard({
      sourceType: 'endgame',
      sourceId: `${ex.id}:${now}`,
      fen: mistake.fen,
      solution: [mistake.best],
      category: 'endgame-mistake',
      originalMove: mistake.played,
      explanation: ex.explanation,
      whyOriginalFailed: mistake.why,
      themes: ['endgame', ex.category],
    }).catch(() => undefined);
  }
  if (success) {
    const first = !prev?.completedAt;
    return recordActivity({
      xp: { source: 'endgame', refId: first ? ex.id : `${ex.id}:${new Date(now).toDateString()}`, amount: first ? 25 + ex.difficulty * 5 : 5, reason: `Endgame: ${ex.title}` },
      mission: { type: 'endgame' },
    });
  }
  return null;
}

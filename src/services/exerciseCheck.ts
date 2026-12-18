import { Chess } from 'chess.js';
import { getAnalysisEngine } from '../engine/service';
import type { Score } from '../engine/uci';
import { formatScore } from '../engine/uci';
import { engineAccepts } from '../learning/exercise';
import { uciToSan } from '../chess/game';
import type { Puzzle } from '../content/types';

export interface EngineVerdict {
  accepted: boolean;
  bestSan: string | null;
  best: string;
  played: string;
}

function neg(s: Score): Score {
  return { type: s.type, value: -s.value } as Score;
}

/**
 * Check a move that is not in an exercise's offline answer list with the
 * local Stockfish: accepted if it is within `tolerance` of the best move
 * (or both keep a decisive advantage). Throws if the engine is unavailable.
 */
export async function verifyWithEngine(fen: string, san: string, tolerance: number, depth = 14): Promise<EngineVerdict> {
  const engine = getAnalysisEngine();
  await engine.init();
  const root = await engine.search({ fen, limits: { depth } }).promise;
  const best = root.lines[0]?.score ?? { type: 'cp', value: 0 };
  const c = new Chess(fen);
  c.move(san);
  let moveScore: Score;
  if (c.isCheckmate()) moveScore = { type: 'mate', value: 1 };
  else if (c.isDraw()) moveScore = { type: 'cp', value: 0 };
  else {
    const after = await engine.search({ fen: c.fen(), limits: { depth } }).promise;
    moveScore = neg(after.lines[0]?.score ?? { type: 'cp', value: 0 });
  }
  return {
    accepted: engineAccepts(best, moveScore, tolerance),
    bestSan: root.bestMove ? uciToSan(fen, root.bestMove) : null,
    best: formatScore(best),
    played: formatScore(moveScore),
  };
}

/** Deterministic puzzle for a lesson exercise (theme + rating cap + index). */
export function puzzleForExercise(all: Puzzle[], theme: string, ratingMax: number, pick: number): Puzzle | null {
  let pool = all.filter((p) => p.themes.includes(theme) && p.rating <= ratingMax);
  if (pool.length === 0) pool = all.filter((p) => p.themes.includes(theme));
  if (pool.length === 0) return null;
  pool.sort((a, b) => a.rating - b.rating || a.id.localeCompare(b.id));
  return pool[pick % pool.length]!;
}

import { Chess } from 'chess.js';
import type { Acceptance, MoveExercise, SquaresExercise } from '../content/types';
import { scoreToCp, type Score } from '../engine/uci';

/** Normalise SAN for comparison (strip check/mate marks and annotations). */
export function normSan(san: string): string {
  return san.replace(/[+#!?]/g, '').replace(/=([QRBN])/, '=$1').trim();
}

export function sanEquals(a: string, b: string): boolean {
  return normSan(a) === normSan(b);
}

/** Result of checking a move without an engine. */
export type StaticCheck = 'correct' | 'incorrect' | 'needs-engine';

export function checkMoveStatic(acc: Acceptance, fen: string, san: string): StaticCheck {
  const c = new Chess(fen);
  let mv;
  try {
    mv = c.move(san);
  } catch {
    return 'incorrect';
  }
  switch (acc.kind) {
    case 'mate':
      return c.isCheckmate() ? 'correct' : 'incorrect';
    case 'moves':
      return acc.moves.some((m) => sanEquals(m, mv.san)) ? 'correct' : 'incorrect';
    case 'engine':
      return acc.moves.some((m) => sanEquals(m, mv.san)) ? 'correct' : 'needs-engine';
  }
}

/**
 * Engine acceptance rule: a move is accepted if it is within `tolerance`
 * centipawns of the best move, or if both keep a decisive advantage (≥ +4.00
 * or a forced mate) for the mover. Scores are from the mover's point of view.
 */
export function engineAccepts(best: Score, move: Score, tolerance: number): boolean {
  if (best.type === 'mate' && best.value > 0) return move.type === 'mate' && move.value > 0;
  const b = scoreToCp(best);
  const m = scoreToCp(move);
  if (b >= 400 && m >= 400) return true;
  return b - m <= tolerance;
}

export function checkSquares(ex: SquaresExercise, selected: string[]): { correct: boolean; missing: string[]; wrong: string[] } {
  const want = new Set(ex.answer);
  const got = new Set(selected);
  const missing = [...want].filter((s) => !got.has(s));
  const wrong = [...got].filter((s) => !want.has(s));
  return { correct: missing.length === 0 && wrong.length === 0, missing, wrong };
}

/** The main expected answer for a move exercise (for "show solution"). */
export function mainAnswer(ex: MoveExercise): string | null {
  if (ex.accept.kind === 'mate') {
    const c = new Chess(ex.fen);
    const m = c.moves().find((s) => s.endsWith('#'));
    return m ?? null;
  }
  return ex.accept.moves[0] ?? null;
}

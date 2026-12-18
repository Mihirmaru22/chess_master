import { scoreWinPercent, type Score } from '../engine/uci';
import type { MistakeTag, MoveClass } from '../db/types';

/**
 * Move classification thresholds, measured as the drop in the mover's
 * expected score ("win %", 0–100) between the best move and the move played.
 *
 * Defaults follow the approach Lichess documents for its game reports
 * (winning-chance drops of 0.1 / 0.2 / 0.3 on a −1…+1 scale, i.e. 5 / 10 / 15
 * percentage points on our 0–100 scale). They are configurable in Settings.
 *
 * Using win % instead of raw centipawns means that dropping from +9 to +6 in a
 * completely won position is NOT called a mistake, while dropping from +0.5 to
 * −1.5 is — which matches how humans experience the game.
 */
export interface ClassifyThresholds {
  inaccuracy: number;
  mistake: number;
  blunder: number;
  /** A swing at least this large is also tagged "major-swing". */
  majorSwing: number;
}

export const DEFAULT_THRESHOLDS: ClassifyThresholds = { inaccuracy: 5, mistake: 10, blunder: 15, majorSwing: 30 };

export interface MoveEvalInput {
  /** Side that played the move. */
  color: 'w' | 'b';
  /** Best-play evaluation before the move, White POV. */
  before: Score;
  /** Evaluation after the played move, White POV. */
  after: Score;
  playedUci: string;
  bestUci: string | null;
  /** Number of legal moves in the position (1 = forced). */
  legalMoveCount: number;
  /** Whether the engine's best move was a capture or check. */
  bestIsForcing: boolean;
  /** Material change for the mover caused by the move + best reply (pawns), if known. */
  ply: number;
  phase: 'opening' | 'middlegame' | 'endgame';
}

export interface MoveEvalResult {
  classification: MoveClass;
  tags: MistakeTag[];
  winBefore: number;
  winAfter: number;
  /** Win-% lost by the mover (>= 0). */
  loss: number;
}

/** Win % from the mover's point of view. */
export function moverWin(score: Score, color: 'w' | 'b'): number {
  const w = scoreWinPercent(score);
  return color === 'w' ? w : 100 - w;
}

function moverMate(score: Score, color: 'w' | 'b'): number | null {
  if (score.type !== 'mate') return null;
  return color === 'w' ? score.value : -score.value;
}

export function classifyMove(input: MoveEvalInput, t: ClassifyThresholds = DEFAULT_THRESHOLDS): MoveEvalResult {
  const winBefore = moverWin(input.before, input.color);
  const winAfter = moverWin(input.after, input.color);
  const loss = Math.max(0, winBefore - winAfter);
  const tags: MistakeTag[] = [];

  if (input.legalMoveCount === 1) return { classification: 'forced', tags, winBefore, winAfter, loss: 0 };
  if (input.bestUci && input.playedUci === input.bestUci) return { classification: 'best', tags, winBefore, winAfter, loss: 0 };

  let classification: MoveClass = 'good';
  if (loss >= t.blunder) classification = 'blunder';
  else if (loss >= t.mistake) classification = 'mistake';
  else if (loss >= t.inaccuracy) classification = 'inaccuracy';

  const mateBefore = moverMate(input.before, input.color);
  const mateAfter = moverMate(input.after, input.color);
  // Had a forced mate, and the move gave it up (not just a slower mate).
  if (mateBefore !== null && mateBefore > 0 && (mateAfter === null || mateAfter <= 0)) {
    tags.push('missed-mate');
    if (classification === 'good' || classification === 'inaccuracy') classification = winAfter > 90 ? 'inaccuracy' : 'mistake';
  }
  // The move allows the opponent a forced mate that did not exist before.
  if (mateAfter !== null && mateAfter < 0 && !(mateBefore !== null && mateBefore < 0)) {
    tags.push('allowed-mate');
    classification = 'blunder';
  }
  if (classification === 'mistake' || classification === 'blunder') {
    if (input.bestIsForcing && winBefore >= 55 && !tags.includes('missed-mate')) tags.push('missed-tactic');
    if (winBefore < 45 && loss >= t.mistake) tags.push('missed-defense');
    if (loss >= t.majorSwing) tags.push('major-swing');
    if (input.phase === 'opening') tags.push('opening');
    if (input.phase === 'endgame') tags.push('endgame');
  }
  return { classification, tags, winBefore, winAfter, loss };
}

/**
 * Lichess-style accuracy from average win-% loss. This is an internal
 * training indicator; it is not a rating and not a measure of "skill".
 */
export function accuracyFromLosses(losses: number[]): number {
  if (losses.length === 0) return 100;
  const per = losses.map((l) => Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * l) - 3.1669)));
  return Math.round((per.reduce((a, b) => a + b, 0) / per.length) * 10) / 10;
}

/** Rough game phase from the FEN: opening (early & full material), endgame (little material). */
export function gamePhase(fen: string): 'opening' | 'middlegame' | 'endgame' {
  const [board = '', , , , , full = '1'] = fen.split(' ');
  const values: Record<string, number> = { q: 9, r: 5, b: 3, n: 3 };
  let nonPawn = 0;
  let queens = 0;
  for (const ch of board) {
    const v = values[ch.toLowerCase()];
    if (v) nonPawn += v;
    if (ch.toLowerCase() === 'q') queens++;
  }
  if (nonPawn <= 26 || (queens === 0 && nonPawn <= 32)) return 'endgame';
  if (Number(full) <= 12 && nonPawn >= 56) return 'opening';
  return 'middlegame';
}

const CLASS_TEXT: Record<MoveClass, string> = {
  best: 'This was the engine’s top choice.',
  good: 'A reasonable move; the engine sees little difference.',
  inaccuracy: 'An inaccuracy: a better move was available, but the position did not change much.',
  mistake: 'A mistake: this move gave away a significant part of your advantage or chances.',
  blunder: 'A blunder: this move changed the expected outcome of the game.',
  forced: 'The only legal move.',
  book: 'A known opening move.',
};

/**
 * Template-based educational explanation. Clearly separated from the
 * objective engine numbers shown next to it.
 */
export function explainMove(p: {
  classification: MoveClass;
  tags: MistakeTag[];
  played: string;
  best: string | null;
  bestLine: string[];
  hangsPiece?: string | null;
}): string {
  const parts: string[] = [CLASS_TEXT[p.classification]];
  if (p.tags.includes('allowed-mate')) parts.push(`After ${p.played} the opponent has a forced checkmate. Always check your king's safety before moving.`);
  if (p.tags.includes('missed-mate') && p.best) parts.push(`You had a forced checkmate starting with ${p.best}. Look for checks first when the enemy king is exposed.`);
  if (p.tags.includes('missed-tactic') && p.best) parts.push(`${p.best} was a forcing move (check or capture) that won material or the initiative.`);
  if (p.tags.includes('missed-defense') && p.best) parts.push(`You were already under pressure; ${p.best} was the most resilient defence.`);
  if (p.hangsPiece) parts.push(`${p.played} left your ${p.hangsPiece} without enough protection.`);
  if (p.tags.includes('opening')) parts.push('Opening reminder: develop pieces, control the centre and castle before starting attacks.');
  if (p.tags.includes('endgame')) parts.push('Endgame reminder: activate your king and push passed pawns; calculate races exactly.');
  if (p.best && p.classification !== 'best' && p.classification !== 'forced' && p.bestLine.length > 1) {
    parts.push(`Engine line: ${p.bestLine.slice(0, 6).join(' ')}.`);
  }
  return parts.join(' ');
}

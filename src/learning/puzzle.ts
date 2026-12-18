import { Chess } from 'chess.js';
import type { Puzzle } from '../content/types';

/**
 * Puzzle solving state machine.
 *
 * Bundled puzzles follow the Lichess format: `moves[0]` is the opponent's
 * last move (played automatically to set up the position); the solver then
 * plays moves[1], the opponent replies moves[2], and so on.
 *
 * Alternative solutions: like Lichess, any move that delivers checkmate is
 * accepted, even when it differs from the stored line.
 */
export interface PuzzleState {
  puzzle: Puzzle;
  /** Index of the next move in puzzle.moves the solver must play. */
  index: number;
  fen: string;
  solverColor: 'w' | 'b';
  /** UCI moves played so far after the setup move (solver + replies). */
  played: string[];
  status: 'playing' | 'solved' | 'failed';
  mistakes: number;
}

export function uciOf(m: { from: string; to: string; promotion?: string | undefined }): string {
  return `${m.from}${m.to}${m.promotion ?? ''}`;
}

function applyUci(fen: string, uci: string): { fen: string; san: string; mate: boolean } | null {
  const c = new Chess(fen);
  try {
    const mv = c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    return { fen: c.fen(), san: mv.san, mate: c.isCheckmate() };
  } catch {
    return null;
  }
}

export function startPuzzle(p: Puzzle): PuzzleState {
  const setup = applyUci(p.fen, p.moves[0] ?? '');
  if (!setup) throw new Error(`Puzzle ${p.id}: invalid setup move`);
  const solverColor = new Chess(setup.fen).turn();
  return { puzzle: p, index: 1, fen: setup.fen, solverColor, played: [], status: 'playing', mistakes: 0 };
}

export type PuzzleMoveResult =
  | { kind: 'illegal' }
  | { kind: 'wrong'; state: PuzzleState; san: string }
  | { kind: 'correct'; state: PuzzleState; san: string; reply?: { uci: string; san: string } }
  | { kind: 'solved'; state: PuzzleState; san: string };

/** Play the solver's move. On success, the opponent's reply is applied automatically. */
export function playPuzzleMove(s: PuzzleState, uci: string): PuzzleMoveResult {
  if (s.status !== 'playing') return { kind: 'illegal' };
  const res = applyUci(s.fen, uci);
  if (!res) return { kind: 'illegal' };
  const expected = s.puzzle.moves[s.index];
  const isLast = s.index >= s.puzzle.moves.length - 1;
  const correct = uci === expected || res.mate;
  if (!correct) {
    return { kind: 'wrong', san: res.san, state: { ...s, status: 'failed', mistakes: s.mistakes + 1 } };
  }
  const played = [...s.played, uci];
  if (isLast || res.mate) {
    return { kind: 'solved', san: res.san, state: { ...s, fen: res.fen, played, index: s.puzzle.moves.length, status: 'solved' } };
  }
  const replyUci = s.puzzle.moves[s.index + 1]!;
  const reply = applyUci(res.fen, replyUci);
  if (!reply) throw new Error(`Puzzle ${s.puzzle.id}: invalid reply ${replyUci}`);
  return {
    kind: 'correct',
    san: res.san,
    reply: { uci: replyUci, san: reply.san },
    state: { ...s, fen: reply.fen, played: [...played, replyUci], index: s.index + 2 },
  };
}

/** Progressive hints that never reveal the full answer at once. */
export function puzzleHint(s: PuzzleState, level: number): { text: string; square?: string } {
  const expected = s.puzzle.moves[s.index];
  if (!expected) return { text: 'The puzzle is complete.' };
  const c = new Chess(s.fen);
  const piece = c.get(expected.slice(0, 2) as never);
  const names: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
  const forcing = c.moves({ verbose: true }).find((m) => uciOf(m) === expected);
  if (level <= 0) {
    if (forcing?.san.includes('+') || forcing?.san.includes('#')) return { text: 'Look at every check first. One of them works.' };
    if (forcing?.captured) return { text: 'Look at the captures available. Which one wins something?' };
    return { text: 'Ask: what does my opponent threaten, and which enemy pieces are undefended?' };
  }
  if (level === 1) return { text: `Move your ${names[piece?.type ?? 'p']}.`, square: expected.slice(0, 2) };
  return { text: `The ${names[piece?.type ?? 'p']} goes to ${expected.slice(2, 4)}.`, square: expected.slice(2, 4) };
}

/** SAN of the full solution line (after the setup move). */
export function solutionSan(p: Puzzle): string[] {
  const setup = applyUci(p.fen, p.moves[0] ?? '');
  if (!setup) return [];
  let fen = setup.fen;
  const out: string[] = [];
  for (const u of p.moves.slice(1)) {
    const r = applyUci(fen, u);
    if (!r) break;
    out.push(r.san);
    fen = r.fen;
  }
  return out;
}

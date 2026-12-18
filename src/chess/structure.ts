import { Chess, type Color, type Square } from 'chess.js';

const FILES = 'abcdefgh';

function pawns(fen: string, color: Color): Square[] {
  const c = new Chess(fen);
  return c.findPiece({ type: 'p', color });
}

/** Pawns with no friendly pawn on an adjacent file. */
export function isolatedPawns(fen: string, color: Color): Square[] {
  const ps = pawns(fen, color);
  const files = new Set(ps.map((s) => s[0]));
  return ps.filter((s) => {
    const i = FILES.indexOf(s[0]!);
    return !files.has(FILES[i - 1] ?? '') && !files.has(FILES[i + 1] ?? '');
  });
}

/** Pawns sharing a file with another friendly pawn. */
export function doubledPawns(fen: string, color: Color): Square[] {
  const ps = pawns(fen, color);
  return ps.filter((s) => ps.filter((o) => o[0] === s[0]).length > 1);
}

/** Pawns with no enemy pawn in front of them on the same or adjacent files. */
export function passedPawns(fen: string, color: Color): Square[] {
  const mine = pawns(fen, color);
  const theirs = pawns(fen, color === 'w' ? 'b' : 'w');
  return mine.filter((s) => {
    const f = FILES.indexOf(s[0]!);
    const r = Number(s[1]);
    return !theirs.some((o) => {
      const of = FILES.indexOf(o[0]!);
      const or = Number(o[1]);
      return Math.abs(of - f) <= 1 && (color === 'w' ? or > r : or < r);
    });
  });
}

/** All squares a piece on `square` can legally move to. */
export function legalTargets(fen: string, square: string): Square[] {
  const c = new Chess(fen);
  return c.moves({ square: square as Square, verbose: true }).map((m) => m.to);
}

/** Squares from which `color`'s pieces give check right now (SAN list of checking moves). */
export function checkingMoves(fen: string): string[] {
  const c = new Chess(fen);
  return c.moves().filter((m) => m.includes('+') || m.includes('#'));
}

export function captureMoves(fen: string): string[] {
  const c = new Chess(fen);
  return c.moves({ verbose: true }).filter((m) => m.captured).map((m) => m.san);
}

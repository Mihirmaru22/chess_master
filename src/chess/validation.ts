import { Chess, validateFen } from 'chess.js';

/** Hard limits that protect the app from oversized or malicious imports. */
export const MAX_FEN_LENGTH = 100;
export const MAX_PGN_LENGTH = 200_000;
export const MAX_PGN_MOVES = 1_000;

export type Result<T> = { ok: true; value: T } | { ok: false; error: string };

const FEN_CHARS = /^[rnbqkpRNBQKP1-8/ wb\-KQkqa-h0-9]+$/;

/**
 * Validate a FEN string using chess.js plus a few extra sanity checks
 * (length limit, character whitelist, exactly one king per side).
 */
export function checkFen(input: string): Result<string> {
  const fen = input.trim().replace(/\s+/g, ' ');
  if (fen.length === 0) return { ok: false, error: 'The FEN is empty.' };
  if (fen.length > MAX_FEN_LENGTH) return { ok: false, error: 'The FEN is too long.' };
  if (!FEN_CHARS.test(fen)) return { ok: false, error: 'The FEN contains characters that are not allowed.' };
  const v = validateFen(fen);
  if (!v.ok) return { ok: false, error: v.error ?? 'Invalid FEN.' };
  const board = fen.split(' ')[0] ?? '';
  const whiteKings = (board.match(/K/g) ?? []).length;
  const blackKings = (board.match(/k/g) ?? []).length;
  if (whiteKings !== 1 || blackKings !== 1) {
    return { ok: false, error: 'Each side must have exactly one king.' };
  }
  try {
    const c = new Chess(fen);
    // A position where the side NOT to move is in check is illegal.
    const parts = fen.split(' ');
    parts[1] = parts[1] === 'w' ? 'b' : 'w';
    parts[3] = '-';
    const flipped = new Chess(parts.join(' '), { skipValidation: true });
    if (flipped.inCheck()) {
      return { ok: false, error: 'The side that is not to move is in check — this position is illegal.' };
    }
    return { ok: true, value: c.fen() };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : 'Invalid FEN.' };
  }
}

/** Strip control characters and enforce size limits before handing PGN to chess.js. */
export function sanitizePgn(input: string): Result<string> {
  if (input.length > MAX_PGN_LENGTH) return { ok: false, error: 'The PGN file is too large.' };
  // eslint-disable-next-line no-control-regex
  const cleaned = input.replace(/\r\n?/g, '\n').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
  if (cleaned.trim().length === 0) return { ok: false, error: 'The PGN is empty.' };
  return { ok: true, value: cleaned.trim() };
}

/** Split a multi-game PGN file into individual games. */
export function splitPgnGames(pgn: string): string[] {
  const games: string[] = [];
  const parts = pgn.split(/\n\s*\n(?=\[Event )/);
  for (const p of parts) {
    const t = p.trim();
    if (t) games.push(t);
  }
  return games.length ? games : [pgn.trim()];
}

export interface ParsedPgn {
  headers: Record<string, string>;
  /** FEN of the starting position (from the [FEN] tag or the standard start). */
  startFen: string;
  /** SAN moves of the main line. */
  moves: string[];
}

/** Parse a single PGN game with chess.js. Returns a readable error on failure. */
export function parsePgn(input: string): Result<ParsedPgn> {
  const s = sanitizePgn(input);
  if (!s.ok) return s;
  const chess = new Chess();
  try {
    chess.loadPgn(s.value, { strict: false });
  } catch (e) {
    return { ok: false, error: `Could not read the PGN: ${e instanceof Error ? e.message : 'unknown error'}` };
  }
  const moves = chess.history();
  if (moves.length > MAX_PGN_MOVES) return { ok: false, error: 'The game has too many moves.' };
  const headers = chess.getHeaders();
  let startFen = new Chess().fen();
  if (headers.FEN) {
    const f = checkFen(headers.FEN);
    if (!f.ok) return { ok: false, error: `Invalid [FEN] tag: ${f.error}` };
    startFen = f.value;
  }
  return { ok: true, value: { headers: sanitizeHeaders(headers), startFen, moves } };
}

/** Keep header values short and printable; they are rendered as text only. */
export function sanitizeHeaders(h: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(h)) {
    if (!/^[A-Za-z0-9_]{1,40}$/.test(k)) continue;
    out[k] = String(v).slice(0, 200);
  }
  return out;
}

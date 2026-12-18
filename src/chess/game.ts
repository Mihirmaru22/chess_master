import { Chess, type Move, type PieceSymbol, type Square, type Color } from 'chess.js';
import { checkFen, parsePgn, type Result } from './validation';

export type { Move, PieceSymbol, Square, Color };

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

export interface MoveInput {
  from: string;
  to: string;
  promotion?: string;
}

export type GameStatus =
  | { kind: 'playing'; check: boolean }
  | { kind: 'checkmate'; winner: Color }
  | { kind: 'stalemate' }
  | { kind: 'draw'; reason: 'insufficient-material' | 'threefold-repetition' | 'fifty-move-rule' }
  | { kind: 'resigned'; winner: Color }
  | { kind: 'timeout'; winner: Color }
  | { kind: 'agreed-draw' };

export const PIECE_VALUES: Record<PieceSymbol, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

/**
 * A chess game with undo/redo on top of chess.js. chess.js is the single
 * authority for legality; this class never moves pieces on its own.
 * Instances are immutable from the outside: every mutating method returns a
 * new GameState so React state updates stay predictable.
 */
export class GameState {
  readonly startFen: string;
  /** Moves played from startFen (verbose chess.js moves). */
  readonly moves: readonly Move[];
  /** Moves that were undone and can be redone (most recent undo last). */
  readonly redoStack: readonly Move[];
  readonly headers: Readonly<Record<string, string>>;
  /** Externally decided result (resignation, timeout, agreement). */
  readonly override: GameStatus | null;
  private readonly chess: Chess;

  private constructor(
    startFen: string,
    moves: readonly Move[],
    redo: readonly Move[],
    headers: Record<string, string>,
    override: GameStatus | null,
    chess: Chess,
  ) {
    this.startFen = startFen;
    this.moves = moves;
    this.redoStack = redo;
    this.headers = headers;
    this.override = override;
    this.chess = chess;
  }

  static fromFen(fen: string = START_FEN): GameState {
    const res = checkFen(fen);
    if (!res.ok) throw new Error(res.error);
    return new GameState(res.value, [], [], {}, null, new Chess(res.value));
  }

  static tryFromFen(fen: string): Result<GameState> {
    const res = checkFen(fen);
    if (!res.ok) return res;
    return { ok: true, value: GameState.fromFen(res.value) };
  }

  static fromPgn(pgn: string): Result<GameState> {
    const parsed = parsePgn(pgn);
    if (!parsed.ok) return parsed;
    let g = GameState.fromFen(parsed.value.startFen);
    for (const san of parsed.value.moves) {
      const next = g.move(san);
      if (!next) return { ok: false, error: `Illegal move in PGN: ${san}` };
      g = next;
    }
    return { ok: true, value: g.withHeaders(parsed.value.headers) };
  }

  /** Build a game from a start FEN and a list of SAN or UCI moves. */
  static fromMoves(startFen: string, moves: readonly string[]): GameState {
    let g = GameState.fromFen(startFen);
    for (const m of moves) {
      const next = g.move(m);
      if (!next) throw new Error(`Illegal move ${m} in position ${g.fen()}`);
      g = next;
    }
    return g;
  }

  private rebuild(moves: readonly Move[]): Chess {
    const c = new Chess(this.startFen);
    for (const m of moves) c.move({ from: m.from, to: m.to, promotion: m.promotion });
    return c;
  }

  fen(): string {
    return this.chess.fen();
  }
  turn(): Color {
    return this.chess.turn();
  }
  inCheck(): boolean {
    return this.chess.inCheck();
  }
  get(square: Square) {
    return this.chess.get(square);
  }
  history(): string[] {
    return this.moves.map((m) => m.san);
  }
  lastMove(): Move | undefined {
    return this.moves[this.moves.length - 1];
  }
  /** Ply count from start (0 = no moves yet). */
  ply(): number {
    return this.moves.length;
  }
  /** Full-move number of the first move in the game. */
  startMoveNumber(): number {
    return Number(this.startFen.split(' ')[5] ?? '1') || 1;
  }
  startTurn(): Color {
    return (this.startFen.split(' ')[1] as Color) ?? 'w';
  }

  legalMoves(square?: Square): Move[] {
    if (this.isOver()) return [];
    return square ? this.chess.moves({ square, verbose: true }) : this.chess.moves({ verbose: true });
  }

  /** Whether a move from→to needs a promotion choice. */
  isPromotion(from: string, to: string): boolean {
    return this.legalMoves(from as Square).some((m) => m.to === to && m.promotion !== undefined);
  }

  /**
   * Try a move given as SAN ("Nf3"), UCI ("g1f3", "e7e8q") or {from,to}.
   * Returns the new state, or null if the move is illegal or the game is over.
   */
  move(input: string | MoveInput): GameState | null {
    if (this.isOver()) return null;
    // Replay the full history so threefold repetition is detected correctly.
    const full = this.rebuild(this.moves);
    let mv: Move;
    try {
      if (typeof input === 'string') {
        const uci = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(input.trim());
        mv = uci
          ? full.move({ from: uci[1]!, to: uci[2]!, promotion: uci[3] })
          : full.move(input.trim(), { strict: false });
      } else {
        mv = full.move({ from: input.from, to: input.to, promotion: input.promotion ?? undefined });
      }
    } catch {
      return null;
    }
    const redo = this.redoStack;
    const top = redo[redo.length - 1];
    const newRedo = top && top.san === mv.san ? redo.slice(0, -1) : [];
    return new GameState(this.startFen, [...this.moves, mv], newRedo, { ...this.headers }, null, full);
  }

  undo(): GameState {
    if (this.moves.length === 0) return this.override ? this.clearOverride() : this;
    const last = this.moves[this.moves.length - 1]!;
    const moves = this.moves.slice(0, -1);
    return new GameState(this.startFen, moves, [...this.redoStack, last], { ...this.headers }, null, this.rebuild(moves));
  }

  redo(): GameState {
    const m = this.redoStack[this.redoStack.length - 1];
    if (!m) return this;
    const moves = [...this.moves, m];
    return new GameState(this.startFen, moves, this.redoStack.slice(0, -1), { ...this.headers }, null, this.rebuild(moves));
  }

  canUndo(): boolean {
    return this.moves.length > 0;
  }
  canRedo(): boolean {
    return this.redoStack.length > 0;
  }

  /** Jump to a given ply (0 = start), keeping later moves as redo history. */
  goToPly(ply: number): GameState {
    let g: GameState = this;
    while (g.ply() > ply && g.canUndo()) g = g.undo();
    while (g.ply() < ply && g.canRedo()) g = g.redo();
    return g;
  }

  restart(): GameState {
    return new GameState(this.startFen, [], [], { ...this.headers }, null, new Chess(this.startFen));
  }

  resign(color: Color): GameState {
    return this.withOverride({ kind: 'resigned', winner: color === 'w' ? 'b' : 'w' });
  }
  timeout(color: Color): GameState {
    // A flag fall against a lone king (or insufficient material) is a draw.
    const opp: Color = color === 'w' ? 'b' : 'w';
    if (!hasMatingMaterial(this.fen(), opp)) return this.withOverride({ kind: 'agreed-draw' });
    return this.withOverride({ kind: 'timeout', winner: opp });
  }
  agreeDraw(): GameState {
    return this.withOverride({ kind: 'agreed-draw' });
  }

  private withOverride(o: GameStatus): GameState {
    return new GameState(this.startFen, this.moves, [], { ...this.headers }, o, this.rebuild(this.moves));
  }
  private clearOverride(): GameState {
    return new GameState(this.startFen, this.moves, this.redoStack, { ...this.headers }, null, this.rebuild(this.moves));
  }

  withHeaders(h: Record<string, string>): GameState {
    return new GameState(this.startFen, this.moves, this.redoStack, { ...this.headers, ...h }, this.override, this.rebuild(this.moves));
  }

  status(): GameStatus {
    if (this.override) return this.override;
    const c = this.chess;
    if (c.isCheckmate()) return { kind: 'checkmate', winner: c.turn() === 'w' ? 'b' : 'w' };
    if (c.isStalemate()) return { kind: 'stalemate' };
    if (c.isInsufficientMaterial()) return { kind: 'draw', reason: 'insufficient-material' };
    if (c.isThreefoldRepetition()) return { kind: 'draw', reason: 'threefold-repetition' };
    if (c.isDrawByFiftyMoves()) return { kind: 'draw', reason: 'fifty-move-rule' };
    return { kind: 'playing', check: c.inCheck() };
  }

  isOver(): boolean {
    return this.status().kind !== 'playing';
  }

  /** PGN result token: "1-0", "0-1", "1/2-1/2" or "*". */
  result(): '1-0' | '0-1' | '1/2-1/2' | '*' {
    return resultToken(this.status());
  }

  pgn(extraHeaders: Record<string, string> = {}): string {
    const c = new Chess(this.startFen);
    const headers: Record<string, string> = { ...this.headers, ...extraHeaders };
    if (this.startFen !== START_FEN) {
      headers.SetUp = '1';
      headers.FEN = this.startFen;
    }
    headers.Result = this.result();
    for (const [k, v] of Object.entries(headers)) c.setHeader(k, v);
    for (const m of this.moves) c.move({ from: m.from, to: m.to, promotion: m.promotion });
    let pgn = c.pgn();
    // chess.js omits the result token when the game was decided externally.
    if (!/(1-0|0-1|1\/2-1\/2|\*)\s*$/.test(pgn)) pgn = `${pgn} ${headers.Result}`;
    return pgn;
  }

  /** Pieces captured by each side (what each side has taken from the other). */
  captured(): { byWhite: PieceSymbol[]; byBlack: PieceSymbol[] } {
    const byWhite: PieceSymbol[] = [];
    const byBlack: PieceSymbol[] = [];
    for (const m of this.moves) {
      if (m.captured) (m.color === 'w' ? byWhite : byBlack).push(m.captured);
    }
    const order = (a: PieceSymbol, b: PieceSymbol) => PIECE_VALUES[b] - PIECE_VALUES[a];
    return { byWhite: byWhite.sort(order), byBlack: byBlack.sort(order) };
  }

  /** Material balance from White's point of view, in pawns. */
  materialBalance(): number {
    return materialBalance(this.fen());
  }

  /** FEN of every position from start (index = ply). */
  fens(): string[] {
    return [this.startFen, ...this.moves.map((m) => m.after)];
  }
}

export function resultToken(s: GameStatus): '1-0' | '0-1' | '1/2-1/2' | '*' {
  switch (s.kind) {
    case 'checkmate':
    case 'resigned':
    case 'timeout':
      return s.winner === 'w' ? '1-0' : '0-1';
    case 'stalemate':
    case 'draw':
    case 'agreed-draw':
      return '1/2-1/2';
    default:
      return '*';
  }
}

export function describeStatus(s: GameStatus): string {
  const side = (c: Color) => (c === 'w' ? 'White' : 'Black');
  switch (s.kind) {
    case 'playing':
      return s.check ? 'Check!' : 'In progress';
    case 'checkmate':
      return `Checkmate — ${side(s.winner)} wins`;
    case 'stalemate':
      return 'Stalemate — draw';
    case 'draw':
      return {
        'insufficient-material': 'Draw by insufficient material',
        'threefold-repetition': 'Draw by threefold repetition',
        'fifty-move-rule': 'Draw by the fifty-move rule',
      }[s.reason];
    case 'resigned':
      return `${side(s.winner === 'w' ? 'b' : 'w')} resigned — ${side(s.winner)} wins`;
    case 'timeout':
      return `${side(s.winner === 'w' ? 'b' : 'w')} ran out of time — ${side(s.winner)} wins`;
    case 'agreed-draw':
      return 'Draw';
  }
}

export function materialBalance(fen: string): number {
  const board = fen.split(' ')[0] ?? '';
  let score = 0;
  for (const ch of board) {
    const lower = ch.toLowerCase() as PieceSymbol;
    if (lower in PIECE_VALUES) {
      score += (ch === lower ? -1 : 1) * PIECE_VALUES[lower];
    }
  }
  return score;
}

/** Whether `color` still has enough material to possibly checkmate. */
export function hasMatingMaterial(fen: string, color: Color): boolean {
  const board = fen.split(' ')[0] ?? '';
  const pieces = [...board].filter((ch) => /[pnbrqPNBRQ]/.test(ch) && (color === 'w' ? ch === ch.toUpperCase() : ch === ch.toLowerCase()));
  if (pieces.some((p) => /[pqrPQR]/.test(p))) return true;
  return pieces.length >= 2;
}

/** Convert a UCI move (e2e4, e7e8q) to SAN in the given position, or null if illegal. */
export function uciToSan(fen: string, uci: string): string | null {
  const m = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(uci);
  if (!m) return null;
  try {
    return new Chess(fen).move({ from: m[1]!, to: m[2]!, promotion: m[3] }).san;
  } catch {
    return null;
  }
}

/** Convert a SAN move to a verbose move in the given position, or null if illegal. */
export function sanToMove(fen: string, san: string): Move | null {
  try {
    return new Chess(fen).move(san, { strict: false });
  } catch {
    return null;
  }
}

/** Convert a UCI principal variation into SAN, stopping at the first illegal move. */
export function pvToSan(fen: string, pv: readonly string[], max = 12): string[] {
  const c = new Chess(fen);
  const out: string[] = [];
  for (const u of pv.slice(0, max)) {
    const m = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(u);
    if (!m) break;
    try {
      out.push(c.move({ from: m[1]!, to: m[2]!, promotion: m[3] }).san);
    } catch {
      break;
    }
  }
  return out;
}

/** Format SAN moves with move numbers: "1. e4 e5 2. Nf3". */
export function formatLine(sans: readonly string[], startFen: string = START_FEN): string {
  const parts = startFen.split(' ');
  let num = Number(parts[5] ?? '1') || 1;
  let white = parts[1] !== 'b';
  const out: string[] = [];
  sans.forEach((s, i) => {
    if (white) out.push(`${num}. ${s}`);
    else {
      out.push(i === 0 ? `${num}... ${s}` : s);
      num++;
    }
    white = !white;
  });
  return out.join(' ');
}

export function sideToMove(fen: string): Color {
  return fen.split(' ')[1] === 'b' ? 'b' : 'w';
}

/** Squares attacked by `color` in a position (used by board-awareness drills). */
export function attackedSquares(fen: string, color: Color): Square[] {
  const c = new Chess(fen);
  const out: Square[] = [];
  for (const file of 'abcdefgh') {
    for (let r = 1; r <= 8; r++) {
      const sq = `${file}${r}` as Square;
      if (c.isAttacked(sq, color)) out.push(sq);
    }
  }
  return out;
}

/**
 * Pieces of `color` that are attacked by the opponent and not defended, or
 * attacked by a lower-value piece. Used for "hanging piece" drills.
 */
export function hangingPieces(fen: string, color: Color): Square[] {
  const c = new Chess(fen);
  const opp: Color = color === 'w' ? 'b' : 'w';
  const out: Square[] = [];
  for (const row of c.board()) {
    for (const p of row) {
      if (!p || p.color !== color || p.type === 'k') continue;
      const attackers = c.attackers(p.square, opp);
      if (attackers.length === 0) continue;
      const defenders = c.attackers(p.square, color);
      const cheapest = Math.min(...attackers.map((s) => PIECE_VALUES[c.get(s)!.type] || 100));
      if (defenders.length === 0 || cheapest < PIECE_VALUES[p.type]) out.push(p.square);
    }
  }
  return out;
}

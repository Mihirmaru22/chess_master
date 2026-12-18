import { describe, expect, it } from 'vitest';
import { GameState, START_FEN, uciToSan, pvToSan, formatLine, hangingPieces, attackedSquares, materialBalance, describeStatus } from './game';
import { checkFen, parsePgn, sanitizePgn, splitPgnGames } from './validation';

const play = (moves: string[], fen = START_FEN) => GameState.fromMoves(fen, moves);

describe('chess rules (chess.js authority)', () => {
  it('plays normal moves in SAN, UCI and from/to form', () => {
    let g = GameState.fromFen();
    g = g.move('e4')!;
    g = g.move('e7e5')!;
    g = g.move({ from: 'g1', to: 'f3' })!;
    expect(g.history()).toEqual(['e4', 'e5', 'Nf3']);
    expect(g.turn()).toBe('b');
  });

  it('rejects illegal moves', () => {
    const g = GameState.fromFen();
    expect(g.move('e5')).toBeNull();
    expect(g.move('Ke2')).toBeNull();
    expect(g.move({ from: 'e2', to: 'e5' })).toBeNull();
    expect(g.move('zz9')).toBeNull();
    expect(g.move({ from: 'b1', to: 'b3' })).toBeNull();
  });

  it('records captures and captured pieces', () => {
    const g = play(['e4', 'd5', 'exd5', 'Qxd5']);
    expect(g.moves[2]!.captured).toBe('p');
    expect(g.captured().byWhite).toEqual(['p']);
    expect(g.captured().byBlack).toEqual(['p']);
    expect(g.materialBalance()).toBe(0);
  });

  it('allows castling on both sides when legal and forbids it through check', () => {
    const fen = 'r3k2r/8/8/8/8/8/8/R3K2R w KQkq - 0 1';
    expect(GameState.fromFen(fen).move('O-O')!.get('g1')).toEqual({ type: 'k', color: 'w' });
    expect(GameState.fromFen(fen).move('O-O-O')!.get('c1')).toEqual({ type: 'k', color: 'w' });
    // Black rook on f8 attacks f1: white may not castle kingside through check.
    const attacked = 'r3kr2/8/8/8/8/8/8/R3K2R w KQq - 0 1';
    expect(GameState.fromFen(attacked).move('O-O')).toBeNull();
    expect(GameState.fromFen(attacked).move('O-O-O')).not.toBeNull();
  });

  it('handles en passant', () => {
    const g = play(['e4', 'a6', 'e5', 'd5']);
    const ep = g.move('exd6')!;
    expect(ep).not.toBeNull();
    expect(ep.get('d5')).toBeUndefined();
    expect(ep.lastMove()!.isEnPassant()).toBe(true);
    // Only immediately: after another move, en passant is gone.
    const late = play(['e4', 'a6', 'e5', 'd5', 'Nf3', 'Nc6']);
    expect(late.move('exd6')).toBeNull();
  });

  it('handles promotion with a choice of piece', () => {
    const fen = '8/P6k/8/8/8/8/8/K7 w - - 0 1';
    const g = GameState.fromFen(fen);
    expect(g.isPromotion('a7', 'a8')).toBe(true);
    expect(g.move({ from: 'a7', to: 'a8', promotion: 'n' })!.get('a8')).toEqual({ type: 'n', color: 'w' });
    expect(g.move('a8=Q')!.get('a8')).toEqual({ type: 'q', color: 'w' });
    expect(g.move('a7a8r')!.get('a8')).toEqual({ type: 'r', color: 'w' });
  });

  it('detects check', () => {
    const g = play(['e4', 'f5', 'Qh5+']);
    expect(g.inCheck()).toBe(true);
    expect(g.status()).toEqual({ kind: 'playing', check: true });
  });

  it('detects checkmate (fool’s mate)', () => {
    const g = play(['f3', 'e5', 'g4', 'Qh4#']);
    expect(g.status()).toEqual({ kind: 'checkmate', winner: 'b' });
    expect(g.result()).toBe('0-1');
    expect(g.isOver()).toBe(true);
    expect(g.move('e4')).toBeNull();
    expect(describeStatus(g.status())).toMatch(/Black wins/);
  });

  it('detects stalemate', () => {
    const g = GameState.fromFen('7k/5Q2/6K1/8/8/8/8/8 b - - 0 1');
    expect(g.status()).toEqual({ kind: 'stalemate' });
    expect(g.result()).toBe('1/2-1/2');
  });

  it('detects draws: insufficient material, threefold repetition, fifty-move rule', () => {
    expect(GameState.fromFen('8/8/8/4k3/8/8/2K5/5B2 w - - 0 1').status()).toEqual({ kind: 'draw', reason: 'insufficient-material' });
    const rep = play(['Nf3', 'Nf6', 'Ng1', 'Ng8', 'Nf3', 'Nf6', 'Ng1', 'Ng8']);
    expect(rep.status()).toEqual({ kind: 'draw', reason: 'threefold-repetition' });
    const fifty = GameState.fromFen('8/8/8/4k3/8/8/2K5/5R2 w - - 99 80').move('Rf3')!;
    expect(fifty.status()).toEqual({ kind: 'draw', reason: 'fifty-move-rule' });
  });

  it('supports resignation and timeouts', () => {
    const g = play(['e4']);
    expect(g.resign('b').status()).toEqual({ kind: 'resigned', winner: 'w' });
    expect(g.resign('b').result()).toBe('1-0');
    expect(g.timeout('w').result()).toBe('0-1');
    // Flag fall when the opponent only has a king is a draw.
    expect(GameState.fromFen('8/8/8/4k3/8/8/2KQ4/8 w - - 0 1').timeout('w').result()).toBe('1/2-1/2');
  });

  it('undo, redo and restart', () => {
    let g = play(['e4', 'e5', 'Nf3']);
    g = g.undo();
    expect(g.history()).toEqual(['e4', 'e5']);
    expect(g.canRedo()).toBe(true);
    g = g.redo();
    expect(g.history()).toEqual(['e4', 'e5', 'Nf3']);
    g = g.undo().undo();
    // A different move clears the redo stack.
    const branched = g.move('Nc6')!;
    expect(branched.canRedo()).toBe(false);
    // Replaying the same move keeps the remaining redo history.
    const same = g.move('e5')!;
    expect(same.canRedo()).toBe(true);
    expect(g.goToPly(0).fen()).toBe(START_FEN);
    expect(play(['e4']).restart().fen()).toBe(START_FEN);
  });

  it('exports and imports FEN', () => {
    const g = play(['e4', 'c5']);
    const fen = g.fen();
    expect(fen).toBe('rnbqkbnr/pp1ppppp/8/2p5/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2');
    expect(GameState.fromFen(fen).fen()).toBe(fen);
  });

  it('round-trips PGN including a custom start position', () => {
    const g = play(['e4', 'e5', 'Nf3', 'Nc6', 'Bb5']).withHeaders({ White: 'Me', Black: 'Stockfish' });
    const pgn = g.pgn();
    expect(pgn).toContain('[White "Me"]');
    expect(pgn).toContain('1. e4 e5 2. Nf3 Nc6 3. Bb5');
    const back = GameState.fromPgn(pgn);
    expect(back.ok && back.value.history()).toEqual(['e4', 'e5', 'Nf3', 'Nc6', 'Bb5']);

    const custom = GameState.fromMoves('8/P6k/8/8/8/8/8/K7 w - - 0 1', ['a8=Q']);
    const p2 = custom.pgn();
    expect(p2).toContain('[FEN "8/P6k/8/8/8/8/8/K7 w - - 0 1"]');
    const back2 = GameState.fromPgn(p2);
    expect(back2.ok && back2.value.history()).toEqual(['a8=Q']);
  });

  it('writes the result token for decided games', () => {
    expect(play(['f3', 'e5', 'g4', 'Qh4#']).pgn()).toMatch(/0-1\s*$/);
    expect(play(['e4']).resign('w').pgn()).toMatch(/0-1\s*$/);
  });
});

describe('FEN/PGN validation and sanitisation', () => {
  it('accepts valid FEN and rejects malformed or illegal ones', () => {
    expect(checkFen(START_FEN).ok).toBe(true);
    expect(checkFen('').ok).toBe(false);
    expect(checkFen('hello world').ok).toBe(false);
    expect(checkFen('<script>alert(1)</script>').ok).toBe(false);
    expect(checkFen('8/8/8/8/8/8/8/8 w - - 0 1').ok).toBe(false); // no kings
    expect(checkFen('kk6/8/8/8/8/8/8/K7 w - - 0 1').ok).toBe(false); // two black kings
    expect(checkFen('7k/8/8/8/8/8/8/K6Q w - - 0 1').ok).toBe(false); // side not to move in check
    expect(checkFen('x'.repeat(500)).ok).toBe(false);
  });

  it('parses PGN and reports errors for illegal moves', () => {
    expect(parsePgn('1. e4 e5 2. Nf3 Nc6').ok).toBe(true);
    expect(parsePgn('1. e4 e5 2. Ke3 Ke6 3. Kxe5').ok).toBe(false);
    expect(parsePgn('').ok).toBe(false);
    expect(sanitizePgn('a'.repeat(300_000)).ok).toBe(false);
  });

  it('strips control characters and splits multi-game files', () => {
    const s = sanitizePgn('1. e4\u0000 e5\u0007');
    expect(s.ok && s.value).toBe('1. e4 e5');
    const two = '[Event "A"]\n\n1. e4 e5 *\n\n[Event "B"]\n\n1. d4 d5 *';
    expect(splitPgnGames(two)).toHaveLength(2);
  });

  it('rejects an invalid [FEN] tag', () => {
    expect(parsePgn('[SetUp "1"]\n[FEN "garbage"]\n\n1. e4').ok).toBe(false);
  });
});

describe('helpers', () => {
  it('converts UCI to SAN and PVs to SAN lines', () => {
    expect(uciToSan(START_FEN, 'g1f3')).toBe('Nf3');
    expect(uciToSan(START_FEN, 'e2e5')).toBeNull();
    expect(pvToSan(START_FEN, ['e2e4', 'e7e5', 'g1f3', 'zzzz'])).toEqual(['e4', 'e5', 'Nf3']);
    expect(formatLine(['e4', 'e5', 'Nf3'])).toBe('1. e4 e5 2. Nf3');
    expect(formatLine(['e5', 'Nf3'], 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1')).toBe('1... e5 2. Nf3');
  });

  it('finds hanging pieces and attacked squares', () => {
    const fen = '4k3/8/8/5n2/8/8/8/1B2K3 b - - 0 1'; // Bb1 attacks the undefended Nf5
    expect(hangingPieces(fen, 'b')).toEqual(['f5']);
    expect(hangingPieces('4k3/5n2/8/8/2B5/8/8/4K3 b - - 0 1', 'b')).toEqual([]); // Nf7 defended by the king
    expect(attackedSquares('4k3/8/8/8/8/8/8/R3K3 w - - 0 1', 'w')).toContain('a8');
    expect(materialBalance('4k3/8/8/8/8/8/8/R3K3 w - - 0 1')).toBe(5);
  });
});

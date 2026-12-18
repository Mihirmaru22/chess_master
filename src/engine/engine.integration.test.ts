// @vitest-environment node
import { afterAll, describe, expect, it } from 'vitest';
import { UciEngine, type EngineTransport } from './engine';
import { nodeStockfishTransport } from './nodeTransport';
import { uciToSan } from '../chess/game';

/** These tests run the REAL Stockfish 19 WASM engine (lite build) under Node. */
describe('Stockfish integration (real engine)', () => {
  const engine = new UciEngine(nodeStockfishTransport);
  afterAll(() => engine.terminate());

  it('loads and completes the UCI handshake', async () => {
    await engine.init();
    expect(engine.state).toBe('ready');
    expect(engine.engineName).toMatch(/Stockfish/);
  });

  it('finds a mate in one and reports a mate score', async () => {
    // White: Kg1, Rd1 vs Black Kg8 with pawns f7 g7 h7 → Rd8#
    const fen = '6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1';
    const infos: number[] = [];
    const res = await engine.search({ fen, limits: { depth: 6 }, onInfo: (i) => infos.push(i.depth) }).promise;
    expect(res.bestMove).toBe('d1d8');
    expect(uciToSan(fen, res.bestMove!)).toBe('Rd8#');
    expect(res.lines[0]?.score).toEqual({ type: 'mate', value: 1 });
    expect(infos.length).toBeGreaterThan(0);
  });

  it('evaluates a position with a centipawn score and principal variation', async () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
    const res = await engine.search({ fen, limits: { depth: 8 } }).promise;
    expect(res.lines[0]?.score?.type).toBe('cp');
    expect(Math.abs(res.lines[0]!.score!.value)).toBeLessThan(150);
    expect(res.lines[0]!.pv.length).toBeGreaterThan(0);
    expect(res.bestMove).toMatch(/^[a-h][1-8][a-h][1-8]/);
  });

  it('supports MultiPV', async () => {
    const fen = 'r1bqkbnr/pppp1ppp/2n5/4p3/4P3/5N2/PPPP1PPP/RNBQKB1R w KQkq - 2 3';
    const res = await engine.search({ fen, limits: { depth: 8 }, options: { multiPv: 3 } }).promise;
    expect(res.lines.length).toBe(3);
    expect(new Set(res.lines.map((l) => l.pv[0])).size).toBe(3);
  });

  it('cancels a running analysis and stays usable', async () => {
    const fen = 'r1bq1rk1/pp2bppp/2n1pn2/3p4/2PP4/2N1PN2/PP2BPPP/R2QKB1R w KQ - 0 8';
    const h = engine.search({ fen, limits: { depth: 40 } });
    setTimeout(() => h.cancel(), 150);
    const res = await h.promise;
    expect(res.stopped).toBe(true);
    const after = await engine.search({ fen: '6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1', limits: { depth: 4 } }).promise;
    expect(after.bestMove).toBe('d1d8');
  });

  it('runs multiple sequential and queued analyses without mixing results', async () => {
    const fens = [
      '6k1/5ppp/8/8/8/8/8/3R2K1 w - - 0 1',
      '3r2k1/8/8/8/8/8/5PPP/6K1 b - - 0 1',
      '7k/8/8/8/8/8/8/K5Q1 w - - 0 1',
    ];
    const handles = fens.map((fen) => engine.search({ fen, limits: { depth: 5 } }));
    const results = await Promise.all(handles.map((h) => h.promise));
    expect(results.map((r) => r.fen)).toEqual(fens);
    expect(results[0]!.bestMove).toBe('d1d8');
    expect(results[1]!.bestMove).toBe('d8d1');
  });

  it('rejects illegal positions without sending them to the engine', async () => {
    await expect(engine.search({ fen: '7k/8/8/8/8/8/8/K6Q w - - 0 1', limits: { depth: 2 } }).promise).rejects.toThrow(/Invalid position/);
    await expect(engine.search({ fen: 'not a fen', limits: { depth: 2 } }).promise).rejects.toThrow(/Invalid position/);
    expect(engine.state).toBe('ready');
  });

  it('cancelling a queued job resolves it without running', async () => {
    const a = engine.search({ fen: fensStart, limits: { depth: 6 } });
    const b = engine.search({ fen: fensStart, limits: { depth: 6 } });
    b.cancel();
    const rb = await b.promise;
    expect(rb.stopped).toBe(true);
    expect(rb.bestMove).toBeNull();
    await a.promise;
  });

  it('plays a legal move with a weak skill level (opponent mode)', async () => {
    const fen = 'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1';
    for (let i = 0; i < 3; i++) {
      const res = await engine.search({ fen, limits: { depth: 1, movetime: 100 }, options: { skillLevel: 0 } }).promise;
      expect(uciToSan(fen, res.bestMove!)).not.toBeNull();
    }
  });
});

const fensStart = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

describe('Engine error handling', () => {
  it('reports an error when the worker fails to load', async () => {
    const broken = (): EngineTransport => {
      const t: EngineTransport = {
        onmessage: null,
        onerror: null,
        postMessage() {
          setTimeout(() => t.onerror?.(new Error('404')), 5);
        },
        terminate() {},
      };
      return t;
    };
    const e = new UciEngine(broken);
    await expect(e.init()).rejects.toThrow(/engine/i);
    expect(e.state).toBe('error');
    await expect(e.search({ fen: fensStart, limits: { depth: 1 } }).promise).rejects.toThrow();
  });

  it('times out when the engine never answers', async () => {
    const silent = (): EngineTransport => ({ onmessage: null, onerror: null, postMessage() {}, terminate() {} });
    const e = new UciEngine(silent, { initTimeoutMs: 100 });
    await expect(e.init()).rejects.toThrow(/did not respond/);
    expect(e.state).toBe('error');
  });

  it('rejects in-flight searches if the worker crashes mid-search', async () => {
    let t!: EngineTransport;
    const crashing = (): EngineTransport => {
      t = {
        onmessage: null,
        onerror: null,
        postMessage(m: string) {
          if (m === 'uci') setTimeout(() => t.onmessage?.({ data: 'uciok' }), 1);
          if (m === 'isready') setTimeout(() => t.onmessage?.({ data: 'readyok' }), 1);
          if (m.startsWith('go')) setTimeout(() => t.onerror?.(new Error('boom')), 5);
        },
        terminate() {},
      };
      return t;
    };
    const e = new UciEngine(crashing);
    await e.init();
    await expect(e.search({ fen: fensStart, limits: { depth: 3 } }).promise).rejects.toThrow(/crashed/);
    expect(e.state).toBe('error');
  });
});

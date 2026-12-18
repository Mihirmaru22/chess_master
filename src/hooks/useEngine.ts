import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { Chess } from 'chess.js';
import type { EngineState, UciEngine } from '../engine/engine';
import { getAnalysisEngine } from '../engine/service';
import { toWhitePov, type InfoLine, type Score } from '../engine/uci';
import { pvToSan } from '../chess/game';
import { checkFen } from '../chess/validation';

/** Subscribe to an engine's lifecycle state (idle/loading/ready/error). */
export function useEngineState(engine: UciEngine = getAnalysisEngine()): { state: EngineState; error: string | undefined } {
  const state = useSyncExternalStore(
    (cb) => engine.subscribe(() => cb()),
    () => engine.state,
    () => engine.state,
  );
  return { state, error: engine.lastError };
}

export interface AnalysisLine {
  multipv: number;
  depth: number;
  /** Score from White's point of view. */
  score: Score | undefined;
  pvUci: string[];
  pvSan: string[];
}

export interface EngineAnalysis {
  /** FEN these results belong to (stale results are never shown for another FEN). */
  fen: string | null;
  lines: AnalysisLine[];
  depth: number;
  running: boolean;
  error: string | null;
  bestMoveUci: string | null;
}

const EMPTY: EngineAnalysis = { fen: null, lines: [], depth: 0, running: false, error: null, bestMoveUci: null };

/**
 * Continuous analysis of `fen` while `enabled`. A new FEN cancels the previous
 * search; info lines from the old search are dropped (stale-result handling).
 */
export function useEngineAnalysis(fen: string, opts: { enabled: boolean; depth: number; multiPv?: number; engine?: UciEngine }): EngineAnalysis & { restart: () => void } {
  const engine = opts.engine ?? getAnalysisEngine();
  const [result, setResult] = useState<EngineAnalysis>(EMPTY);
  const [nonce, setNonce] = useState(0);
  const tokenRef = useRef(0);

  useEffect(() => {
    const token = ++tokenRef.current;
    if (!opts.enabled) {
      setResult(EMPTY);
      return;
    }
    const valid = checkFen(fen);
    if (!valid.ok) {
      setResult({ ...EMPTY, fen, error: 'Invalid position.' });
      return;
    }
    const c = new Chess(fen);
    if (c.isGameOver()) {
      setResult({ ...EMPTY, fen, error: null });
      return;
    }
    const side = c.turn();
    const lines = new Map<number, AnalysisLine>();
    setResult({ ...EMPTY, fen, running: true });
    let handle: { cancel: () => void } | null = null;
    let cancelled = false;
    const toLine = (i: InfoLine): AnalysisLine => ({
      multipv: i.multipv,
      depth: i.depth,
      score: i.score ? toWhitePov(i.score, side) : undefined,
      pvUci: i.pv,
      pvSan: pvToSan(fen, i.pv, 10),
    });
    engine
      .init()
      .then(() => {
        if (cancelled || token !== tokenRef.current) return;
        const h = engine.search({
          fen,
          limits: { depth: opts.depth },
          options: { multiPv: opts.multiPv ?? 1 },
          onInfo: (info) => {
            if (token !== tokenRef.current || info.bound || !info.score) return;
            lines.set(info.multipv, toLine(info));
            const sorted = [...lines.values()].sort((a, b) => a.multipv - b.multipv);
            setResult((r) => (r.fen === fen ? { ...r, lines: sorted, depth: Math.max(r.depth, info.depth), bestMoveUci: sorted[0]?.pvUci[0] ?? null } : r));
          },
        });
        handle = h;
        return h.promise.then((res) => {
          if (token !== tokenRef.current) return;
          setResult((r) => (r.fen === fen ? { ...r, running: false, bestMoveUci: res.bestMove ?? r.bestMoveUci } : r));
        });
      })
      .catch((e: unknown) => {
        if (token !== tokenRef.current) return;
        setResult({ ...EMPTY, fen, error: e instanceof Error ? e.message : String(e) });
      });
    return () => {
      cancelled = true;
      handle?.cancel();
    };
  }, [fen, opts.enabled, opts.depth, opts.multiPv, engine, nonce]);

  return { ...result, restart: () => setNonce((n) => n + 1) };
}

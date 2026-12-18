import { UciEngine, type EngineTransport } from './engine';

/**
 * App-wide engine instances. Two independent workers are used so that the
 * computer opponent and the analysis panel never compete for one search queue.
 */
function browserTransport(): EngineTransport {
  if (typeof Worker === 'undefined') throw new Error('Web Workers are not supported in this browser.');
  if (typeof WebAssembly === 'undefined') throw new Error('WebAssembly is not supported in this browser.');
  const base = import.meta.env.BASE_URL ?? '/';
  const w = new Worker(`${base}stockfish/stockfish-19-lite-single.js`);
  return w as unknown as EngineTransport;
}

let analysisEngine: UciEngine | null = null;
let playEngine: UciEngine | null = null;
let factory: () => EngineTransport = browserTransport;

/** Tests can swap the transport factory. */
export function setEngineFactory(f: () => EngineTransport) {
  factory = f;
  analysisEngine?.terminate();
  playEngine?.terminate();
  analysisEngine = null;
  playEngine = null;
}

export function getAnalysisEngine(): UciEngine {
  if (!analysisEngine) analysisEngine = new UciEngine(() => factory());
  return analysisEngine;
}

export function getPlayEngine(): UciEngine {
  if (!playEngine) playEngine = new UciEngine(() => factory());
  return playEngine;
}

// Node-only transport that runs the real Stockfish WASM engine from the
// `stockfish` npm package. Used by integration tests and build scripts.
import { createRequire } from 'node:module';
import type { EngineTransport } from './engine';

interface NodeStockfish {
  processCommand(cmd: string): void;
  terminate?: () => void;
}

export function nodeStockfishTransport(): EngineTransport {
  const require = createRequire(import.meta.url);
  const load = require('stockfish') as (flavor: string, cb: (line: string) => void) => NodeStockfish;
  const t: EngineTransport = {
    onmessage: null,
    onerror: null,
    postMessage(msg: string) {
      engine.processCommand(msg);
    },
    terminate() {
      try {
        engine.terminate?.();
      } catch {
        /* ignore */
      }
    },
  };
  const engine = load('lite-single', (line: string) => {
    queueMicrotask(() => t.onmessage?.({ data: line }));
  });
  return t;
}

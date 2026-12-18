// Copies the Stockfish WASM engine (lite, single-threaded build) from the
// `stockfish` npm package into public/stockfish so Vite serves it as a static
// asset and the service worker can cache it for offline use.
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const pkgDir = dirname(require.resolve('stockfish/package.json'));
const outDir = join(process.cwd(), 'public', 'stockfish');
mkdirSync(outDir, { recursive: true });

const files = [
  ['bin/stockfish-19-lite-single.js', 'stockfish-19-lite-single.js'],
  ['bin/stockfish-19-lite-single.wasm', 'stockfish-19-lite-single.wasm'],
  ['Copying.txt', 'COPYING.txt'],
];
for (const [src, dest] of files) {
  const from = join(pkgDir, src);
  if (!existsSync(from)) {
    console.error(`[engine:copy] Missing ${from}. Is the "stockfish" package installed?`);
    process.exit(1);
  }
  const to = join(outDir, dest);
  if (!existsSync(to) || statSync(to).size !== statSync(from).size) copyFileSync(from, to);
}
console.log('[engine:copy] Stockfish 19 (lite, single-threaded) ready in public/stockfish');

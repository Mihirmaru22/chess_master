// Builds src/content/openings/openings.json from the CC0 lichess-org/chess-openings
// dataset (scripts/data-src/{a..e}.tsv). Every line is replayed with chess.js;
// any line that fails to parse is reported and skipped.
import { readFileSync, writeFileSync } from 'node:fs';
import { Chess } from 'chess.js';

const out = [];
let bad = 0;
for (const f of ['a', 'b', 'c', 'd', 'e']) {
  const lines = readFileSync(`scripts/data-src/${f}.tsv`, 'utf8').trim().split('\n').slice(1);
  for (const line of lines) {
    const [eco, name, pgn] = line.split('\t');
    const c = new Chess();
    try {
      c.loadPgn(pgn);
    } catch {
      bad++;
      continue;
    }
    const sans = c.history();
    const epd = c.fen().split(' ').slice(0, 4).join(' ');
    out.push({ eco, name, moves: sans.join(' '), epd });
  }
}
writeFileSync(
  'src/content/openings/openings.json',
  JSON.stringify({ source: 'lichess-org/chess-openings (CC0 1.0)', url: 'https://github.com/lichess-org/chess-openings', count: out.length, openings: out }),
);
console.log(`openings: ${out.length} lines written, ${bad} rejected`);

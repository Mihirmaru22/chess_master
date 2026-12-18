// Builds src/content/puzzles/puzzles.json from the official Lichess puzzle
// database (https://database.lichess.org/#puzzles, CC0 1.0).
//
// Usage:
//   node scripts/build-puzzles.mjs                    # download & stream the latest dump
//   node scripts/build-puzzles.mjs path/to/lichess_db_puzzle.csv.zst
//   curl -sL <url> | node scripts/build-puzzles.mjs - # read the .zst from stdin
//
// Nothing is invented: every puzzle keeps its Lichess id, FEN, moves, rating
// and themes. Each one is replayed with chess.js and rejected if any move is
// illegal or a "mateInN" puzzle does not end in checkmate. The only text added
// is a short theme-based explanation, generated from the Lichess theme tags.
import { createReadStream, writeFileSync } from 'node:fs';
import { Readable } from 'node:stream';
import { Chess } from 'chess.js';
import { Decompress } from 'fzstd';

const URL = 'https://database.lichess.org/lichess_db_puzzle.csv.zst';
const OUT = 'src/content/puzzles/puzzles.json';

const THEMES = ['fork', 'pin', 'skewer', 'discoveredAttack', 'doubleCheck', 'deflection', 'attraction', 'capturingDefender', 'backRankMate', 'mate', 'hangingPiece', 'defensiveMove', 'mateIn1', 'mateIn2', 'mateIn3'];
const MIN_RATING = 400;
const MAX_RATING = 2200;
const BAND = 100;
const PER_BUCKET = Number(process.env.PER_BUCKET ?? 10);
const MIN_POPULARITY = 85;
const MIN_PLAYS = 1000;
const MAX_RD = 80;
const MAX_MOVES = 8;

const THEME_TEXT = {
  mateIn1: 'Checkmate in one move: look at every check first.',
  mateIn2: 'Mate in two: a forcing first move (usually a check or a sacrifice) leaves only one defence, then mate.',
  mateIn3: 'Mate in three: keep giving checks or making threats so the defender never gets a free move.',
  backRankMate: 'Back-rank mate: the king is trapped behind its own pawns and a rook or queen mates on the last rank.',
  mate: 'A mating attack: count the king’s flight squares and take them away.',
  fork: 'Fork: one piece attacks two targets at once and the opponent cannot save both.',
  pin: 'Pin: a piece cannot move (or should not) because a more valuable piece stands behind it.',
  skewer: 'Skewer: attack a valuable piece so that when it moves, the piece behind it falls.',
  discoveredAttack: 'Discovered attack: moving one piece unmasks an attack by another.',
  doubleCheck: 'Double check: two pieces give check at once, so the king must move.',
  deflection: 'Deflection: force a defender away from the square or piece it guards.',
  attraction: 'Attraction: lure a piece (often the king) onto a square where it can be hit.',
  capturingDefender: 'Remove the defender: capture the piece that protects the real target.',
  hangingPiece: 'A piece is undefended — take it, but check that the capture is safe.',
  defensiveMove: 'Defence first: find the move that parries the threat (and keeps your advantage).',
  advantage: 'The solution wins material or a decisive advantage.',
  crushing: 'The solution wins decisively.',
  equality: 'The solution saves a difficult position.',
};

function explain(themes) {
  const order = ['mateIn1', 'mateIn2', 'mateIn3', 'backRankMate', 'doubleCheck', 'fork', 'pin', 'skewer', 'discoveredAttack', 'deflection', 'attraction', 'capturingDefender', 'hangingPiece', 'defensiveMove', 'mate'];
  const parts = order.filter((t) => themes.includes(t)).slice(0, 2).map((t) => THEME_TEXT[t]);
  const outcome = ['crushing', 'advantage', 'equality'].find((t) => themes.includes(t));
  if (outcome && !themes.some((t) => t.startsWith('mate'))) parts.push(THEME_TEXT[outcome]);
  return parts.join(' ') || 'Find the strongest forcing move.';
}

function validate(fen, moves, themes) {
  let c;
  try {
    c = new Chess(fen);
  } catch {
    return false;
  }
  for (const uci of moves) {
    try {
      c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
    } catch {
      return false;
    }
  }
  if (themes.some((t) => /^mateIn\d$/.test(t)) && !c.isCheckmate()) return false;
  return true;
}

const buckets = new Map(); // `${theme}:${band}` -> count
const bandOf = (r) => Math.floor(r / BAND) * BAND;
const totalBuckets = THEMES.length * ((MAX_RATING - MIN_RATING) / BAND);
let fullBuckets = 0;
const out = [];
const stats = { lines: 0, considered: 0, invalid: 0 };

function consider(line) {
  stats.lines++;
  // PuzzleId,FEN,Moves,Rating,RatingDeviation,Popularity,NbPlays,Themes,GameUrl,OpeningTags
  const f = line.split(',');
  if (f.length < 8 || f[0] === 'PuzzleId') return;
  const rating = Number(f[3]);
  if (!(rating >= MIN_RATING && rating < MAX_RATING)) return;
  if (Number(f[4]) > MAX_RD || Number(f[5]) < MIN_POPULARITY || Number(f[6]) < MIN_PLAYS) return;
  const moves = f[2].split(' ');
  if (moves.length < 2 || moves.length > MAX_MOVES) return;
  const themes = f[7].split(' ').filter(Boolean);
  const band = bandOf(rating);
  const target = THEMES.find((t) => themes.includes(t) && (buckets.get(`${t}:${band}`) ?? 0) < PER_BUCKET);
  if (!target) return;
  stats.considered++;
  if (!validate(f[1], moves, themes)) {
    stats.invalid++;
    return;
  }
  const key = `${target}:${band}`;
  const n = (buckets.get(key) ?? 0) + 1;
  buckets.set(key, n);
  if (n === PER_BUCKET) fullBuckets++;
  out.push({
    id: f[0],
    fen: f[1],
    moves,
    rating,
    themes,
    source: 'Lichess puzzle database (CC0)',
    url: `https://lichess.org/training/${f[0]}`,
    explanation: explain(themes),
    popularity: Number(f[5]),
    plays: Number(f[6]),
  });
}

async function input() {
  const arg = process.argv[2];
  if (arg === '-') return process.stdin;
  if (arg) return createReadStream(arg);
  console.log(`Downloading ${URL} …`);
  const res = await fetch(URL);
  if (!res.ok || !res.body) throw new Error(`Download failed: HTTP ${res.status}`);
  return Readable.fromWeb(res.body);
}

const stream = await input();
const decoder = new TextDecoder();
let rest = '';
let done = false;
const zstd = new Decompress((chunk) => {
  if (done) return;
  rest += decoder.decode(chunk, { stream: true });
  const lines = rest.split('\n');
  rest = lines.pop() ?? '';
  for (const l of lines) {
    consider(l);
    if (fullBuckets >= totalBuckets) {
      done = true;
      break;
    }
  }
});

for await (const chunk of stream) {
  zstd.push(new Uint8Array(chunk));
  if (done) break;
  if (stats.lines && stats.lines % 500_000 < 2000) process.stdout.write(`\r${stats.lines.toLocaleString()} lines, ${out.length} kept   `);
}
if (!done && rest) consider(rest);
if (typeof stream.destroy === 'function') stream.destroy();

out.sort((a, b) => a.rating - b.rating || a.id.localeCompare(b.id));
writeFileSync(
  OUT,
  JSON.stringify({
    source: 'Lichess puzzle database',
    license: 'CC0 1.0',
    url: 'https://database.lichess.org/#puzzles',
    generatedAt: new Date().toISOString().slice(0, 10),
    filters: { minPopularity: MIN_POPULARITY, minPlays: MIN_PLAYS, maxRatingDeviation: MAX_RD, ratingRange: [MIN_RATING, MAX_RATING], perThemeAndBand: PER_BUCKET },
    count: out.length,
    puzzles: out,
  }),
);
console.log(`\npuzzles: ${out.length} written (${stats.lines.toLocaleString()} lines read, ${stats.invalid} rejected by validation, ${fullBuckets}/${totalBuckets} buckets full)`);
process.exit(0);

// @vitest-environment node
/**
 * Difficulty ladder: plays the opponent presets against each other with the
 * real Stockfish WASM engine to check that each preset is stronger than the
 * one below it. This checks ORDER only — the presets are not Elo-calibrated.
 *
 *   npm run engine:ladder            (GAMES=8 per adjacent pair by default)
 *
 * Unfinished games are adjudicated by a depth-12 evaluation of the final
 * position: |eval| >= 300 cp is scored as a win, otherwise a draw.
 */
import { afterAll, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { UciEngine } from '../src/engine/engine';
import { nodeStockfishTransport } from '../src/engine/nodeTransport';
import { DIFFICULTIES, DIFFICULTY_ORDER, type Difficulty } from '../src/engine/levels';

const GAMES = Number(process.env.GAMES ?? 8);
const MAX_PLIES = 120;
const ADJUDICATE_CP = 300;

// Short, common openings so the games do not all start from the same position.
const OPENINGS = ['e2e4 e7e5', 'd2d4 d7d5', 'e2e4 c7c5', 'c2c4 e7e5', 'g1f3 d7d5', 'e2e4 e7e6', 'd2d4 g8f6', 'e2e4 c7c6'];

// One engine instance (the stockfish npm loader supports one WASM instance per
// process); each search sends that side's options, and the hash is cleared before
// every move so one side never benefits from the other side's search.
const engine = new UciEngine(nodeStockfishTransport);
afterAll(() => engine.terminate());

/** Returns the score for `white` (1, 0.5 or 0) and how the game ended. */
async function play(white: Difficulty, black: Difficulty, opening: string): Promise<{ score: number; how: string; plies: number }> {
  const c = new Chess();
  for (const m of opening.split(' ')) c.move({ from: m.slice(0, 2), to: m.slice(2, 4) });
  while (!c.isGameOver() && c.history().length < MAX_PLIES) {
    const side = c.turn();
    const d = side === 'w' ? white : black;
    engine.newGame();
    const res = await engine.search({ fen: c.fen(), limits: d.limits, options: d.options }).promise;
    if (!res.bestMove) break;
    c.move({ from: res.bestMove.slice(0, 2), to: res.bestMove.slice(2, 4), promotion: res.bestMove[4] });
  }
  const plies = c.history().length;
  if (c.isCheckmate()) return { score: c.turn() === 'w' ? 0 : 1, how: 'mate', plies };
  if (c.isGameOver()) return { score: 0.5, how: 'draw', plies };
  const r = await engine.search({ fen: c.fen(), limits: { depth: 12 }, options: { skillLevel: 20 } }).promise;
  const s = r.lines[0]?.score;
  let whiteCp = 0;
  if (s) {
    const pov = s.type === 'mate' ? (s.value > 0 ? 10000 : -10000) : s.value;
    whiteCp = c.turn() === 'w' ? pov : -pov;
  }
  if (whiteCp >= ADJUDICATE_CP) return { score: 1, how: `adjudicated ${whiteCp}`, plies };
  if (whiteCp <= -ADJUDICATE_CP) return { score: 0, how: `adjudicated ${whiteCp}`, plies };
  return { score: 0.5, how: `adjudicated ${whiteCp}`, plies };
}

it(
  'each preset scores at least 50% against the preset below it',
  async () => {
    await engine.init();
    const summary: { pair: string; stronger: number; games: number }[] = [];
    for (let i = 0; i + 1 < DIFFICULTY_ORDER.length; i++) {
      const weak = DIFFICULTIES[DIFFICULTY_ORDER[i]!];
      const strong = DIFFICULTIES[DIFFICULTY_ORDER[i + 1]!];
      let points = 0;
      for (let g = 0; g < GAMES; g++) {
        const strongIsWhite = g % 2 === 0;
        const opening = OPENINGS[Math.floor(g / 2) % OPENINGS.length]!;
        const r = await play(strongIsWhite ? strong : weak, strongIsWhite ? weak : strong, opening);
        const p = strongIsWhite ? r.score : 1 - r.score;
        points += p;
        console.log(`${strong.id} vs ${weak.id} [${opening}] ${strongIsWhite ? 'white' : 'black'}: ${p} (${r.how}, ${r.plies} plies)`);
      }
      summary.push({ pair: `${strong.id} > ${weak.id}`, stronger: points, games: GAMES });
    }
    console.table(summary);
    for (const s of summary) expect(s.stronger / s.games, s.pair).toBeGreaterThanOrEqual(0.5);
  },
  60 * 60 * 1000,
);

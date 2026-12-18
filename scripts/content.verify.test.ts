// @vitest-environment node
/**
 * Verifies lesson, diagnostic and endgame content with the REAL Stockfish engine.
 * Run with: npm run data:verify   (takes several minutes)
 *
 *  - every move listed in an "engine" acceptance is within tolerance of the
 *    engine's best move (or both keep a decisive advantage);
 *  - the main answer of every "moves" acceptance is not a mistake;
 *  - endgame goals (win/draw/mate/promote/move) match the engine's evaluation.
 */
import { afterAll, beforeAll, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { UciEngine } from '../src/engine/engine';
import { nodeStockfishTransport } from '../src/engine/nodeTransport';
import type { Score } from '../src/engine/uci';
import { scoreToCp, formatScore } from '../src/engine/uci';
import { engineAccepts } from '../src/learning/exercise';
import { LESSONS } from '../src/content/curriculum';
import { DIAGNOSTIC } from '../src/content/diagnostic';
import { ENDGAMES } from '../src/content/endgames';
import type { Exercise, MoveExercise } from '../src/content/types';
import { uciToSan } from '../src/chess/game';

const DEPTH = Number(process.env.VERIFY_DEPTH ?? 14);
const engine = new UciEngine(nodeStockfishTransport);
beforeAll(async () => {
  await engine.init();
}, 60_000);
afterAll(() => engine.terminate());

function neg(s: Score): Score {
  return s.type === 'mate' ? { type: 'mate', value: -s.value } : { type: 'cp', value: -s.value };
}

/** Evaluation of `fen` from the side to move. */
async function evalFen(fen: string, depth = DEPTH): Promise<{ score: Score; best: string | null }> {
  const c = new Chess(fen);
  if (c.isCheckmate()) return { score: { type: 'mate', value: -0 }, best: null };
  if (c.isDraw() || c.isStalemate()) return { score: { type: 'cp', value: 0 }, best: null };
  const r = await engine.search({ fen, limits: { depth } }).promise;
  return { score: r.lines[0]?.score ?? { type: 'cp', value: 0 }, best: r.bestMove ? uciToSan(fen, r.bestMove) : null };
}

/** Score of playing `san` in `fen`, from the mover's point of view. */
async function evalMove(fen: string, san: string): Promise<Score> {
  const c = new Chess(fen);
  c.move(san);
  if (c.isCheckmate()) return { type: 'mate', value: 1 };
  if (c.isDraw() || c.isStalemate()) return { type: 'cp', value: 0 };
  return neg((await evalFen(c.fen())).score);
}

const problems: string[] = [];
const report: string[] = [];

async function checkMoveExercise(ex: MoveExercise, where: string) {
  if (ex.accept.kind === 'mate') return;
  const root = await evalFen(ex.fen);
  const best = root.score;
  if (ex.accept.kind === 'engine') {
    const tol = ex.accept.tolerance;
    const scores: string[] = [];
    for (const m of ex.accept.moves) {
      const s = await evalMove(ex.fen, m);
      scores.push(`${m} ${formatScore(s)}`);
      if (!engineAccepts(best, s, tol)) problems.push(`${where}: ${m} ${formatScore(s)} vs best ${root.best} ${formatScore(best)} (tol ${tol})`);
    }
    if (root.best && !ex.accept.moves.some((m) => m.replace(/[+#]/g, '') === root.best!.replace(/[+#]/g, ''))) report.push(`${where}: engine best ${root.best} ${formatScore(best)} not in list [${scores.join(', ')}]`);
  } else {
    const main = ex.accept.moves[0]!;
    const s = await evalMove(ex.fen, main);
    if (!engineAccepts(best, s, 150)) problems.push(`${where}: main answer ${main} ${formatScore(s)} vs best ${root.best} ${formatScore(best)}`);
  }
}

async function checkExercise(ex: Exercise, where: string) {
  if (ex.kind === 'move') await checkMoveExercise(ex, where);
}

it(
  'lesson and diagnostic move exercises agree with the engine',
  async () => {
    for (const l of LESSONS) {
      await checkExercise(l.guided, `${l.id}/guided`);
      await checkExercise(l.challenge, `${l.id}/challenge`);
    }
    for (const d of DIAGNOSTIC) await checkExercise(d.exercise, d.id);
    console.log('REPORT\n' + report.join('\n'));
    console.log('PROBLEMS\n' + problems.join('\n'));
    expect(problems).toEqual([]);
  },
  60 * 60_000,
);

it(
  'endgame goals match the engine evaluation',
  async () => {
    const bad: string[] = [];
    for (const e of ENDGAMES) {
      const { score, best } = await evalFen(e.fen, 18);
      const cp = scoreToCp(score);
      const line = `${e.id} [${e.goal}] best ${best} ${formatScore(score)}`;
      if ((e.goal === 'win' || e.goal === 'promote') && !(cp >= 300)) bad.push(line);
      if (e.goal === 'mate' && !(score.type === 'mate' && score.value > 0) && cp < 400) bad.push(line);
      if (e.goal === 'draw' && !(cp >= -100)) bad.push(line);
      if (e.goal === 'move') {
        for (const a of e.answers ?? []) {
          const s = await evalMove(e.fen, a);
          if (!engineAccepts(score, s, 60) && !(scoreToCp(s) >= -60 && cp < 100)) bad.push(`${line}: answer ${a} ${formatScore(s)}`);
        }
      }
      console.log(line);
    }
    console.log('ENDGAME PROBLEMS\n' + bad.join('\n'));
    expect(bad).toEqual([]);
  },
  60 * 60_000,
);

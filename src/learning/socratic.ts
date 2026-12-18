import { Chess, type Color, type Square } from 'chess.js';
import { checkFen } from '../chess/validation';
import { PIECE_VALUES } from '../chess/game';
import type { SocraticStep, SocraticTree } from '../content/socratic';
import { shuffle, seededRandom } from '../lib/rng';

/** A concrete question generated from a tree step for one position. */
export type SocraticQuestion =
  | {
      kind: 'choice';
      stepId: string;
      question: string;
      options: { id: string; text: string; correct: boolean; feedback: string; errorTag?: string }[];
    }
  | { kind: 'squares'; stepId: string; question: string; answer: string[]; explanation: string; missTag: string; extraTag: string }
  | { kind: 'multi'; stepId: string; question: string; options: string[]; answer: string[]; explanation: string; missTag: string }
  | { kind: 'candidate'; stepId: string; question: string }
  | { kind: 'reflection'; stepId: string; question: string; placeholder: string };

const NAMES: Record<string, string> = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };

function other(c: Color): Color {
  return c === 'w' ? 'b' : 'w';
}

/** Undefended (zero defenders) non-king pieces of `color`. */
export function undefendedPieces(fen: string, color: Color): Square[] {
  const c = new Chess(fen);
  const out: Square[] = [];
  for (const row of c.board()) for (const p of row) if (p && p.color === color && p.type !== 'k' && c.attackers(p.square, color).length === 0) out.push(p.square);
  return out.sort();
}

/** Minor pieces of `color` still on their original squares. */
export function undevelopedMinors(fen: string, color: Color): Square[] {
  const c = new Chess(fen);
  const home = color === 'w' ? { n: ['b1', 'g1'], b: ['c1', 'f1'] } : { n: ['b8', 'g8'], b: ['c8', 'f8'] };
  const out: Square[] = [];
  for (const [type, squares] of Object.entries(home)) {
    for (const s of squares) {
      const p = c.get(s as Square);
      if (p && p.color === color && p.type === type) out.push(s as Square);
    }
  }
  return out.sort();
}

export interface Threat {
  kind: 'mate' | 'material' | 'check';
  san: string;
  text: string;
}

/**
 * What the opponent would do if it were their move ("null move" analysis).
 * Returns real threats, most serious first, and harmless forcing moves that
 * can serve as distractors.
 */
export function opponentThreats(fen: string): { inCheck: boolean; threats: Threat[]; harmless: Threat[] } {
  const c = new Chess(fen);
  if (c.inCheck()) return { inCheck: true, threats: [], harmless: [] };
  const parts = fen.split(' ');
  parts[1] = parts[1] === 'w' ? 'b' : 'w';
  parts[3] = '-';
  const swapped = parts.join(' ');
  if (!checkFen(swapped).ok) return { inCheck: false, threats: [], harmless: [] };
  const s = new Chess(swapped);
  const me = c.turn();
  const threats: Threat[] = [];
  const harmless: Threat[] = [];
  for (const m of s.moves({ verbose: true })) {
    if (m.san.endsWith('#')) {
      threats.push({ kind: 'mate', san: m.san, text: `Checkmate with ${m.san}` });
      continue;
    }
    if (m.captured) {
      const value = PIECE_VALUES[m.captured];
      const defended = c.attackers(m.to, me).length > 0;
      const gain = defended ? value - PIECE_VALUES[m.piece] : value;
      const name = NAMES[m.captured] ?? 'piece';
      if (gain > 0) threats.push({ kind: 'material', san: m.san, text: `Winning my ${name} on ${m.to} with ${m.san}` });
      else harmless.push({ kind: 'material', san: m.san, text: `Winning my ${name} on ${m.to} with ${m.san}` });
    } else if (m.san.includes('+')) {
      harmless.push({ kind: 'check', san: m.san, text: `Checkmate with ${m.san.replace('+', '#')}` });
    }
  }
  const rank = { mate: 0, material: 1, check: 2 } as const;
  threats.sort((a, b) => rank[a.kind] - rank[b.kind] || a.san.localeCompare(b.san));
  harmless.sort((a, b) => a.san.localeCompare(b.san));
  return { inCheck: false, threats, harmless };
}

function threatQuestion(step: SocraticStep, fen: string): SocraticQuestion {
  const { inCheck, threats, harmless } = opponentThreats(fen);
  const rng = seededRandom(fen + step.id);
  if (inCheck) {
    return {
      kind: 'choice',
      stepId: step.id,
      question: step.question,
      options: [
        { id: 'check', text: 'I am in check right now: I must deal with it', correct: true, feedback: 'Correct. When you are in check, every legal move must answer the check.' },
        { id: 'none', text: 'Nothing: I can play anything I like', correct: false, feedback: 'Your king is in check. Only moves that block, capture the checker or move the king are legal.', errorTag: 'ignored-threat' },
      ],
    };
  }
  const options: { id: string; text: string; correct: boolean; feedback: string; errorTag?: string }[] = [];
  const top = threats[0];
  const realExplanation = top
    ? top.kind === 'mate'
      ? `The real danger is ${top.san}, which would be checkmate.`
      : `The real danger is ${top.san}: it wins material.`
    : 'There is no immediate threat here.';
  if (top) {
    options.push({ id: 'real', text: top.text, correct: true, feedback: `Exactly. ${realExplanation} Deal with it before anything else, unless you have something stronger.` });
    options.push({ id: 'none', text: 'Nothing serious: no mate and no piece can be won', correct: false, feedback: `Look again: ${realExplanation}`, errorTag: 'ignored-threat' });
  } else {
    options.push({ id: 'none', text: 'Nothing serious: no mate and no piece can be won', correct: true, feedback: 'Correct: no mate threat and every attacked piece is adequately defended. You are free to pursue your own plan.' });
  }
  for (const h of shuffle(harmless, rng).slice(0, 2)) {
    const fb =
      h.kind === 'check'
        ? `${h.san} would only be check, not mate: your king has a safe reply. ${realExplanation}`
        : `${h.san} does not win anything: the piece is defended and the attacker is worth as much or more. ${realExplanation}`;
    options.push({ id: `d-${h.san}`, text: h.text, correct: false, feedback: fb, errorTag: 'imagined-threat' });
  }
  return { kind: 'choice', stepId: step.id, question: step.question, options: shuffle(options, rng) };
}

function multiQuestion(step: SocraticStep, fen: string, kind: 'checks' | 'captures'): SocraticQuestion {
  const c = new Chess(fen);
  const all = c.moves({ verbose: true });
  const isTarget = (m: (typeof all)[number]) => (kind === 'checks' ? /[+#]$/.test(m.san) : Boolean(m.captured));
  const answer = all.filter(isTarget).map((m) => m.san);
  const rng = seededRandom(fen + step.id);
  // Distractors: non-target moves by the same pieces first, then others.
  const pieceSquares = new Set(all.filter(isTarget).map((m) => m.from));
  const others = all.filter((m) => !isTarget(m));
  const near = shuffle(others.filter((m) => pieceSquares.has(m.from)), rng);
  const far = shuffle(others.filter((m) => !pieceSquares.has(m.from)), rng);
  const distractors = [...near, ...far].slice(0, Math.max(3, 8 - answer.length)).map((m) => m.san);
  const options = shuffle([...answer.slice(0, 8), ...distractors], rng);
  const label = kind === 'checks' ? 'checking move' : 'capture';
  const explanation =
    answer.length === 0
      ? `There is no ${label} in this position.`
      : `The ${label}${answer.length > 1 ? 's are' : ' is'}: ${answer.join(', ')}.`;
  return {
    kind: 'multi',
    stepId: step.id,
    question: step.question,
    options,
    answer: answer.filter((a) => options.includes(a)),
    explanation,
    missTag: kind === 'checks' ? 'missed-check' : 'missed-capture',
  };
}

/** Turn a tree into concrete questions for a position. */
export function buildSocraticQuestions(tree: SocraticTree, fen: string): SocraticQuestion[] {
  const me = new Chess(fen).turn();
  return tree.steps.map((step): SocraticQuestion => {
    switch (step.kind) {
      case 'threats':
        return threatQuestion(step, fen);
      case 'undefended': {
        const color = step.side === 'mine' ? me : other(me);
        const answer = undefendedPieces(fen, color);
        return {
          kind: 'squares',
          stepId: step.id,
          question: step.question,
          answer,
          explanation: answer.length ? `Undefended: ${answer.join(', ')}. An undefended piece is a target for forks and double attacks.` : 'Every piece is defended at least once.',
          missTag: 'missed-undefended',
          extraTag: 'wrong-undefended',
        };
      }
      case 'undeveloped': {
        const answer = undevelopedMinors(fen, me);
        return {
          kind: 'squares',
          stepId: step.id,
          question: step.question,
          answer,
          explanation: answer.length ? `Still at home: ${answer.join(', ')}. Developing them is usually the priority.` : 'All of your minor pieces are developed.',
          missTag: 'missed-undeveloped',
          extraTag: 'missed-undeveloped',
        };
      }
      case 'checks':
        return multiQuestion(step, fen, 'checks');
      case 'captures':
        return multiQuestion(step, fen, 'captures');
      case 'candidate':
        return { kind: 'candidate', stepId: step.id, question: step.question };
      case 'choice':
        return { kind: 'choice', stepId: step.id, question: step.question, options: step.options };
      case 'reflection':
        return { kind: 'reflection', stepId: step.id, question: step.question, placeholder: step.placeholder };
    }
  });
}

/** Grade a set-selection answer; returns the error tag for a wrong answer. */
export function gradeSet(answer: readonly string[], selected: readonly string[]): { correct: boolean; missed: string[]; extra: string[] } {
  const a = new Set(answer);
  const s = new Set(selected);
  const missed = [...a].filter((x) => !s.has(x));
  const extra = [...s].filter((x) => !a.has(x));
  return { correct: missed.length === 0 && extra.length === 0, missed, extra };
}

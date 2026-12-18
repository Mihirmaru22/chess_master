import type { Acceptance, BoardAnnotation, ChoiceExercise, MoveExercise, PuzzleExercise, QuizQuestion, SquaresExercise } from '../types';

type Opt = [text: string, correct: boolean, feedback: string];

export function mv(
  id: string,
  fen: string,
  prompt: string,
  accept: Acceptance | string[],
  hints: string[],
  explanation: string,
  extra: Partial<Pick<MoveExercise, 'wrongMoveFeedback' | 'annotation' | 'orientation' | 'continuation'>> = {},
): MoveExercise {
  return { kind: 'move', id, fen, prompt, accept: Array.isArray(accept) ? { kind: 'moves', moves: accept } : accept, hints, explanation, ...extra };
}

export const mate: Acceptance = { kind: 'mate' };
export const engine = (moves: string[], tolerance = 60): Acceptance => ({ kind: 'engine', tolerance, moves });

export function sq(id: string, fen: string, prompt: string, answer: string[], hints: string[], explanation: string, orientation?: 'white' | 'black'): SquaresExercise {
  return { kind: 'squares', id, fen, prompt, answer: [...new Set(answer)].sort(), hints, explanation, ...(orientation ? { orientation } : {}) };
}

export function ch(id: string, prompt: string, options: Opt[], explanation: string, fen?: string, hints?: string[]): ChoiceExercise {
  return {
    kind: 'choice',
    id,
    prompt,
    options: options.map(([text, correct, feedback], i) => ({ id: `${id}-${i}`, text, correct, feedback })),
    explanation,
    ...(fen ? { fen } : {}),
    ...(hints ? { hints } : {}),
  };
}

export function q(id: string, question: string, options: Opt[], fen?: string): QuizQuestion {
  return { id, question, options: options.map(([text, correct, feedback], i) => ({ id: `${id}-${i}`, text, correct, feedback })), ...(fen ? { fen } : {}) };
}

export function pz(id: string, theme: string, ratingMax: number, pick: number, prompt: string, explanation: string): PuzzleExercise {
  return { kind: 'puzzle', id, theme, ratingMax, pick, prompt, explanation };
}

export function hl(...squares: string[]): BoardAnnotation {
  return { highlights: squares.map((square) => ({ square, tone: 'gold' as const })) };
}

export function arrows(...pairs: [string, string, ('gold' | 'green' | 'red' | 'blue')?][]): BoardAnnotation {
  return { arrows: pairs.map(([from, to, color]) => ({ from, to, color: color ?? 'gold' })) };
}

export const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
export const KINGS = '4k3/8/8/8/8/8/8/4K3 w - - 0 1';

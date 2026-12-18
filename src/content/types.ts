export type Phase = 0 | 1 | 2 | 3 | 4;

export interface BoardArrow {
  from: string;
  to: string;
  color?: 'gold' | 'green' | 'red' | 'blue';
}

export interface BoardAnnotation {
  arrows?: BoardArrow[];
  /** Squares to highlight, with an optional tone. */
  highlights?: { square: string; tone?: 'gold' | 'green' | 'red' | 'blue' }[];
}

/** A scripted demonstration: a start position and optional moves to step through. */
export interface Demo extends BoardAnnotation {
  fen: string;
  /** SAN moves played step by step with captions. */
  steps?: { move: string; caption: string; arrows?: BoardArrow[] }[];
  caption: string;
}

/**
 * How a move exercise is checked.
 *  - moves: any of these SAN moves (first is the main answer)
 *  - mate: any move that delivers checkmate
 *  - promote: any legal promotion
 */
export type Acceptance =
  | { kind: 'moves'; moves: string[] }
  | { kind: 'mate' }
  /**
   * Engine-verified: any move within `tolerance` centipawns of the engine's
   * best move is accepted. `moves` is the offline fallback list (each of them
   * verified by scripts/content.verify.test.ts to be within tolerance).
   */
  | { kind: 'engine'; tolerance: number; moves: string[] };

export interface MoveExercise {
  kind: 'move';
  id: string;
  fen: string;
  prompt: string;
  accept: Acceptance;
  /** Optional reply + follow-up moves for multi-move solutions (SAN, alternating opponent/user). */
  continuation?: string[];
  hints: string[];
  explanation: string;
  /** Explanation when a specific wrong move is played (SAN → text). */
  wrongMoveFeedback?: Record<string, string>;
  annotation?: BoardAnnotation;
  orientation?: 'white' | 'black';
}

/** Click every square that matches the question (e.g. all hanging pieces). */
export interface SquaresExercise {
  kind: 'squares';
  id: string;
  fen: string;
  prompt: string;
  /** Exact set of correct squares. */
  answer: string[];
  hints: string[];
  explanation: string;
  orientation?: 'white' | 'black';
}

export interface ChoiceExercise {
  kind: 'choice';
  id: string;
  fen?: string;
  prompt: string;
  options: { id: string; text: string; correct: boolean; feedback: string }[];
  explanation: string;
  hints?: string[];
  orientation?: 'white' | 'black';
}

/**
 * An exercise drawn from the bundled (Lichess, CC0) puzzle set by theme and
 * rating range. `pick` selects deterministically among matching puzzles.
 */
export interface PuzzleExercise {
  kind: 'puzzle';
  id: string;
  theme: string;
  ratingMax: number;
  pick: number;
  prompt: string;
  explanation: string;
}

export type Exercise = MoveExercise | SquaresExercise | ChoiceExercise | PuzzleExercise;

export interface QuizQuestion {
  id: string;
  question: string;
  fen?: string;
  options: { id: string; text: string; correct: boolean; feedback: string }[];
}

export interface Lesson {
  id: string;
  phase: Phase;
  order: number;
  title: string;
  /** 1. Learning objective. */
  objective: string;
  /** 2. Short explanation (2–4 short paragraphs). */
  explanation: string[];
  /** 3. Visual demonstration. */
  demo: Demo;
  /** 4. Interactive position the student can freely explore (legal moves only). */
  explore: { fen: string; prompt: string; annotation?: BoardAnnotation; orientation?: 'white' | 'black' };
  /** 5. Guided exercise (hints available). */
  guided: Exercise;
  /** 6. Independent challenge. */
  challenge: Exercise;
  /** 7. Solution explanation shown after the challenge. */
  solutionExplanation: string;
  /** 8. Knowledge check. */
  quiz: QuizQuestion[];
  /** Puzzle themes this lesson unlocks/relates to (for missions & practice). */
  themes: string[];
  /** Socratic question tree used during the challenge. */
  socraticTree?: string;
  estimatedMinutes: number;
  prerequisites: string[];
}

export interface PhaseInfo {
  phase: Phase;
  title: string;
  subtitle: string;
  goals: string[];
  /** Measurable readiness criteria to move on. */
  readiness: { label: string; metric: ReadinessMetric; target: number }[];
}

export type ReadinessMetric =
  | 'lessons-completed-pct'
  | 'puzzle-accuracy-30'
  | 'puzzle-rating'
  | 'games-played'
  | 'blunders-per-game'
  | 'reviews-retention'
  | 'endgames-completed'
  | 'assessment-score';

export interface Puzzle {
  id: string;
  fen: string;
  /** UCI moves: first is the opponent's setup move, then alternating solution moves. */
  moves: string[];
  rating: number;
  themes: string[];
  /** Original source & licence. */
  source: string;
  url?: string;
  /** Short explanation generated from the themes; see puzzles build script. */
  explanation: string;
  popularity?: number;
  plays?: number;
}

export interface EndgameExercise {
  id: string;
  category: EndgameCategory;
  title: string;
  fen: string;
  orientation?: 'white' | 'black';
  objective: string;
  /** What the student must achieve. */
  goal: 'win' | 'draw' | 'promote' | 'mate' | 'move';
  /** For goal=move: accepted SAN answers. */
  answers?: string[];
  /** Max moves for the student to reach the goal (optional). */
  maxMoves?: number;
  hints: string[];
  explanation: string;
  /** Opponent engine settings for play-it-out exercises. */
  opponentDepth?: number;
  difficulty: 1 | 2 | 3;
  minPhase: Phase;
}

export type EndgameCategory =
  | 'king-pawn'
  | 'opposition'
  | 'square'
  | 'races'
  | 'queen-mate'
  | 'rook-mate'
  | 'rook-endgames'
  | 'minor-pieces'
  | 'passed-pawns'
  | 'theoretical';

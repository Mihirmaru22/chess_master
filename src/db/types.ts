/**
 * Persistent record types. Bundled content (lessons, puzzles, openings,
 * endgames) lives in versioned source modules and is referenced here by id;
 * IndexedDB stores only the user's own data and progress.
 */

export type ColorPref = 'white' | 'black' | 'random';
export type TimePref = 'unlimited' | '5+0' | '10+0' | '15+10';

export interface UserProfile {
  id: 'me';
  name: string;
  createdAt: number;
  targetRating: number;
  /** Provisional estimate range; null until there is evidence. */
  estimatedRating: { low: number; high: number; confidence: 'very-low' | 'low' | 'medium' | 'high' } | null;
  preferredTrainingMinutes: number;
  preferences: {
    timeControl: TimePref;
    color: ColorPref;
    chessComUsername?: string;
    lichessUsername?: string;
    hasChessCom: boolean;
    hasLichess: boolean;
  };
  onboardingComplete: boolean;
  diagnosticCompletedAt?: number;
  /** Puzzle rating (Glicko-style, on the Lichess puzzle-rating scale). */
  puzzleRating: number;
  puzzleRatingDeviation: number;
}

export type LessonStatus = 'not-started' | 'in-progress' | 'completed';

export interface LessonProgress {
  lessonId: string;
  status: LessonStatus;
  /** Highest step index reached in the lesson player. */
  step: number;
  attempts: number;
  /** Correct first attempts / total checked items, 0–1. */
  accuracy: number;
  startedAt: number;
  completedAt?: number;
  completions: number;
  /** Marked complete from the onboarding diagnostic rather than played through. */
  testedOut?: boolean;
}

export interface PuzzleAttempt {
  id?: number;
  puzzleId: string;
  attemptedMoves: string[];
  correct: boolean;
  usedHint: boolean;
  /** Milliseconds. */
  duration: number;
  mode: 'learning' | 'timed' | 'review' | 'lesson';
  ratingBefore: number;
  ratingAfter: number;
  puzzleRating: number;
  themes: string[];
  createdAt: number;
}

export type GameSource = 'engine' | 'import' | 'free-play';
export type GameResult = '1-0' | '0-1' | '1/2-1/2' | '*';

export interface GameRecord {
  id?: number;
  pgn: string;
  startFen: string;
  moves: string[];
  result: GameResult;
  /** Result from the user's point of view. */
  outcome: 'win' | 'loss' | 'draw' | 'unfinished' | 'n/a';
  termination: string;
  userColor: 'w' | 'b' | null;
  opponent: string;
  difficulty?: string;
  timeControl: string;
  source: GameSource;
  startedAt: number;
  completedAt: number;
  analyzed: boolean;
  analysisDepth?: number;
  opening?: { eco: string; name: string };
  summary?: GameAnalysisSummary;
}

export interface GameAnalysisSummary {
  blunders: number;
  mistakes: number;
  inaccuracies: number;
  missedMates: number;
  missedTactics: number;
  /** Average win-probability loss per user move (0–100 scale). */
  avgWinLoss: number;
  /** Lichess-style accuracy estimate (0–100), an internal indicator only. */
  accuracy: number;
  openingErrors: number;
  endgameErrors: number;
}

export type MoveClass = 'best' | 'good' | 'inaccuracy' | 'mistake' | 'blunder' | 'forced' | 'book';
export type MistakeTag =
  | 'missed-mate'
  | 'allowed-mate'
  | 'missed-tactic'
  | 'missed-defense'
  | 'hung-material'
  | 'major-swing'
  | 'opening'
  | 'endgame';

export interface GameAnalysisRow {
  id?: number;
  gameId: number;
  ply: number;
  moveNumber: number;
  color: 'w' | 'b';
  fen: string;
  playedMove: string;
  playedUci: string;
  bestMove: string | null;
  bestUci: string | null;
  bestLine: string[];
  /** Scores from White's POV. */
  evalBefore: EvalValue;
  evalAfter: EvalValue;
  winBefore: number;
  winAfter: number;
  classification: MoveClass;
  tags: MistakeTag[];
  phase: 'opening' | 'middlegame' | 'endgame';
  explanation: string;
  bookmarked?: boolean;
  note?: string;
}

export type EvalValue = { type: 'cp' | 'mate'; value: number };

export type ReviewSource = 'game' | 'puzzle' | 'lesson' | 'opening' | 'endgame' | 'manual';
export type ReviewCategory =
  | 'repeated-blunder'
  | 'failed-puzzle'
  | 'missed-mate'
  | 'opening-mistake'
  | 'endgame-mistake'
  | 'blunder'
  | 'mistake'
  | 'lesson'
  | 'position';

export interface ReviewCard {
  id?: number;
  /** Unique key that prevents duplicate cards for the same position/source. */
  dedupeKey: string;
  sourceType: ReviewSource;
  sourceId: string;
  fen: string;
  /** Acceptable answers in SAN; the first is the main answer. */
  solution: string[];
  /** Optional continuation for multi-move cards (SAN, alternating). */
  line?: string[];
  category: ReviewCategory;
  originalMove?: string;
  explanation: string;
  whyOriginalFailed?: string;
  themes: string[];
  createdAt: number;
  lastReviewedAt?: number;
  reviewCount: number;
  correctCount: number;
  incorrectCount: number;
  lapses: number;
  /** 0 (easy) … 1 (hard), derived from performance. */
  difficulty: number;
  easeFactor: number;
  /** Interval in days (fractions allowed for same-day relearning). */
  interval: number;
  repetitions: number;
  nextReviewAt: number;
  status: 'new' | 'learning' | 'review' | 'suspended';
  priority: number;
  note?: string;
}

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy';

export interface ReviewLog {
  id?: number;
  cardId: number;
  reviewedAt: number;
  rating: ReviewRating;
  correct: boolean;
  intervalBefore: number;
  intervalAfter: number;
  playedMove?: string;
}

export type MissionType =
  | 'lesson'
  | 'puzzles'
  | 'puzzles-theme'
  | 'reviews'
  | 'game'
  | 'analyze-game'
  | 'endgame'
  | 'opening'
  | 'socratic'
  | 'external'
  | 'timed-puzzles';

export interface DailyMission {
  id: string; // `${date}:${slot}`
  date: string; // YYYY-MM-DD (local)
  slot: 'main' | 'support-1' | 'support-2' | 'review' | 'challenge';
  title: string;
  description: string;
  type: MissionType;
  theme?: string;
  target: number;
  progress: number;
  completedAt?: number;
  xpReward: number;
  link: string;
}

export interface AchievementRecord {
  id: string;
  unlockedAt: number;
}

export type ActivityType =
  | 'lesson'
  | 'puzzle'
  | 'review'
  | 'game'
  | 'analysis'
  | 'endgame'
  | 'opening'
  | 'diagnostic'
  | 'external'
  | 'reflection';

export interface TrainingSession {
  id?: number;
  date: string; // YYYY-MM-DD (local)
  startedAt: number;
  activityType: ActivityType;
  /** Active seconds (idle time excluded). */
  duration: number;
  score?: number;
  metadata?: Record<string, string | number | boolean>;
}

export interface XpEvent {
  id?: number;
  date: string;
  createdAt: number;
  source: string;
  refId: string;
  amount: number;
  reason: string;
}

export interface OpeningRepertoireEntry {
  id?: number;
  color: 'w' | 'b';
  group: 'white' | 'black-vs-e4' | 'black-vs-d4' | 'black-other';
  openingName: string;
  eco: string;
  pgn: string;
  moves: string[];
  notes: string;
  createdAt: number;
  updatedAt: number;
  trainedCount: number;
  lastTrainedAt?: number;
}

export interface SettingRow {
  key: string;
  value: unknown;
}

export interface SocraticAnswer {
  id?: number;
  treeId: string;
  questionId: string;
  answerId: string;
  correct: boolean;
  /** Thinking-error tag of a wrong answer, e.g. "ignored-threat". */
  errorTag?: string;
  context: string;
  createdAt: number;
}

export interface ExternalTaskRecord {
  id: string;
  status: 'todo' | 'done' | 'skipped';
  completedAt?: number;
  result?: string;
  note?: string;
}

export interface RatingSnapshot {
  id?: number;
  /** 'lichess-blitz' etc. are real platform ratings; 'provisional' is our estimate. */
  source: string;
  kind: 'platform' | 'provisional' | 'puzzle';
  date: number;
  rating: number;
  low?: number;
  high?: number;
  note?: string;
}

export interface EndgameProgress {
  exerciseId: string;
  attempts: number;
  successes: number;
  bestResult?: 'win' | 'draw' | 'loss';
  completedAt?: number;
  lastAttemptAt: number;
}

export interface DiagnosticResult {
  id?: number;
  completedAt: number;
  answers: { questionId: string; correct: boolean; section: string }[];
  sectionScores: Record<string, number>;
}

export interface SavedPosition {
  id?: number;
  fen: string;
  title: string;
  note: string;
  source: string;
  createdAt: number;
}

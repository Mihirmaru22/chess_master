export interface AchievementStats {
  lessonsCompleted: number;
  puzzlesSolved: number;
  puzzlesAttempted: number;
  reviewsDone: number;
  gamesCompleted: number;
  gamesWon: number;
  checkmatesDelivered: number;
  gamesAnalyzed: number;
  longestStreak: number;
  repertoireGroupsFilled: number;
  endgameFundamentalsDone: number;
  endgameFundamentalsTotal: number;
  diagnosticDone: boolean;
  phasesCompleted: number;
  totalXp: number;
  socraticAnswered: number;
  externalDone: number;
}

export interface AchievementDef {
  id: string;
  name: string;
  description: string;
  icon: 'book' | 'puzzle' | 'flame' | 'crown' | 'swords' | 'search' | 'repeat' | 'target' | 'trophy' | 'compass' | 'brain' | 'globe';
  test: (s: AchievementStats) => boolean;
  progress: (s: AchievementStats) => [number, number];
}

export const ACHIEVEMENTS: AchievementDef[] = [
  { id: 'diagnostic', name: 'Know Thyself', description: 'Complete the starting diagnostic.', icon: 'compass', test: (s) => s.diagnosticDone, progress: (s) => [s.diagnosticDone ? 1 : 0, 1] },
  { id: 'first-lesson', name: 'First Steps', description: 'Complete your first lesson.', icon: 'book', test: (s) => s.lessonsCompleted >= 1, progress: (s) => [Math.min(1, s.lessonsCompleted), 1] },
  { id: 'ten-lessons', name: 'Diligent Student', description: 'Complete 10 lessons.', icon: 'book', test: (s) => s.lessonsCompleted >= 10, progress: (s) => [Math.min(10, s.lessonsCompleted), 10] },
  { id: 'phase-complete', name: 'Phase Cleared', description: 'Complete every lesson in a curriculum phase.', icon: 'trophy', test: (s) => s.phasesCompleted >= 1, progress: (s) => [Math.min(1, s.phasesCompleted), 1] },
  { id: 'first-puzzle', name: 'Pattern Spotter', description: 'Solve your first puzzle.', icon: 'puzzle', test: (s) => s.puzzlesSolved >= 1, progress: (s) => [Math.min(1, s.puzzlesSolved), 1] },
  { id: 'hundred-puzzles', name: 'Century of Tactics', description: 'Solve 100 puzzles.', icon: 'puzzle', test: (s) => s.puzzlesSolved >= 100, progress: (s) => [Math.min(100, s.puzzlesSolved), 100] },
  { id: 'first-checkmate', name: 'Checkmate!', description: 'Checkmate the computer in a game.', icon: 'crown', test: (s) => s.checkmatesDelivered >= 1, progress: (s) => [Math.min(1, s.checkmatesDelivered), 1] },
  { id: 'first-game', name: 'Over the Board', description: 'Finish your first full game.', icon: 'swords', test: (s) => s.gamesCompleted >= 1, progress: (s) => [Math.min(1, s.gamesCompleted), 1] },
  { id: 'ten-games', name: 'Practical Player', description: 'Finish 10 games.', icon: 'swords', test: (s) => s.gamesCompleted >= 10, progress: (s) => [Math.min(10, s.gamesCompleted), 10] },
  { id: 'first-analysis', name: 'Honest Mirror', description: 'Analyse one of your games with the engine.', icon: 'search', test: (s) => s.gamesAnalyzed >= 1, progress: (s) => [Math.min(1, s.gamesAnalyzed), 1] },
  { id: 'streak-7', name: 'Seven-Day Streak', description: 'Train meaningfully seven days in a row.', icon: 'flame', test: (s) => s.longestStreak >= 7, progress: (s) => [Math.min(7, s.longestStreak), 7] },
  { id: 'streak-30', name: 'Habit Formed', description: 'Reach a 30-day training streak.', icon: 'flame', test: (s) => s.longestStreak >= 30, progress: (s) => [Math.min(30, s.longestStreak), 30] },
  { id: 'fifty-reviews', name: 'Memory Builder', description: 'Complete 50 spaced-repetition reviews.', icon: 'repeat', test: (s) => s.reviewsDone >= 50, progress: (s) => [Math.min(50, s.reviewsDone), 50] },
  { id: 'repertoire', name: 'Repertoire Architect', description: 'Save a White opening plus Black replies to 1.e4 and 1.d4.', icon: 'target', test: (s) => s.repertoireGroupsFilled >= 3, progress: (s) => [Math.min(3, s.repertoireGroupsFilled), 3] },
  {
    id: 'endgame-fundamentals',
    name: 'Endgame Fundamentals',
    description: 'Complete every fundamental endgame exercise (king & pawn, opposition, basic mates).',
    icon: 'trophy',
    test: (s) => s.endgameFundamentalsTotal > 0 && s.endgameFundamentalsDone >= s.endgameFundamentalsTotal,
    progress: (s) => [s.endgameFundamentalsDone, Math.max(1, s.endgameFundamentalsTotal)],
  },
  { id: 'thinker', name: 'Think First', description: 'Answer 50 thinking-process questions.', icon: 'brain', test: (s) => s.socraticAnswered >= 50, progress: (s) => [Math.min(50, s.socraticAnswered), 50] },
  { id: 'explorer', name: 'Beyond the Academy', description: 'Complete three external platform assignments.', icon: 'globe', test: (s) => s.externalDone >= 3, progress: (s) => [Math.min(3, s.externalDone), 3] },
];

/** Achievements whose condition is met but that are not yet unlocked. */
export function newlyUnlocked(stats: AchievementStats, unlocked: Set<string>): AchievementDef[] {
  return ACHIEVEMENTS.filter((a) => !unlocked.has(a.id) && a.test(stats));
}

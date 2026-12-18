/**
 * XP rules and motivational levels. Levels are named after chess pieces; they
 * are NOT titles or ratings.
 */
export type XpSource =
  | 'lesson'
  | 'lesson-repeat'
  | 'puzzle'
  | 'puzzle-repeat'
  | 'review'
  | 'mission'
  | 'game'
  | 'game-review'
  | 'assessment'
  | 'endgame'
  | 'opening'
  | 'socratic'
  | 'external';

export const XP_RULES: Record<XpSource, { base: number; dailyCap: number; description: string }> = {
  lesson: { base: 60, dailyCap: 400, description: 'Completing a lesson for the first time' },
  'lesson-repeat': { base: 10, dailyCap: 40, description: 'Repeating a completed lesson' },
  puzzle: { base: 8, dailyCap: 250, description: 'Solving a new puzzle (+ difficulty bonus)' },
  'puzzle-repeat': { base: 2, dailyCap: 20, description: 'Re-solving a puzzle you already solved' },
  review: { base: 6, dailyCap: 200, description: 'Completing a spaced-repetition review' },
  mission: { base: 0, dailyCap: 400, description: 'Daily mission reward' },
  game: { base: 30, dailyCap: 150, description: 'Finishing a full game against the computer' },
  'game-review': { base: 35, dailyCap: 105, description: 'Reviewing an analysed game' },
  assessment: { base: 100, dailyCap: 200, description: 'Completing a diagnostic or phase assessment' },
  endgame: { base: 25, dailyCap: 200, description: 'Completing an endgame exercise' },
  opening: { base: 10, dailyCap: 80, description: 'Opening training line' },
  socratic: { base: 3, dailyCap: 45, description: 'Answering a thinking-process question' },
  external: { base: 15, dailyCap: 60, description: 'Recording an external platform assignment' },
};

/** Puzzle XP scales gently with puzzle rating relative to the user's rating. */
export function puzzleXp(puzzleRating: number, userRating: number, firstSolve: boolean, usedHint: boolean): number {
  if (!firstSolve) return XP_RULES['puzzle-repeat'].base;
  const diff = puzzleRating - userRating;
  const bonus = Math.max(0, Math.min(12, Math.round(diff / 50)));
  const xp = XP_RULES.puzzle.base + bonus;
  return usedHint ? Math.ceil(xp / 2) : xp;
}

/** Apply the daily cap for a source: returns the XP that may still be awarded. */
export function cappedXp(source: XpSource, requested: number, alreadyToday: number): number {
  const cap = XP_RULES[source].dailyCap;
  return Math.max(0, Math.min(requested, cap - alreadyToday));
}

export interface Level {
  index: number;
  name: string;
  tier: 'Pawn' | 'Knight' | 'Bishop' | 'Rook' | 'Queen' | 'King' | 'Master';
  minXp: number;
  milestone: string;
}

const TIERS: { tier: Level['tier']; milestone: string }[] = [
  { tier: 'Pawn', milestone: 'Learning how every piece moves and how games end.' },
  { tier: 'Knight', milestone: 'Spotting hanging pieces and simple forks.' },
  { tier: 'Bishop', milestone: 'Playing principled openings and basic mates.' },
  { tier: 'Rook', milestone: 'Calculating forcing lines and converting endgames.' },
  { tier: 'Queen', milestone: 'Combining tactics with plans.' },
  { tier: 'King', milestone: 'Consistent, self-directed training.' },
];

/** 18 tiered levels (Pawn I … King III) followed by Master. */
export const LEVELS: Level[] = (() => {
  const out: Level[] = [];
  let i = 0;
  for (const t of TIERS) {
    for (const r of ['I', 'II', 'III']) {
      // Quadratic-ish curve: early levels come fast, later ones need sustained work.
      const minXp = Math.round(60 * i * i + 240 * i);
      out.push({ index: i, name: `${t.tier} ${r}`, tier: t.tier, minXp, milestone: t.milestone });
      i++;
    }
  }
  out.push({ index: i, name: 'Master', tier: 'Master', minXp: Math.round(60 * i * i + 240 * i), milestone: 'A long-term training habit.' });
  return out;
})();

export function levelForXp(xp: number): { level: Level; next: Level | null; progress: number; xpIntoLevel: number; xpForNext: number } {
  let level = LEVELS[0]!;
  for (const l of LEVELS) if (xp >= l.minXp) level = l;
  const next = LEVELS[level.index + 1] ?? null;
  const xpIntoLevel = xp - level.minXp;
  const xpForNext = next ? next.minXp - level.minXp : 0;
  return { level, next, progress: next ? xpIntoLevel / xpForNext : 1, xpIntoLevel, xpForNext };
}

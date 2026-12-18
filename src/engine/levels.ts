import type { EngineOptions, SearchLimits } from './engine';

export type DifficultyId = 'very-easy' | 'easy' | 'beginner' | 'intermediate' | 'advanced' | 'custom';

export interface Difficulty {
  id: DifficultyId;
  label: string;
  description: string;
  options: EngineOptions;
  limits: SearchLimits;
}

/**
 * Opponent presets built only from real Stockfish controls: "Skill Level"
 * (which makes the engine deliberately choose weaker moves among its candidate
 * list) plus depth and time limits. Moves are always legal engine moves — never
 * random. These presets are NOT calibrated Elo ratings; their relative order
 * is checked by engine-vs-engine matches (npm run engine:ladder,
 * scripts/difficulty-ladder.ladder.test.ts).
 */
export const DIFFICULTIES: Record<Exclude<DifficultyId, 'custom'>, Difficulty> = {
  'very-easy': {
    id: 'very-easy',
    label: 'Very easy',
    description: 'Searches one move deep at the lowest skill. It often misses threats and leaves pieces hanging.',
    options: { skillLevel: 0 },
    limits: { depth: 1, movetime: 100 },
  },
  easy: {
    id: 'easy',
    label: 'Easy',
    description: 'Very shallow search at a low skill level. Punishes some obvious blunders.',
    options: { skillLevel: 2 },
    limits: { depth: 2, movetime: 150 },
  },
  beginner: {
    id: 'beginner',
    label: 'Beginner',
    description: 'Sees simple tactics a few moves deep but still makes clear mistakes.',
    options: { skillLevel: 5 },
    limits: { depth: 4, movetime: 250 },
  },
  intermediate: {
    id: 'intermediate',
    label: 'Intermediate',
    description: 'A solid club-style opponent that rarely leaves material hanging.',
    options: { skillLevel: 10 },
    limits: { depth: 8, movetime: 500 },
  },
  advanced: {
    id: 'advanced',
    label: 'Advanced',
    description: 'Strong, tactically sharp play. Expect to be punished for mistakes.',
    options: { skillLevel: 16 },
    limits: { depth: 12, movetime: 1000 },
  },
};

export const DIFFICULTY_ORDER: Exclude<DifficultyId, 'custom'>[] = ['very-easy', 'easy', 'beginner', 'intermediate', 'advanced'];

export interface CustomDifficulty {
  skillLevel: number;
  depth: number;
  movetime: number;
}

export function customDifficulty(c: CustomDifficulty): Difficulty {
  return {
    id: 'custom',
    label: 'Custom',
    description: `Skill ${c.skillLevel}, depth ${c.depth}, up to ${c.movetime} ms per move.`,
    options: { skillLevel: c.skillLevel },
    limits: { depth: c.depth, movetime: c.movetime },
  };
}

export function getDifficulty(id: DifficultyId, custom?: CustomDifficulty): Difficulty {
  if (id === 'custom') return customDifficulty(custom ?? { skillLevel: 5, depth: 5, movetime: 300 });
  return DIFFICULTIES[id];
}

/** Analysis presets for different devices. Deeper = slower but more reliable. */
export const ANALYSIS_PROFILES = {
  light: { label: 'Light (phones, older devices)', depth: 10, gameDepth: 8, hashMb: 16 },
  balanced: { label: 'Balanced (default)', depth: 16, gameDepth: 11, hashMb: 32 },
  deep: { label: 'Deep (fast desktops)', depth: 22, gameDepth: 14, hashMb: 64 },
} as const;
export type AnalysisProfileId = keyof typeof ANALYSIS_PROFILES;

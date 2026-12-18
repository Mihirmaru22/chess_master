import { db } from '../db/schema';
import type { Puzzle } from '../content/types';
import type { PuzzleAttempt } from '../db/types';
import { loadPuzzles } from '../content/puzzles';
import { updatePuzzleRating } from '../learning/rating';
import { puzzleXp } from '../learning/xp';
import { solutionSan, startPuzzle } from '../learning/puzzle';
import { recordActivity } from './activity';
import { addReviewCard } from './reviews';
import { getProfile, saveProfile } from './profile';
import { seededRandom, shuffle } from '../lib/rng';

export interface PuzzleQuery {
  theme?: string | null;
  /** Target rating; puzzles are picked around it. */
  rating: number;
  /** Puzzle ids to avoid (recently seen). */
  exclude?: Set<string>;
  seed?: string;
}

/** Pick the next puzzle near the user's rating, widening the window if needed. */
export function selectPuzzle(all: Puzzle[], q: PuzzleQuery): Puzzle | null {
  const pool = q.theme ? all.filter((p) => p.themes.includes(q.theme!)) : all;
  if (pool.length === 0) return null;
  const rnd = seededRandom(q.seed ?? String(Date.now()));
  for (const window of [100, 200, 350, 600, 3000]) {
    const cands = pool.filter((p) => Math.abs(p.rating - q.rating) <= window && !q.exclude?.has(p.id));
    if (cands.length > 0) return shuffle(cands, rnd)[0]!;
  }
  // Everything seen: allow repeats, closest rating first.
  return [...pool].sort((a, b) => Math.abs(a.rating - q.rating) - Math.abs(b.rating - q.rating))[0] ?? null;
}

export async function recentPuzzleIds(limit = 300): Promise<Set<string>> {
  const rows = await db.puzzleAttempts.orderBy('createdAt').reverse().limit(limit).toArray();
  return new Set(rows.map((r) => r.puzzleId));
}

export async function getAllPuzzles(): Promise<Puzzle[]> {
  return loadPuzzles();
}

export interface AttemptInput {
  puzzle: Puzzle;
  correct: boolean;
  usedHint: boolean;
  attemptedMoves: string[];
  durationMs: number;
  mode: PuzzleAttempt['mode'];
  timedStreak?: number;
}

/**
 * Store a puzzle attempt: update the puzzle rating (not in lesson/review
 * mode), award XP (full only for the first solve), progress missions and add
 * failed puzzles to the spaced-repetition queue.
 */
export async function recordPuzzleAttempt(a: AttemptInput, now = Date.now()) {
  const profile = await getProfile();
  if (!profile) throw new Error('No profile');
  const rated = a.mode === 'learning' || a.mode === 'timed';
  const firstSolve = a.correct && (await db.puzzleAttempts.where('puzzleId').equals(a.puzzle.id).filter((x) => x.correct).count()) === 0;
  const before = profile.puzzleRating;
  const after = rated ? updatePuzzleRating({ rating: profile.puzzleRating, rd: profile.puzzleRatingDeviation }, a.puzzle.rating, a.correct, a.usedHint) : { rating: before, rd: profile.puzzleRatingDeviation };
  const attempt: PuzzleAttempt = {
    puzzleId: a.puzzle.id,
    attemptedMoves: a.attemptedMoves,
    correct: a.correct,
    usedHint: a.usedHint,
    duration: a.durationMs,
    mode: a.mode,
    ratingBefore: before,
    ratingAfter: after.rating,
    puzzleRating: a.puzzle.rating,
    themes: a.puzzle.themes,
    createdAt: now,
  };
  await db.transaction('rw', db.puzzleAttempts, db.profile, async () => {
    await db.puzzleAttempts.add(attempt);
    if (rated) await saveProfile({ ...profile, puzzleRating: after.rating, puzzleRatingDeviation: after.rd });
  });
  if (rated && (await db.puzzleAttempts.count()) % 10 === 0) {
    await db.ratingSnapshots.add({ source: 'puzzle', kind: 'puzzle', date: now, rating: after.rating });
  }
  if (!a.correct) {
    const start = startPuzzle(a.puzzle);
    const line = solutionSan(a.puzzle);
    await addReviewCard({
      sourceType: 'puzzle',
      sourceId: a.puzzle.id,
      fen: start.fen,
      solution: [line[0]!],
      line,
      category: 'failed-puzzle',
      ...(a.attemptedMoves[0] ? { originalMove: a.attemptedMoves[0] } : {}),
      explanation: a.puzzle.explanation,
      whyOriginalFailed: 'This move did not exploit the tactical opportunity in the position.',
      themes: a.puzzle.themes,
    }, now).catch(() => undefined);
  }
  const outcome = await recordActivity({
    ...(a.correct
      ? { xp: { source: firstSolve ? 'puzzle' : 'puzzle-repeat', refId: firstSolve ? a.puzzle.id : `${a.puzzle.id}:${now}`, amount: puzzleXp(a.puzzle.rating, before, firstSolve, a.usedHint), reason: 'Puzzle solved' } as const }
      : {}),
    ...(a.correct ? { mission: { type: 'puzzles', theme: a.puzzle.themes } as const } : {}),
  }, now);
  if (a.mode === 'timed' && a.timedStreak !== undefined) await recordActivity({ mission: { type: 'timed-puzzles', streak: a.timedStreak } }, now);
  return { ratingBefore: before, ratingAfter: after.rating, outcome };
}

export async function puzzleThemeStats(): Promise<Record<string, { attempts: number; correct: number }>> {
  const out: Record<string, { attempts: number; correct: number }> = {};
  await db.puzzleAttempts.each((a) => {
    for (const t of a.themes) {
      const s = (out[t] ??= { attempts: 0, correct: 0 });
      s.attempts++;
      if (a.correct) s.correct++;
    }
  });
  return out;
}

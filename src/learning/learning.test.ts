import { describe, expect, it } from 'vitest';
import { schedule, DEFAULT_SRS, sortDueCards, newCardDefaults, allowedRatings, previewIntervals, formatInterval } from './srs';
import { levelForXp, LEVELS, cappedXp, puzzleXp } from './xp';
import { computeStreak } from './streak';
import { generateMissions, applyMissionEvent, type MissionContext } from './missions';
import { buildDailyPlan, planProgress } from './plan';
import { ACHIEVEMENTS, newlyUnlocked, type AchievementStats } from './achievements';
import { glickoUpdate, estimateStrength, updatePuzzleRating } from './rating';
import { DAY_MS } from '../lib/dates';
import type { ReviewCard } from '../db/types';

const now = new Date(2026, 5, 15, 12).getTime();
const card = (over: Partial<ReviewCard> = {}): ReviewCard => ({
  id: 1,
  dedupeKey: 'k',
  sourceType: 'puzzle',
  sourceId: 'p1',
  fen: '',
  solution: ['e4'],
  category: 'failed-puzzle',
  explanation: '',
  themes: [],
  priority: 80,
  ...newCardDefaults(now),
  ...over,
});

describe('SM-2 spaced repetition', () => {
  it('Again → same session (10 min), counts a lapse, lowers ease', () => {
    const r = schedule(card(), 'again', now);
    expect(r.interval).toBeCloseTo(10 / 1440);
    expect(r.nextReviewAt - now).toBe(10 * 60 * 1000);
    expect(r.lapses).toBe(1);
    expect(r.easeFactor).toBeCloseTo(2.3);
    expect(r.status).toBe('learning');
  });
  it('Hard → about one day', () => {
    expect(schedule(card(), 'hard', now).interval).toBe(1);
  });
  it('Good grows the interval: 1 → 3 → ×ease', () => {
    let c = card();
    const r1 = schedule(c, 'good', now);
    expect(r1.interval).toBe(1);
    c = { ...c, ...r1 };
    const r2 = schedule(c, 'good', now);
    expect(r2.interval).toBe(3);
    c = { ...c, ...r2 };
    const r3 = schedule(c, 'good', now);
    expect(r3.interval).toBe(Math.round(3 * 2.5));
  });
  it('Easy grows more aggressively than Good', () => {
    const c = { ...card(), interval: 3, repetitions: 2 };
    expect(schedule(c, 'easy', now).interval).toBeGreaterThan(schedule(c, 'good', now).interval);
    expect(schedule(card(), 'easy', now).interval).toBe(4);
  });
  it('respects configurable intervals and the max cap', () => {
    const cfg = { ...DEFAULT_SRS, againMinutes: 1440, goodFirstDays: 2, maxIntervalDays: 10 };
    expect(schedule(card(), 'again', now, cfg).interval).toBe(1);
    expect(schedule(card(), 'good', now, cfg).interval).toBe(2);
    expect(schedule({ ...card(), interval: 9, repetitions: 5 }, 'easy', now, cfg).interval).toBe(10);
  });
  it('never lets ease fall below the minimum', () => {
    let c = card();
    for (let i = 0; i < 20; i++) c = { ...c, ...schedule(c, 'again', now) };
    expect(c.easeFactor).toBeGreaterThanOrEqual(1.3);
  });
  it('wrong answers can only be rated Again; hints cap at Hard', () => {
    expect(allowedRatings(false, false)).toEqual(['again']);
    expect(allowedRatings(true, true)).toEqual(['again', 'hard']);
    expect(allowedRatings(true, false)).toHaveLength(4);
  });
  it('prioritises repeated blunders, then failed puzzles, missed mates, opening and endgame mistakes', () => {
    const due = sortDueCards(
      [
        card({ id: 1, category: 'endgame-mistake', priority: 50 }),
        card({ id: 2, category: 'failed-puzzle', priority: 80 }),
        card({ id: 3, category: 'repeated-blunder', priority: 100 }),
        card({ id: 4, category: 'opening-mistake', priority: 60 }),
        card({ id: 5, category: 'missed-mate', priority: 70 }),
      ],
      now,
    );
    expect(due.map((c) => c.id)).toEqual([3, 2, 5, 4, 1]);
  });
  it('previews and formats intervals', () => {
    const p = previewIntervals(card(), now);
    expect(formatInterval(p.again)).toBe('10 min');
    expect(formatInterval(p.good)).toBe('1 d');
    expect(formatInterval(p.easy)).toBe('4 d');
  });
});

describe('XP and levels', () => {
  it('has increasing level thresholds ending at Master', () => {
    for (let i = 1; i < LEVELS.length; i++) expect(LEVELS[i]!.minXp).toBeGreaterThan(LEVELS[i - 1]!.minXp);
    expect(LEVELS[0]!.name).toBe('Pawn I');
    expect(LEVELS[LEVELS.length - 1]!.name).toBe('Master');
  });
  it('computes level and progress from XP', () => {
    expect(levelForXp(0).level.name).toBe('Pawn I');
    const l = levelForXp(LEVELS[3]!.minXp + 10);
    expect(l.level.name).toBe('Knight I');
    expect(l.xpIntoLevel).toBe(10);
    expect(l.progress).toBeGreaterThan(0);
  });
  it('caps XP per source per day to avoid farming trivial exercises', () => {
    expect(cappedXp('puzzle-repeat', 2, 0)).toBe(2);
    expect(cappedXp('puzzle-repeat', 2, 19)).toBe(1);
    expect(cappedXp('puzzle-repeat', 2, 20)).toBe(0);
  });
  it('gives less XP for repeats and hints, more for harder puzzles', () => {
    expect(puzzleXp(1000, 1000, false, false)).toBe(2);
    expect(puzzleXp(1300, 1000, true, false)).toBeGreaterThan(puzzleXp(1000, 1000, true, false));
    expect(puzzleXp(1000, 1000, true, true)).toBeLessThan(puzzleXp(1000, 1000, true, false));
  });
});

describe('streaks', () => {
  const m = (days: string[], minutes = 20) => Object.fromEntries(days.map((d) => [d, minutes]));
  it('counts consecutive active days', () => {
    const s = computeStreak(m(['2026-06-13', '2026-06-14', '2026-06-15']), '2026-06-15');
    expect(s.current).toBe(3);
    expect(s.activeToday).toBe(true);
    expect(s.totalActiveDays).toBe(3);
  });
  it('does not count days below the threshold', () => {
    const s = computeStreak({ '2026-06-15': 3 }, '2026-06-15');
    expect(s.current).toBe(0);
    expect(s.totalActiveDays).toBe(0);
  });
  it('keeps the streak alive when today is not done yet', () => {
    const s = computeStreak(m(['2026-06-13', '2026-06-14']), '2026-06-15');
    expect(s.current).toBe(2);
    expect(s.pendingToday).toBe(true);
  });
  it('forgives one missed day per week but not two', () => {
    const one = computeStreak(m(['2026-06-11', '2026-06-12', '2026-06-14', '2026-06-15']), '2026-06-15');
    expect(one.current).toBe(4);
    const two = computeStreak(m(['2026-06-10', '2026-06-11', '2026-06-14', '2026-06-15']), '2026-06-15');
    expect(two.current).toBe(2);
    expect(two.longest).toBe(2);
  });
  it('keeps the longest streak after a break', () => {
    const s = computeStreak(m(['2026-06-01', '2026-06-02', '2026-06-03', '2026-06-04', '2026-06-05', '2026-06-15']), '2026-06-15');
    expect(s.current).toBe(1);
    expect(s.longest).toBe(5);
    expect(s.totalActiveDays).toBe(6);
  });
  it('is configurable', () => {
    const s = computeStreak({ '2026-06-15': 5 }, '2026-06-15', { minMinutes: 5, graceDaysPerWeek: 0 });
    expect(s.current).toBe(1);
  });
});

describe('daily missions', () => {
  const ctx: MissionContext = {
    date: '2026-06-15',
    phase: 1,
    nextLesson: { id: 'p1-forks', title: 'Forks' },
    dueReviews: 4,
    gamesPlayed: 2,
    unanalyzedGames: 1,
    unlockedThemes: ['fork', 'hangingPiece', 'mateIn1'],
    endgamesUnlocked: false,
  };
  it('is deterministic for the same day and state', () => {
    expect(generateMissions(ctx)).toEqual(generateMissions(ctx));
  });
  it('has a main, two supporting, a review and a challenge mission', () => {
    const ms = generateMissions(ctx);
    expect(ms.map((x) => x.slot)).toEqual(['main', 'support-1', 'support-2', 'review', 'challenge']);
    expect(ms[0]!.type).toBe('lesson');
    expect(ms[3]!.type).toBe('reviews');
    expect(ms[3]!.target).toBe(4);
  });
  it('only assigns themes already taught', () => {
    for (let d = 1; d <= 20; d++) {
      const ms = generateMissions({ ...ctx, date: `2026-06-${String(d).padStart(2, '0')}` });
      expect(ctx.unlockedThemes).toContain(ms[1]!.theme);
    }
  });
  it('tracks progress and completion, ignoring unrelated events', () => {
    const [, puzzles] = generateMissions(ctx);
    let m = puzzles!;
    expect(applyMissionEvent(m, { type: 'reviews' }, now)).toBeNull();
    expect(applyMissionEvent(m, { type: 'puzzles', theme: ['pin'] }, now)).toBeNull();
    for (let i = 0; i < m.target; i++) m = applyMissionEvent(m, { type: 'puzzles', theme: [m.theme!] }, now) ?? m;
    expect(m.progress).toBe(m.target);
    expect(m.completedAt).toBe(now);
    expect(applyMissionEvent(m, { type: 'puzzles', theme: [m.theme!] }, now)).toBeNull();
  });
});

describe('daily plan', () => {
  it('matches the default 45-minute template for a beginner', () => {
    const p = buildDailyPlan({ phase: 0, totalMinutes: 45, dueReviews: 3, gamesPlayed: 0, unanalyzedGames: 0, nextLessonId: 'p0-board' });
    expect(Object.fromEntries(p.map((b) => [b.id, b.minutes]))).toEqual({ review: 8, lesson: 10, tactics: 12, practical: 10, reflection: 5 });
  });
  it('allocates ~10–15% to endgames from phase 2', () => {
    const p = buildDailyPlan({ phase: 2, totalMinutes: 45, dueReviews: 3, gamesPlayed: 0, unanalyzedGames: 0, nextLessonId: 'x' });
    const total = p.reduce((a, b) => a + b.minutes, 0);
    const eg = p.find((b) => b.id === 'endgame')!.minutes;
    expect(total).toBe(45);
    expect(eg / total).toBeGreaterThanOrEqual(0.1);
    expect(eg / total).toBeLessThanOrEqual(0.15);
  });
  it('grows game analysis time with game history', () => {
    const few = buildDailyPlan({ phase: 2, totalMinutes: 45, dueReviews: 3, gamesPlayed: 3, unanalyzedGames: 1, nextLessonId: 'x' });
    const many = buildDailyPlan({ phase: 2, totalMinutes: 45, dueReviews: 3, gamesPlayed: 40, unanalyzedGames: 1, nextLessonId: 'x' });
    const a = (p: typeof few) => p.find((b) => b.id === 'analysis')?.minutes ?? 0;
    expect(a(many)).toBeGreaterThan(a(few));
    expect(many.reduce((s, b) => s + b.minutes, 0)).toBe(45);
  });
  it('scales to a different daily budget and reports progress', () => {
    const p = buildDailyPlan({ phase: 0, totalMinutes: 30, dueReviews: 1, gamesPlayed: 0, unanalyzedGames: 0, nextLessonId: 'x' });
    expect(p.reduce((s, b) => s + b.minutes, 0)).toBeGreaterThanOrEqual(29);
    const prog = planProgress(p, { puzzle: 600 });
    expect(prog.tactics).toBeCloseTo(Math.min(p.find((b) => b.id === 'tactics')!.minutes, 10));
  });
});

describe('achievements', () => {
  const base: AchievementStats = {
    lessonsCompleted: 0, puzzlesSolved: 0, puzzlesAttempted: 0, reviewsDone: 0, gamesCompleted: 0, gamesWon: 0, checkmatesDelivered: 0,
    gamesAnalyzed: 0, longestStreak: 0, repertoireGroupsFilled: 0, endgameFundamentalsDone: 0, endgameFundamentalsTotal: 5,
    diagnosticDone: false, phasesCompleted: 0, totalXp: 0, socraticAnswered: 0, externalDone: 0,
  };
  it('unlocks when conditions are met and not twice', () => {
    expect(newlyUnlocked(base, new Set())).toEqual([]);
    const s = { ...base, lessonsCompleted: 1, puzzlesSolved: 100, longestStreak: 7 };
    const ids = newlyUnlocked(s, new Set()).map((a) => a.id);
    expect(ids).toEqual(expect.arrayContaining(['first-lesson', 'first-puzzle', 'hundred-puzzles', 'streak-7']));
    expect(newlyUnlocked(s, new Set(ids))).toEqual([]);
  });
  it('requires all endgame fundamentals', () => {
    expect(newlyUnlocked({ ...base, endgameFundamentalsDone: 4 }, new Set()).map((a) => a.id)).not.toContain('endgame-fundamentals');
    expect(newlyUnlocked({ ...base, endgameFundamentalsDone: 5 }, new Set()).map((a) => a.id)).toContain('endgame-fundamentals');
  });
  it('has unique ids', () => {
    expect(new Set(ACHIEVEMENTS.map((a) => a.id)).size).toBe(ACHIEVEMENTS.length);
  });
});

describe('ratings', () => {
  it('Glicko update moves toward the result', () => {
    const win = glickoUpdate(1000, 200, 1000, 80, 1);
    const loss = glickoUpdate(1000, 200, 1000, 80, 0);
    expect(win.rating).toBeGreaterThan(1000);
    expect(loss.rating).toBeLessThan(1000);
    expect(win.rd).toBeLessThan(200);
  });
  it('treats a hint as a failure for the puzzle rating', () => {
    expect(updatePuzzleRating({ rating: 1000, rd: 150 }, 1000, true, true).rating).toBeLessThan(1000);
  });
  it('returns no estimate without evidence and wide ranges with little evidence', () => {
    expect(estimateStrength({ diagnosticScore: null, games: [], puzzleRating: null, puzzleAttempts: 0, platformRatings: [] })).toBeNull();
    const e = estimateStrength({ diagnosticScore: 0.5, games: [], puzzleRating: null, puzzleAttempts: 0, platformRatings: [] })!;
    expect(e.confidence).toBe('very-low');
    expect(e.high - e.low).toBeGreaterThanOrEqual(500);
  });
  it('narrows with real platform ratings', () => {
    const e = estimateStrength({ diagnosticScore: 0.5, games: [], puzzleRating: null, puzzleAttempts: 0, platformRatings: [{ source: 'Lichess rapid', rating: 1200 }] })!;
    expect(e.confidence).toBe('high');
    expect(e.low).toBeLessThan(1200);
    expect(e.high).toBeGreaterThan(1100);
  });
  void DAY_MS;
});

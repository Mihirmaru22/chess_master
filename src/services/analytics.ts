import { db } from '../db/schema';
import type { RatingSnapshot } from '../db/types';
import { thinkingErrorStats } from './socratic';
import { retentionRate } from './reviews';
import { dateKey } from '../lib/dates';

/**
 * Analytics are computed only from stored records. Missing data stays missing:
 * no interpolation, smoothing or projected trend lines are added.
 */
export type RangeId = '1m' | '3m' | '6m' | '12m' | 'all';
export const RANGES: { id: RangeId; label: string; days: number | null }[] = [
  { id: '1m', label: '1 month', days: 30 },
  { id: '3m', label: '3 months', days: 91 },
  { id: '6m', label: '6 months', days: 182 },
  { id: '12m', label: '12 months', days: 365 },
  { id: 'all', label: 'All time', days: null },
];

/** Monday-based week key (YYYY-MM-DD of the Monday, local time). */
export function weekKey(ts: number): string {
  const d = new Date(ts);
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

export function monthKey(ts: number): string {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export interface AnalyticsData {
  since: number;
  weeklyMinutes: { week: string; minutes: number }[];
  minutesByActivity: { activity: string; minutes: number }[];
  puzzleWeekly: { week: string; attempts: number; accuracy: number }[];
  puzzleRating: { date: number; rating: number }[];
  platform: { source: string; points: { date: number; rating: number; note?: string }[] }[];
  provisional: RatingSnapshot[];
  gamesMonthly: { month: string; wins: number; draws: number; losses: number }[];
  mistakesMonthly: { month: string; games: number; perGame: number; accuracy: number }[];
  thinkingErrors: { tag: string; label: string; count: number }[];
  retention: { rate: number; n: number };
  totals: { minutes: number; puzzles: number; games: number; reviews: number; lessons: number };
}

export async function loadAnalytics(range: RangeId, now = Date.now()): Promise<AnalyticsData> {
  const days = RANGES.find((r) => r.id === range)?.days ?? null;
  const since = days === null ? 0 : now - days * 86_400_000;
  const [sessions, attempts, snapshots, games, reviews, lessons, thinkingErrors, retention] = await Promise.all([
    db.trainingSessions.where('date').aboveOrEqual(dateKey(since)).toArray(),
    db.puzzleAttempts.where('createdAt').aboveOrEqual(since).toArray(),
    db.ratingSnapshots.where('date').aboveOrEqual(since).toArray(),
    db.games.where('completedAt').aboveOrEqual(since).toArray(),
    db.reviewLogs.where('reviewedAt').aboveOrEqual(since).count(),
    db.lessonProgress.filter((l) => (l.completedAt ?? 0) >= since && l.status === 'completed').count(),
    thinkingErrorStats(),
    retentionRate(since),
  ]);

  const wm = new Map<string, number>();
  const byAct = new Map<string, number>();
  for (const s of sessions) {
    const k = weekKey(s.startedAt);
    wm.set(k, (wm.get(k) ?? 0) + s.duration / 60);
    byAct.set(s.activityType, (byAct.get(s.activityType) ?? 0) + s.duration / 60);
  }
  const weeklyMinutes = [...wm.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([week, m]) => ({ week, minutes: Math.round(m) }));

  const pw = new Map<string, { a: number; c: number }>();
  for (const a of attempts) {
    const k = weekKey(a.createdAt);
    const v = pw.get(k) ?? { a: 0, c: 0 };
    v.a++;
    if (a.correct) v.c++;
    pw.set(k, v);
  }
  const puzzleWeekly = [...pw.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([week, v]) => ({ week, attempts: v.a, accuracy: Math.round((v.c / v.a) * 100) }));
  const puzzleRating = attempts
    .filter((a) => a.mode === 'learning' || a.mode === 'timed')
    .sort((a, b) => a.createdAt - b.createdAt)
    .map((a) => ({ date: a.createdAt, rating: Math.round(a.ratingAfter) }));

  const platformMap = new Map<string, { date: number; rating: number; note?: string }[]>();
  for (const s of snapshots.filter((x) => x.kind === 'platform').sort((a, b) => a.date - b.date)) {
    const arr = platformMap.get(s.source) ?? [];
    arr.push({ date: s.date, rating: s.rating, ...(s.note ? { note: s.note } : {}) });
    platformMap.set(s.source, arr);
  }
  const platform = [...platformMap.entries()].map(([source, points]) => ({ source, points })).sort((a, b) => b.points.length - a.points.length);
  const provisional = snapshots.filter((x) => x.kind === 'provisional').sort((a, b) => a.date - b.date);

  const gm = new Map<string, { wins: number; draws: number; losses: number }>();
  const mm = new Map<string, { games: number; errors: number; acc: number }>();
  for (const g of games) {
    const k = monthKey(g.completedAt);
    if (g.outcome === 'win' || g.outcome === 'draw' || g.outcome === 'loss') {
      const v = gm.get(k) ?? { wins: 0, draws: 0, losses: 0 };
      if (g.outcome === 'win') v.wins++;
      else if (g.outcome === 'draw') v.draws++;
      else v.losses++;
      gm.set(k, v);
    }
    if (g.summary) {
      const v = mm.get(k) ?? { games: 0, errors: 0, acc: 0 };
      v.games++;
      v.errors += g.summary.blunders + g.summary.mistakes;
      v.acc += g.summary.accuracy;
      mm.set(k, v);
    }
  }
  const gamesMonthly = [...gm.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([month, v]) => ({ month, ...v }));
  const mistakesMonthly = [...mm.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, v]) => ({ month, games: v.games, perGame: Math.round((v.errors / v.games) * 10) / 10, accuracy: Math.round(v.acc / v.games) }));

  return {
    since,
    weeklyMinutes,
    minutesByActivity: [...byAct.entries()].map(([activity, m]) => ({ activity, minutes: Math.round(m) })).sort((a, b) => b.minutes - a.minutes),
    puzzleWeekly,
    puzzleRating,
    platform,
    provisional,
    gamesMonthly,
    mistakesMonthly,
    thinkingErrors,
    retention,
    totals: {
      minutes: Math.round(sessions.reduce((a, s) => a + s.duration, 0) / 60),
      puzzles: attempts.length,
      games: games.length,
      reviews,
      lessons,
    },
  };
}

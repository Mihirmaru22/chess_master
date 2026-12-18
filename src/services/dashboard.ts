import { db } from '../db/schema';
import { dateKey, addDaysKey } from '../lib/dates';
import { lessonProgressMap, secondsByActivity } from './stats';
import { currentPhase, nextLesson, phaseCompletion } from './curriculum';
import { buildDailyPlan, planProgress } from '../learning/plan';
import type { DailyMission, GameRecord, UserProfile } from '../db/types';
import type { Lesson } from '../content/types';
import type { PlanBlock } from '../learning/plan';

export interface DashboardData {
  profile: UserProfile | undefined;
  phase: number;
  next: Lesson | null;
  phases: { phase: number; done: number; total: number }[];
  plan: PlanBlock[];
  planDone: Record<string, number>;
  missions: DailyMission[];
  recentGames: GameRecord[];
  week: { date: string; minutes: number }[];
  puzzleTrend: { date: number; rating: number }[];
  dueReviews: number;
}

/** Read-only aggregation for the dashboard (safe inside a live query). */
export async function loadDashboard(now = Date.now()): Promise<DashboardData> {
  const today = dateKey(now);
  const [profile, progress, games, sessions, missions, due, puzzleSnaps] = await Promise.all([
    db.profile.get('me'),
    lessonProgressMap(),
    db.games.orderBy('completedAt').reverse().toArray(),
    db.trainingSessions.where('date').aboveOrEqual(addDaysKey(today, -6)).toArray(),
    db.dailyMissions.where('date').equals(today).toArray(),
    db.reviewCards.where('nextReviewAt').belowOrEqual(now).filter((c) => c.status !== 'suspended').count(),
    db.ratingSnapshots.where('kind').equals('puzzle').sortBy('date'),
  ]);
  const phase = currentPhase(progress);
  const next = nextLesson(progress);
  const finished = games.filter((g) => g.source !== 'free-play');
  const plan = buildDailyPlan({
    phase,
    totalMinutes: profile?.preferredTrainingMinutes ?? 45,
    dueReviews: due,
    gamesPlayed: finished.length,
    unanalyzedGames: finished.filter((g) => !g.analyzed).length,
    nextLessonId: next?.id ?? null,
  });
  const planDone = planProgress(plan, await secondsByActivity(today));
  const week: { date: string; minutes: number }[] = [];
  for (let i = 6; i >= 0; i--) {
    const d = addDaysKey(today, -i);
    week.push({ date: d, minutes: Math.round(sessions.filter((s) => s.date === d).reduce((a, s) => a + s.duration, 0) / 60) });
  }
  const slots = ['main', 'support-1', 'support-2', 'review', 'challenge'];
  return {
    profile,
    phase,
    next,
    phases: phaseCompletion(progress),
    plan,
    planDone,
    missions: missions.sort((a, b) => slots.indexOf(a.slot) - slots.indexOf(b.slot)),
    recentGames: games.slice(0, 4),
    week,
    puzzleTrend: puzzleSnaps.map((s) => ({ date: s.date, rating: s.rating })),
    dueReviews: due,
  };
}

import { db } from '../db/schema';
import type { ActivityType, LessonProgress } from '../db/types';
import { computeStreak, type StreakStats } from '../learning/streak';
import type { AchievementStats } from '../learning/achievements';
import { ENDGAMES, FUNDAMENTAL_CATEGORIES } from '../content/endgames';
import { phaseCompletion } from './curriculum';
import { dateKey } from '../lib/dates';
import { getSettings } from './settings';

export async function lessonProgressMap(): Promise<Map<string, LessonProgress>> {
  const rows = await db.lessonProgress.toArray();
  return new Map(rows.map((r) => [r.lessonId, r]));
}

export async function totalXp(): Promise<number> {
  let sum = 0;
  await db.xpEvents.each((e) => {
    sum += e.amount;
  });
  return sum;
}

export async function minutesByDay(): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  await db.trainingSessions.each((s) => {
    out[s.date] = (out[s.date] ?? 0) + s.duration / 60;
  });
  return out;
}

export async function streakStats(today: string = dateKey()): Promise<StreakStats> {
  const [mins, settings] = await Promise.all([minutesByDay(), getSettings()]);
  return computeStreak(mins, today, settings.streak);
}

export async function secondsByActivity(date: string): Promise<Partial<Record<ActivityType, number>>> {
  const rows = await db.trainingSessions.where('date').equals(date).toArray();
  const out: Partial<Record<ActivityType, number>> = {};
  for (const r of rows) out[r.activityType] = (out[r.activityType] ?? 0) + r.duration;
  return out;
}

export async function achievementStats(): Promise<AchievementStats> {
  const [progress, attempts, reviewsDone, games, xp, streak, repertoire, endgames, diag, socratic, external] = await Promise.all([
    lessonProgressMap(),
    db.puzzleAttempts.toArray(),
    db.reviewLogs.count(),
    db.games.toArray(),
    totalXp(),
    streakStats(),
    db.openingRepertoire.toArray(),
    db.endgameProgress.toArray(),
    db.diagnosticResults.count(),
    db.socraticAnswers.count(),
    db.externalTasks.where('status').equals('done').count(),
  ]);
  const solvedIds = new Set(attempts.filter((a) => a.correct).map((a) => a.puzzleId));
  const engineGames = games.filter((g) => g.source === 'engine' && g.outcome !== 'unfinished');
  const fundamentals = ENDGAMES.filter((e) => FUNDAMENTAL_CATEGORIES.includes(e.category));
  const doneEndgames = new Set(endgames.filter((e) => e.completedAt).map((e) => e.exerciseId));
  const groups = new Set(repertoire.map((r) => r.group));
  return {
    lessonsCompleted: [...progress.values()].filter((p) => p.status === 'completed').length,
    puzzlesSolved: solvedIds.size,
    puzzlesAttempted: attempts.length,
    reviewsDone,
    gamesCompleted: engineGames.length,
    gamesWon: engineGames.filter((g) => g.outcome === 'win').length,
    checkmatesDelivered: engineGames.filter((g) => g.outcome === 'win' && /^checkmate/i.test(g.termination)).length,
    gamesAnalyzed: games.filter((g) => g.analyzed).length,
    longestStreak: streak.longest,
    repertoireGroupsFilled: ['white', 'black-vs-e4', 'black-vs-d4'].filter((g) => groups.has(g as never)).length,
    endgameFundamentalsDone: fundamentals.filter((e) => doneEndgames.has(e.id)).length,
    endgameFundamentalsTotal: fundamentals.length,
    diagnosticDone: diag > 0,
    phasesCompleted: phaseCompletion(progress).filter((p) => p.total > 0 && p.done === p.total).length,
    totalXp: xp,
    socraticAnswered: socratic,
    externalDone: external,
  };
}

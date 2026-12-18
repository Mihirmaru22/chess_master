import { db } from '../db/schema';
import type { ActivityType, DailyMission } from '../db/types';
import { cappedXp, levelForXp, type XpSource } from '../learning/xp';
import { applyMissionEvent, generateMissions, type MissionEvent } from '../learning/missions';
import { ACHIEVEMENTS, newlyUnlocked } from '../learning/achievements';
import { dateKey } from '../lib/dates';
import { notify } from '../lib/events';
import { achievementStats, lessonProgressMap, totalXp } from './stats';
import { currentPhase, nextLesson, unlockedThemes } from './curriculum';

/**
 * Award XP for an action. `refId` de-duplicates: the same (source, refId) pair
 * is only rewarded once. Daily caps per source prevent farming.
 */
export async function awardXp(source: XpSource, refId: string, amount: number, reason: string, now = Date.now()): Promise<number> {
  if (amount <= 0) return 0;
  const date = dateKey(now);
  return db.transaction('rw', db.xpEvents, async () => {
    const dup = await db.xpEvents.where('[source+refId]').equals([source, refId]).first();
    if (dup) return 0;
    let today = 0;
    await db.xpEvents
      .where('date')
      .equals(date)
      .filter((e) => e.source === source)
      .each((e) => {
        today += e.amount;
      });
    const granted = cappedXp(source, amount, today);
    if (granted <= 0) return 0;
    await db.xpEvents.add({ date, createdAt: now, source, refId, amount: granted, reason });
    return granted;
  });
}

/** Make sure today's missions exist. Generated once per day and then persisted. */
export async function ensureTodayMissions(now = Date.now()): Promise<DailyMission[]> {
  const date = dateKey(now);
  const existing = await db.dailyMissions.where('date').equals(date).toArray();
  if (existing.length > 0) return existing.sort(slotOrder);
  const progress = await lessonProgressMap();
  const phase = currentPhase(progress);
  const next = nextLesson(progress);
  const [due, games] = await Promise.all([db.reviewCards.where('nextReviewAt').belowOrEqual(now).filter((c) => c.status !== 'suspended').count(), db.games.toArray()]);
  const finished = games.filter((g) => g.source !== 'free-play');
  const missions = generateMissions({
    date,
    phase,
    nextLesson: next ? { id: next.id, title: next.title } : null,
    dueReviews: due,
    gamesPlayed: finished.length,
    unanalyzedGames: finished.filter((g) => !g.analyzed).length,
    unlockedThemes: unlockedThemes(progress),
    endgamesUnlocked: phase >= 2,
  });
  // Another tab may have created them meanwhile: only add missing ids.
  await db.transaction('rw', db.dailyMissions, async () => {
    for (const m of missions) {
      if (!(await db.dailyMissions.get(m.id))) await db.dailyMissions.add(m);
    }
  });
  return (await db.dailyMissions.where('date').equals(date).toArray()).sort(slotOrder);
}

const SLOTS = ['main', 'support-1', 'support-2', 'review', 'challenge'];
function slotOrder(a: DailyMission, b: DailyMission) {
  return SLOTS.indexOf(a.slot) - SLOTS.indexOf(b.slot);
}

export interface ActivityInput {
  /** Time to log for this activity (active seconds). */
  seconds?: number;
  activityType?: ActivityType;
  xp?: { source: XpSource; refId: string; amount: number; reason: string };
  mission?: MissionEvent;
  score?: number;
  metadata?: Record<string, string | number | boolean>;
}

export interface ActivityOutcome {
  xpGained: number;
  missionsCompleted: DailyMission[];
  achievementsUnlocked: string[];
  levelUp: string | null;
}

/**
 * Single entry point for "the user did something meaningful": logs training
 * time, awards XP, advances daily missions and unlocks achievements.
 */
export async function recordActivity(input: ActivityInput, now = Date.now()): Promise<ActivityOutcome> {
  const date = dateKey(now);
  const xpBefore = await totalXp();
  let xpGained = 0;
  if (input.seconds && input.seconds > 0 && input.activityType) {
    await db.trainingSessions.add({
      date,
      startedAt: now - input.seconds * 1000,
      activityType: input.activityType,
      duration: Math.round(input.seconds),
      ...(input.score !== undefined ? { score: input.score } : {}),
      ...(input.metadata ? { metadata: input.metadata } : {}),
    });
  }
  if (input.xp) xpGained += await awardXp(input.xp.source, input.xp.refId, input.xp.amount, input.xp.reason, now);

  const missionsCompleted: DailyMission[] = [];
  if (input.mission) {
    const missions = await ensureTodayMissions(now);
    for (const m of missions) {
      const updated = applyMissionEvent(m, input.mission, now);
      if (!updated) continue;
      await db.dailyMissions.put(updated);
      if (updated.completedAt && !m.completedAt) {
        missionsCompleted.push(updated);
        xpGained += await awardXp('mission', updated.id, updated.xpReward, `Mission: ${updated.title}`, now);
      }
    }
  }

  const achievementsUnlocked = await checkAchievements(now);
  const xpAfter = xpBefore + xpGained;
  const before = levelForXp(xpBefore).level;
  const after = levelForXp(xpAfter).level;
  const levelUp = after.index > before.index ? after.name : null;

  if (xpGained > 0) notify({ kind: 'xp', title: `+${xpGained} XP`, ...(input.xp ? { body: input.xp.reason } : {}) });
  for (const m of missionsCompleted) notify({ kind: 'mission', title: 'Mission complete', body: m.title });
  for (const a of achievementsUnlocked) {
    const def = ACHIEVEMENTS.find((x) => x.id === a);
    notify({ kind: 'achievement', title: `Achievement: ${def?.name ?? a}`, ...(def ? { body: def.description } : {}) });
  }
  if (levelUp) notify({ kind: 'level', title: `Level up — ${levelUp}`, body: levelForXp(xpAfter).level.milestone });
  return { xpGained, missionsCompleted, achievementsUnlocked, levelUp };
}

export async function checkAchievements(now = Date.now()): Promise<string[]> {
  const [stats, unlocked] = await Promise.all([achievementStats(), db.achievements.toArray()]);
  const fresh = newlyUnlocked(stats, new Set(unlocked.map((u) => u.id)));
  if (fresh.length === 0) return [];
  await db.achievements.bulkPut(fresh.map((a) => ({ id: a.id, unlockedAt: now })));
  return fresh.map((a) => a.id);
}

/** Log active time without other side effects (used by the training timer). */
export async function logTime(activityType: ActivityType, seconds: number, now = Date.now()): Promise<void> {
  if (seconds < 1) return;
  await db.trainingSessions.add({ date: dateKey(now), startedAt: now - seconds * 1000, activityType, duration: Math.round(seconds) });
}

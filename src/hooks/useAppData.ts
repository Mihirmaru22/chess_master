import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '../db/schema';
import { levelForXp } from '../learning/xp';
import { streakStats } from '../services/stats';
import { useSettings } from '../app/settings-context';
import { computeStreak } from '../learning/streak';
import { dateKey } from '../lib/dates';

/** Live XP / level and streak, shared by the shell and the dashboard. */
export function useXp() {
  const xp = useLiveQuery(async () => (await db.xpEvents.toArray()).reduce((a, e) => a + e.amount, 0), [], 0);
  return { xp, ...levelForXp(xp) };
}

export function useStreak() {
  const settings = useSettings();
  return useLiveQuery(
    async () => {
      const rows = await db.trainingSessions.toArray();
      const byDay: Record<string, number> = {};
      for (const r of rows) byDay[r.date] = (byDay[r.date] ?? 0) + r.duration / 60;
      return computeStreak(byDay, dateKey(), settings.streak);
    },
    [settings.streak.minMinutes, settings.streak.graceDaysPerWeek],
  );
}

export function useDueCount() {
  return useLiveQuery(async () => db.reviewCards.where('nextReviewAt').belowOrEqual(Date.now()).filter((c) => c.status !== 'suspended').count(), [], 0);
}

export { streakStats };

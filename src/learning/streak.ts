import { addDaysKey, daysBetweenKeys } from '../lib/dates';

export interface StreakConfig {
  /** Minimum active training minutes for a day to count. */
  minMinutes: number;
  /**
   * Rest days allowed within any rolling 7-day window without breaking the
   * streak (a gentle "don't punish one missed day" rule). Rest days do not
   * add to the streak length.
   */
  graceDaysPerWeek: number;
}

export const DEFAULT_STREAK: StreakConfig = { minMinutes: 10, graceDaysPerWeek: 1 };

export interface StreakStats {
  current: number;
  longest: number;
  totalActiveDays: number;
  /** Active days in the last 7 days (incl. today) / 7. */
  weeklyConsistency: number;
  activeToday: boolean;
  /** Days that count as active (YYYY-MM-DD). */
  activeDays: string[];
  /** True if today is still open — the streak is kept alive but not yet extended. */
  pendingToday: boolean;
}

/**
 * Compute streak statistics from minutes trained per day.
 * Missing days are forgiven while the rolling grace budget allows it.
 */
export function computeStreak(minutesByDay: Record<string, number>, today: string, cfg: StreakConfig = DEFAULT_STREAK): StreakStats {
  const active = Object.entries(minutesByDay)
    .filter(([, m]) => m >= cfg.minMinutes)
    .map(([d]) => d)
    .sort();
  const activeSet = new Set(active);
  const activeToday = activeSet.has(today);

  // Walk backwards from today (or yesterday if today has no activity yet).
  const walk = (endKey: string): number => {
    let count = 0;
    let cursor = endKey;
    const misses: string[] = [];
    for (let guard = 0; guard < 3650; guard++) {
      if (activeSet.has(cursor)) {
        count++;
      } else {
        // Forgive this miss only if the 7-day window around it has budget left.
        const recentMisses = misses.filter((m) => daysBetweenKeys(cursor, m) < 7).length;
        if (recentMisses >= cfg.graceDaysPerWeek) break;
        misses.push(cursor);
      }
      cursor = addDaysKey(cursor, -1);
      if (active.length && cursor < active[0]!) break;
    }
    return count;
  };

  const current = activeToday ? walk(today) : walk(addDaysKey(today, -1));

  // Longest streak over the whole history (same grace rule).
  let longest = 0;
  for (const d of active) {
    const next = addDaysKey(d, 1);
    if (!activeSet.has(next)) longest = Math.max(longest, walk(d));
  }
  longest = Math.max(longest, current);

  let weekActive = 0;
  for (let i = 0; i < 7; i++) if (activeSet.has(addDaysKey(today, -i))) weekActive++;

  return {
    current,
    longest,
    totalActiveDays: active.length,
    weeklyConsistency: weekActive / 7,
    activeToday,
    activeDays: active,
    pendingToday: !activeToday && current > 0,
  };
}

export const DAY_MS = 86_400_000;

/** Local calendar date key, YYYY-MM-DD. */
export function dateKey(ts: number = Date.now()): string {
  const d = new Date(ts);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

/** Parse a YYYY-MM-DD key to local midnight timestamp. */
export function parseDateKey(key: string): number {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y ?? 1970, (m ?? 1) - 1, d ?? 1).getTime();
}

export function addDaysKey(key: string, days: number): string {
  const t = parseDateKey(key);
  const d = new Date(t);
  d.setDate(d.getDate() + days);
  return dateKey(d.getTime());
}

/** Whole calendar days from a to b (b - a). */
export function daysBetweenKeys(a: string, b: string): number {
  return Math.round((parseDateKey(b) - parseDateKey(a)) / DAY_MS);
}

export function startOfDay(ts: number = Date.now()): number {
  return parseDateKey(dateKey(ts));
}

export function formatDuration(seconds: number): string {
  const s = Math.max(0, Math.round(seconds));
  if (s < 60) return `${s}s`;
  const m = Math.round(s / 60);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
}

export function relativeDays(ts: number, now: number = Date.now()): string {
  const d = Math.round((startOfDay(ts) - startOfDay(now)) / DAY_MS);
  if (d === 0) return 'today';
  if (d === 1) return 'tomorrow';
  if (d === -1) return 'yesterday';
  return d > 0 ? `in ${d} days` : `${-d} days ago`;
}

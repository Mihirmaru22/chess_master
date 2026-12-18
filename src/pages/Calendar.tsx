import { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import { db } from '../db/schema';
import { minutesByDay } from '../services/stats';
import { useSettings } from '../app/settings-context';
import { useStreak } from '../hooks/useAppData';
import { Button } from '../components/ui/button';
import { Card, CardHeader } from '../components/ui/card';
import { PageHeader, Stat } from '../components/ui/misc';
import { dateKey } from '../lib/dates';
import { cn } from '../lib/utils';

const ACTIVITY_LABEL: Record<string, string> = { lesson: 'Lessons', puzzle: 'Puzzles', review: 'Reviews', game: 'Games', analysis: 'Analysis', endgame: 'Endgames', opening: 'Openings', diagnostic: 'Diagnostic', external: 'External', reflection: 'Reflection' };
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/** Sequential single-hue scale (gold), light → strong, for minutes trained. */
function intensity(min: number, target: number): string {
  if (min <= 0) return 'bg-surface-2';
  const r = min / Math.max(1, target);
  if (r < 0.34) return 'bg-gold/20';
  if (r < 0.67) return 'bg-gold/40';
  if (r < 1) return 'bg-gold/65';
  return 'bg-gold';
}

export default function Calendar() {
  const settings = useSettings();
  const streak = useStreak();
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const minutes = useLiveQuery(() => minutesByDay(), []);
  const [month, setMonth] = useState(() => {
    const d = new Date();
    return new Date(d.getFullYear(), d.getMonth(), 1);
  });
  const [selected, setSelected] = useState<string>(dateKey());
  const target = profile?.preferredTrainingMinutes ?? 45;

  const details = useLiveQuery(async () => {
    const [sessions, xp, missions] = await Promise.all([
      db.trainingSessions.where('date').equals(selected).toArray(),
      db.xpEvents.where('date').equals(selected).toArray(),
      db.dailyMissions.where('date').equals(selected).toArray(),
    ]);
    const byAct = new Map<string, number>();
    for (const s of sessions) byAct.set(s.activityType, (byAct.get(s.activityType) ?? 0) + s.duration);
    return { byAct: [...byAct.entries()].sort((a, b) => b[1] - a[1]), xp: xp.reduce((a, e) => a + e.amount, 0), missions };
  }, [selected]);

  const cells = useMemo(() => {
    const first = new Date(month);
    const offset = (first.getDay() + 6) % 7;
    const daysIn = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const out: ({ key: string; day: number } | null)[] = Array.from({ length: offset }, () => null);
    for (let d = 1; d <= daysIn; d++) out.push({ key: dateKey(new Date(month.getFullYear(), month.getMonth(), d).getTime()), day: d });
    while (out.length % 7) out.push(null);
    return out;
  }, [month]);

  const today = dateKey();
  const monthTotal = cells.reduce((a, c) => a + (c ? (minutes?.[c.key] ?? 0) : 0), 0);
  const activeInMonth = cells.filter((c) => c && (minutes?.[c.key] ?? 0) >= settings.streak.minMinutes).length;

  return (
    <div>
      <PageHeader eyebrow="Progress" title="Training calendar" subtitle={`A day counts toward your streak with at least ${settings.streak.minMinutes} active minutes. You have ${settings.streak.graceDaysPerWeek} grace day${settings.streak.graceDaysPerWeek === 1 ? '' : 's'} per week (change both in Settings).`} />
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        <Stat label="Current streak" value={<span className="inline-flex items-center gap-1.5"><Flame className="size-5 text-gold" />{streak?.current ?? 0} days</span>} />
        <Stat label="Longest streak" value={`${streak?.longest ?? 0} days`} />
        <Stat label="This month" value={`${Math.round(monthTotal)} min`} sub={`${activeInMonth} active days`} />
        <Stat label="Last 7 days" value={`${Math.round((streak?.weeklyConsistency ?? 0) * 7)} / 7`} sub="active days" />
      </div>
      <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between">
            <Button size="icon" variant="ghost" aria-label="Previous month" onClick={() => setMonth((m) => new Date(m.getFullYear(), m.getMonth() - 1, 1))}>
              <ChevronLeft />
            </Button>
            <h2 className="font-display text-xl">{month.toLocaleDateString(undefined, { month: 'long', year: 'numeric' })}</h2>
            <Button size="icon" variant="ghost" aria-label="Next month" onClick={() => setMonth((m) => new Date(m.getFullYear(), m.getMonth() + 1, 1))}>
              <ChevronRight />
            </Button>
          </div>
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs text-faint">
            {WEEKDAYS.map((d) => (
              <div key={d} className="pb-1">
                {d}
              </div>
            ))}
            {cells.map((c, i) => {
              if (!c) return <div key={`e${i}`} />;
              const m = minutes?.[c.key] ?? 0;
              const counts = m >= settings.streak.minMinutes;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => setSelected(c.key)}
                  aria-label={`${c.key}: ${Math.round(m)} minutes${counts ? ', counts toward streak' : ''}`}
                  aria-pressed={selected === c.key}
                  className={cn(
                    'relative flex aspect-square flex-col items-center justify-center rounded-lg text-sm transition-shadow',
                    intensity(m, target),
                    m >= target ? 'text-on-gold' : 'text-fg',
                    selected === c.key && 'ring-2 ring-fg',
                    c.key === today && 'outline outline-1 outline-offset-2 outline-gold',
                    c.key > today && 'opacity-40',
                  )}
                >
                  <span className="tabular-nums">{c.day}</span>
                  {m > 0 && <span className="text-[10px] tabular-nums opacity-80">{Math.round(m)}m</span>}
                </button>
              );
            })}
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-muted">
            <span>Less</span>
            {['bg-surface-2', 'bg-gold/20', 'bg-gold/40', 'bg-gold/65', 'bg-gold'].map((c) => (
              <span key={c} className={cn('size-3.5 rounded', c)} />
            ))}
            <span>
              More (daily target {target} min)
            </span>
          </div>
        </Card>
        <Card>
          <CardHeader title={new Date(`${selected}T12:00:00`).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })} subtitle={`${Math.round(minutes?.[selected] ?? 0)} active minutes · ${details?.xp ?? 0} XP`} />
          <div className="space-y-4 px-5 pb-5">
            {details && details.byAct.length === 0 && <p className="text-sm text-muted">No training recorded.</p>}
            {details && details.byAct.length > 0 && (
              <ul className="space-y-1.5">
                {details.byAct.map(([a, sec]) => (
                  <li key={a} className="flex justify-between text-sm">
                    <span className="text-fg/90">{ACTIVITY_LABEL[a] ?? a}</span>
                    <span className="tabular-nums text-muted">{Math.round(sec / 60)} min</span>
                  </li>
                ))}
              </ul>
            )}
            {details && details.missions.length > 0 && (
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-faint">Missions</p>
                <ul className="space-y-1">
                  {details.missions.map((m) => (
                    <li key={m.id} className="flex justify-between gap-2 text-sm">
                      <span className={m.completedAt ? 'text-fg/90' : 'text-muted'}>{m.title}</span>
                      <span className={cn('shrink-0 text-xs', m.completedAt ? 'text-ok' : 'text-faint')}>{m.completedAt ? 'done' : `${m.progress}/${m.target}`}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

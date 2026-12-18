import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { Bar, BarChart, CartesianGrid, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRight, BookOpen, CheckCircle2, Circle, Flame, GraduationCap, Repeat, Swords, Target, Trophy } from 'lucide-react';
import { loadDashboard } from '../services/dashboard';
import { ensureTodayMissions } from '../services/activity';
import { useStreak, useXp } from '../hooks/useAppData';
import { useSettings } from '../app/settings-context';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, Progress, Stat } from '../components/ui/misc';
import { LinkButton } from '../components/ui/button';
import { ChartFrame, AXIS, GRID, SERIES, ChartTooltip } from '../components/charts';
import { PHASES } from '../content/curriculum';
import { parseDateKey } from '../lib/dates';
import { cn } from '../lib/utils';

function greeting() {
  const h = new Date().getHours();
  return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening';
}

const OUTCOME: Record<string, { text: string; tone: 'ok' | 'bad' | 'neutral' }> = {
  win: { text: 'Won', tone: 'ok' },
  loss: { text: 'Lost', tone: 'bad' },
  draw: { text: 'Draw', tone: 'neutral' },
};

export default function Dashboard() {
  useEffect(() => {
    void ensureTodayMissions();
  }, []);
  const data = useLiveQuery(() => loadDashboard(), []);
  const { level, next, progress, xp } = useXp();
  const streak = useStreak();
  const settings = useSettings();

  if (!data) return <div className="text-sm text-muted">Loading…</div>;
  const totalPlan = data.plan.reduce((a, b) => a + b.minutes, 0);
  const donePlan = data.plan.reduce((a, b) => a + (data.planDone[b.id] ?? 0), 0);
  const phaseInfo = PHASES.find((p) => p.phase === data.phase);
  const phaseRow = data.phases.find((p) => p.phase === data.phase);
  const primary = data.dueReviews > 0 && donePlan < 1 ? { to: '/review', label: `Start with ${data.dueReviews} due review${data.dueReviews > 1 ? 's' : ''}`, icon: Repeat } : data.next ? { to: `/learn/${data.next.id}`, label: 'Continue learning', icon: GraduationCap } : { to: '/play', label: 'Play a training game', icon: Swords };
  const weekRows = data.week.map((d) => ({ ...d, day: new Date(parseDateKey(d.date)).toLocaleDateString(undefined, { weekday: 'short' }) }));

  return (
    <div className="space-y-6">
      {/* Hero: greeting, level, the one obvious next action */}
      <section className="relative overflow-hidden rounded-2xl border border-line bg-surface px-6 py-7 sm:px-8">
        <div className="pointer-events-none absolute -right-10 -top-10 size-56 rounded-full bg-gold-soft blur-3xl" />
        <div className="relative flex flex-wrap items-end justify-between gap-6">
          <div className="min-w-0">
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
              Phase {data.phase} · {phaseInfo?.title}
            </div>
            <h1 className="mt-1.5 font-display text-3xl font-medium tracking-tight sm:text-4xl">
              {greeting()}, {data.profile?.name ?? 'Student'}.
            </h1>
            <p className="mt-2 text-sm text-muted">
              {level.name} · {xp.toLocaleString()} XP
              {next ? ` · ${(next.minXp - xp).toLocaleString()} XP to ${next.name}` : ''}
            </p>
            <Progress value={progress * 100} className="mt-3 w-64 max-w-full" label="Level progress" />
          </div>
          <div className="flex flex-col items-start gap-2 sm:items-end">
            <LinkButton to={primary.to} variant="primary" size="lg" data-testid="primary-action">
              <primary.icon /> {primary.label} <ArrowRight />
            </LinkButton>
            {data.next && <span className="text-xs text-muted">Next lesson: {data.next.title}</span>}
          </div>
        </div>
      </section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Card className="p-5">
          <Stat label="Today" value={`${Math.round(donePlan)}/${totalPlan} min`} sub="of your training plan" />
          <Progress value={donePlan} max={totalPlan} className="mt-3" tone="ok" label="Today’s training" />
        </Card>
        <Card className="p-5">
          <Stat
            label="Streak"
            value={
              <span className="inline-flex items-center gap-2">
                <Flame className={cn('size-5', streak?.current ? 'text-gold' : 'text-faint')} />
                {streak?.current ?? 0} day{streak?.current === 1 ? '' : 's'}
              </span>
            }
            sub={streak?.activeToday ? 'Today counts ✓' : `${settings.streak.minMinutes}+ active minutes keeps it going`}
          />
        </Card>
        <Link to="/review" className="block">
          <Card className="h-full p-5 transition-colors hover:border-gold/50">
            <Stat label="Reviews due" value={data.dueReviews} sub={data.dueReviews ? 'Your own mistakes, back for practice' : 'All caught up'} />
          </Card>
        </Link>
        <Card className="p-5">
          <Stat label={`Phase ${data.phase} lessons`} value={`${phaseRow?.done ?? 0}/${phaseRow?.total ?? 0}`} sub={phaseInfo?.subtitle} />
          <Progress value={phaseRow?.done ?? 0} max={phaseRow?.total ?? 1} className="mt-3" label="Phase progress" />
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr]">
        <Card>
          <CardHeader title="Today’s plan" subtitle={`${totalPlan} minutes, built from your phase, due reviews and game history`} icon={<Target />} />
          <CardBody className="space-y-2.5">
            {data.plan.map((b) => {
              const done = data.planDone[b.id] ?? 0;
              const complete = done >= b.minutes - 0.01;
              return (
                <Link key={b.id} to={b.link} className="group flex items-center gap-3 rounded-lg border border-line bg-surface-2 px-4 py-3 transition-colors hover:border-gold/50">
                  {complete ? <CheckCircle2 className="size-4 shrink-0 text-ok" /> : <Circle className="size-4 shrink-0 text-faint" />}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium text-fg">{b.title}</span>
                      <span className="shrink-0 text-xs tabular-nums text-muted">
                        {Math.floor(done)}/{b.minutes} min
                      </span>
                    </div>
                    <p className="truncate text-xs text-muted">{b.description}</p>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-faint transition-colors group-hover:text-gold" />
                </Link>
              );
            })}
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Daily missions" subtitle="Fresh each day · XP on completion" icon={<Trophy />} />
          <CardBody className="space-y-2.5" data-testid="missions">
            {data.missions.length === 0 && <p className="text-sm text-muted">Preparing today’s missions…</p>}
            {data.missions.map((m) => (
              <Link key={m.id} to={m.link} className="block rounded-lg border border-line bg-surface-2 px-4 py-3 transition-colors hover:border-gold/50">
                <div className="flex items-center justify-between gap-2">
                  <span className={cn('text-sm font-medium', m.completedAt ? 'text-muted line-through' : 'text-fg')}>{m.title}</span>
                  <Badge tone={m.completedAt ? 'ok' : m.slot === 'challenge' ? 'info' : 'gold'}>{m.completedAt ? 'Done' : m.slot === 'challenge' ? `Optional · +${m.xpReward}` : `+${m.xpReward} XP`}</Badge>
                </div>
                <p className="mt-0.5 text-xs text-muted">{m.description}</p>
                {!m.completedAt && m.target > 1 && <Progress value={m.progress} max={m.target} className="mt-2" label={m.title} />}
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <ChartFrame
          title="Weekly activity"
          subtitle={`Active training minutes per day · dashed line: streak minimum (${settings.streak.minMinutes} min)`}
          rows={weekRows.some((r) => r.minutes > 0) ? weekRows : []}
          columns={[
            { key: 'day', label: 'Day' },
            { key: 'minutes', label: 'Minutes' },
          ]}
          empty="No training logged this week yet. Time counts while you actively use a training page."
          height={200}
        >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={weekRows} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="day" {...AXIS} />
              <YAxis {...AXIS} allowDecimals={false} />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip format={(v) => `${v} min`} />} />
              <ReferenceLine y={settings.streak.minMinutes} stroke="var(--cq-muted)" strokeDasharray="6 4" strokeWidth={1.5} />
              <Bar dataKey="minutes" name="Minutes" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>

        <Card>
          <CardHeader title="Skill development" subtitle="Curriculum progress by phase" icon={<BookOpen />} action={<Link to="/analytics" className="text-xs text-gold hover:underline">Analytics</Link>} />
          <CardBody className="space-y-3">
            {data.phases.map((p) => (
              <div key={p.phase}>
                <div className="flex justify-between text-xs">
                  <span className={cn(p.phase === data.phase ? 'text-fg' : 'text-muted')}>
                    Phase {p.phase} · {PHASES.find((x) => x.phase === p.phase)?.title}
                  </span>
                  <span className="tabular-nums text-muted">
                    {p.done}/{p.total}
                  </span>
                </div>
                <Progress value={p.done} max={p.total} className="mt-1.5" tone={p.done === p.total ? 'ok' : 'gold'} label={`Phase ${p.phase}`} />
              </div>
            ))}
            <div className="flex items-center justify-between border-t border-line pt-3 text-xs">
              <span className="text-muted">Puzzle rating</span>
              <span className="font-medium text-fg">
                {data.profile?.puzzleRating ?? '—'}
                {data.puzzleTrend.length < 2 && <span className="ml-1 text-faint">(provisional)</span>}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-muted">Estimated strength</span>
              <span className="font-medium text-fg">{data.profile?.estimatedRating ? `${data.profile.estimatedRating.low}–${data.profile.estimatedRating.high} (${data.profile.estimatedRating.confidence} confidence)` : 'Not enough evidence yet'}</span>
            </div>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Recent games" icon={<Swords />} action={<Link to="/games" className="text-xs text-gold hover:underline">All games</Link>} />
          <CardBody className="space-y-2">
            {data.recentGames.length === 0 && (
              <div className="py-4 text-sm text-muted">
                No games yet.{' '}
                <Link to="/play" className="text-gold hover:underline">
                  Play the computer
                </Link>{' '}
                to start building your game history.
              </div>
            )}
            {data.recentGames.map((g) => (
              <Link key={g.id} to={`/games/${g.id}`} className="flex items-center justify-between gap-2 rounded-lg px-3 py-2 hover:bg-surface-2">
                <div className="min-w-0">
                  <div className="truncate text-sm text-fg">vs {g.opponent}</div>
                  <div className="truncate text-xs text-muted">{g.opening?.name ?? `${g.moves.length} plies`}</div>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {g.summary && <span className="text-xs text-muted">{g.summary.blunders} blunder{g.summary.blunders === 1 ? '' : 's'}</span>}
                  <Badge tone={OUTCOME[g.outcome]?.tone ?? 'neutral'}>{OUTCOME[g.outcome]?.text ?? g.result}</Badge>
                </div>
              </Link>
            ))}
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

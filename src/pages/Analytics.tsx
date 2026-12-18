import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Info } from 'lucide-react';
import { RANGES, loadAnalytics, type RangeId } from '../services/analytics';
import { ChartFrame, AXIS, GRID, SERIES, ChartTooltip } from '../components/charts';
import { Card, CardHeader } from '../components/ui/card';
import { Badge, PageHeader, Select, Stat } from '../components/ui/misc';
import { formatDate, formatDuration } from '../lib/dates';

const shortDate = (ts: number) => new Date(ts).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
const shortWeek = (k: string) => {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y!, m! - 1, d!).toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
};
const shortMonth = (k: string) => {
  const [y, m] = k.split('-').map(Number);
  return new Date(y!, m! - 1, 1).toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
};
const ACTIVITY_LABEL: Record<string, string> = { lesson: 'Lessons', puzzle: 'Puzzles', review: 'Reviews', game: 'Games', analysis: 'Analysis', endgame: 'Endgames', opening: 'Openings', diagnostic: 'Diagnostic', external: 'External', reflection: 'Reflection' };

function legendFmt(v: string) {
  return <span className="text-xs text-muted">{v}</span>;
}

export default function Analytics() {
  const [range, setRange] = useState<RangeId>('6m');
  const data = useLiveQuery(() => loadAnalytics(range), [range]);
  const [platformIdx, setPlatformIdx] = useState(0);
  if (!data) return null;
  const plat = data.platform[platformIdx] ?? data.platform[0];
  const platRows = (plat?.points ?? []).map((p) => ({ date: shortDate(p.date), rating: p.rating, note: p.note ?? '' }));
  const pr = data.puzzleRating.map((p, i) => ({ n: i + 1, date: shortDate(p.date), rating: p.rating }));

  return (
    <div>
      <PageHeader
        eyebrow="Progress"
        title="Analytics"
        subtitle="Everything here is computed from your own stored activity. Gaps mean no data — nothing is estimated or smoothed."
        actions={
          <Select value={range} onChange={(e) => setRange(e.target.value as RangeId)} aria-label="Time range" className="w-40">
            {RANGES.map((r) => (
              <option key={r.id} value={r.id}>
                {r.label}
              </option>
            ))}
          </Select>
        }
      />
      <div className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-5">
        <Stat label="Training time" value={formatDuration(data.totals.minutes * 60)} />
        <Stat label="Lessons completed" value={data.totals.lessons} />
        <Stat label="Puzzle attempts" value={data.totals.puzzles} />
        <Stat label="Games" value={data.totals.games} />
        <Stat label="Reviews" value={data.totals.reviews} sub={data.retention.n ? `${Math.round(data.retention.rate * 100)}% recalled (mature cards)` : undefined} />
      </div>

      <h2 className="mb-3 font-display text-xl">Ratings</h2>
      <div className="mb-3 flex items-start gap-2 rounded-lg border border-line bg-surface-2 px-4 py-3 text-sm text-muted">
        <Info className="mt-0.5 size-4 shrink-0" />
        <p>
          Three different things, never mixed: <Badge tone="info">Platform</Badge> ratings come from Lichess/Chess.com (or you entered them). <Badge tone="gold">Provisional estimate</Badge> is this app’s wide range from your diagnostic and games — not an Elo. <Badge>Internal</Badge> puzzle rating only measures puzzle performance here.
        </p>
      </div>
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <ChartFrame
          title="Platform rating"
          subtitle={
            data.platform.length > 1 ? (
              <span className="inline-flex items-center gap-2">
                Source
                <select value={platformIdx} onChange={(e) => setPlatformIdx(+e.target.value)} className="rounded border border-line bg-surface-2 px-1 text-xs text-fg">
                  {data.platform.map((p, i) => (
                    <option key={p.source} value={i}>
                      {p.source}
                    </option>
                  ))}
                </select>
              </span>
            ) : (
              plat?.source ?? 'Fetched or entered on the External Hub'
            )
          }
          rows={platRows}
          columns={[
            { key: 'date', label: 'Date' },
            { key: 'rating', label: 'Rating' },
            { key: 'note', label: 'Note' },
          ]}
          empty="No platform ratings yet. Fetch them on the External Hub (Ratings tab) or enter them manually."
        >
          <ResponsiveContainer>
            <LineChart data={platRows} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="date" {...AXIS} />
              <YAxis {...AXIS} domain={['dataMin - 50', 'dataMax + 50']} allowDecimals={false} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="linear" dataKey="rating" name={plat?.source ?? 'Rating'} stroke={SERIES[1]} strokeWidth={2} dot={{ r: 4, fill: SERIES[1], stroke: 'var(--cq-surface)', strokeWidth: 2 }} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartFrame>
        <ChartFrame
          title="Puzzle rating (internal)"
          subtitle="After each rated puzzle attempt"
          rows={pr}
          columns={[
            { key: 'n', label: '#' },
            { key: 'date', label: 'Date' },
            { key: 'rating', label: 'Rating' },
          ]}
          empty="No rated puzzle attempts in this period."
        >
          <ResponsiveContainer>
            <LineChart data={pr} margin={{ top: 8, right: 12, bottom: 0, left: -8 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="n" {...AXIS} />
              <YAxis {...AXIS} domain={['dataMin - 50', 'dataMax + 50']} allowDecimals={false} />
              <Tooltip content={<ChartTooltip />} labelFormatter={(l) => pr[Number(l) - 1]?.date ?? ''} />
              <Line type="monotone" dataKey="rating" name="Puzzle rating" stroke={SERIES[0]} strokeWidth={2} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartFrame>
        <Card className="lg:col-span-2">
          <CardHeader title="Provisional strength estimates" subtitle="Each row is a dated estimate with its full uncertainty range. A range is shown instead of a single number on purpose." />
          {data.provisional.length === 0 ? (
            <p className="px-5 pb-5 text-sm text-muted">No estimates in this period.</p>
          ) : (
            <table className="w-full text-sm">
              <thead className="text-xs text-faint">
                <tr>
                  <th className="px-5 py-2 text-left font-medium">Date</th>
                  <th className="px-5 py-2 text-left font-medium">Range</th>
                  <th className="px-5 py-2 text-left font-medium">Basis</th>
                </tr>
              </thead>
              <tbody>
                {data.provisional.map((p) => (
                  <tr key={p.id} className="border-t border-line">
                    <td className="px-5 py-2 text-muted">{formatDate(p.date)}</td>
                    <td className="px-5 py-2 tabular-nums text-fg">
                      {p.low ?? p.rating}–{p.high ?? p.rating}
                    </td>
                    <td className="px-5 py-2 text-xs text-faint">{p.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </Card>
      </div>

      <h2 className="mb-3 font-display text-xl">Training</h2>
      <div className="mb-8 grid gap-6 lg:grid-cols-2">
        <ChartFrame title="Training minutes per week" subtitle="Active time only (visible tab, recent interaction)" rows={data.weeklyMinutes.map((w) => ({ week: shortWeek(w.week), minutes: w.minutes }))} columns={[{ key: 'week', label: 'Week of' }, { key: 'minutes', label: 'Minutes' }]} empty="No training time recorded in this period.">
          <ResponsiveContainer>
            <BarChart data={data.weeklyMinutes.map((w) => ({ week: shortWeek(w.week), minutes: w.minutes }))} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="week" {...AXIS} />
              <YAxis {...AXIS} allowDecimals={false} />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip format={(v) => `${v} min`} />} />
              <Bar dataKey="minutes" name="Minutes" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
        <ChartFrame title="Where the time went" subtitle="Minutes by activity in this period" rows={data.minutesByActivity.map((a) => ({ activity: ACTIVITY_LABEL[a.activity] ?? a.activity, minutes: a.minutes }))} columns={[{ key: 'activity', label: 'Activity' }, { key: 'minutes', label: 'Minutes' }]} empty="No training time recorded in this period.">
          <ResponsiveContainer>
            <BarChart layout="vertical" data={data.minutesByActivity.map((a) => ({ activity: ACTIVITY_LABEL[a.activity] ?? a.activity, minutes: a.minutes }))} margin={{ top: 4, right: 12, bottom: 0, left: 8 }}>
              <CartesianGrid {...GRID} horizontal={false} vertical />
              <XAxis type="number" {...AXIS} allowDecimals={false} />
              <YAxis type="category" dataKey="activity" {...AXIS} width={80} />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip format={(v) => `${v} min`} />} />
              <Bar dataKey="minutes" name="Minutes" fill={SERIES[0]} radius={[0, 4, 4, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
        <ChartFrame title="Puzzle accuracy per week" subtitle="Clean solves ÷ attempts" rows={data.puzzleWeekly.map((w) => ({ week: shortWeek(w.week), attempts: w.attempts, accuracy: w.accuracy }))} columns={[{ key: 'week', label: 'Week of' }, { key: 'attempts', label: 'Attempts' }, { key: 'accuracy', label: 'Accuracy', format: (v) => `${v}%` }]} empty="No puzzle attempts in this period.">
          <ResponsiveContainer>
            <BarChart data={data.puzzleWeekly.map((w) => ({ week: shortWeek(w.week), accuracy: w.accuracy }))} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="week" {...AXIS} />
              <YAxis {...AXIS} domain={[0, 100]} unit="%" />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip format={(v) => `${v}%`} />} />
              <Bar dataKey="accuracy" name="Accuracy" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
        <ChartFrame title="Thinking errors" subtitle="Wrong answers in thinking-process questions, by type (all time)" rows={data.thinkingErrors.map((t) => ({ error: t.label, count: t.count }))} columns={[{ key: 'error', label: 'Error' }, { key: 'count', label: 'Count' }]} empty="Answer “Think it through” questions in lessons to see your thinking patterns.">
          <ResponsiveContainer>
            <BarChart layout="vertical" data={data.thinkingErrors.slice(0, 6).map((t) => ({ error: t.label, count: t.count }))} margin={{ top: 4, right: 12, bottom: 0, left: 8 }}>
              <CartesianGrid {...GRID} horizontal={false} vertical />
              <XAxis type="number" {...AXIS} allowDecimals={false} />
              <YAxis type="category" dataKey="error" {...AXIS} width={170} />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip />} />
              <Bar dataKey="count" name="Times" fill={SERIES[2]} radius={[0, 4, 4, 0]} maxBarSize={18} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
      </div>

      <h2 className="mb-3 font-display text-xl">Games</h2>
      <div className="grid gap-6 lg:grid-cols-2">
        <ChartFrame title="Results per month" subtitle="Games with a known result from your point of view" rows={data.gamesMonthly.map((g) => ({ ...g, month: shortMonth(g.month) }))} columns={[{ key: 'month', label: 'Month' }, { key: 'wins', label: 'Wins' }, { key: 'draws', label: 'Draws' }, { key: 'losses', label: 'Losses' }]} empty="No finished games in this period.">
          <ResponsiveContainer>
            <BarChart data={data.gamesMonthly.map((g) => ({ ...g, month: shortMonth(g.month) }))} margin={{ top: 8, right: 8, bottom: 0, left: -18 }} barGap={2}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="month" {...AXIS} />
              <YAxis {...AXIS} allowDecimals={false} />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip />} />
              <Legend formatter={legendFmt} iconType="circle" iconSize={8} />
              <Bar dataKey="wins" name="Wins" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={16} />
              <Bar dataKey="draws" name="Draws" fill={SERIES[1]} radius={[4, 4, 0, 0]} maxBarSize={16} />
              <Bar dataKey="losses" name="Losses" fill={SERIES[2]} radius={[4, 4, 0, 0]} maxBarSize={16} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
        <ChartFrame title="Mistakes per analysed game" subtitle="Average mistakes + blunders in your moves, per month" rows={data.mistakesMonthly.map((m) => ({ ...m, month: shortMonth(m.month) }))} columns={[{ key: 'month', label: 'Month' }, { key: 'games', label: 'Analysed games' }, { key: 'perGame', label: 'Errors / game' }, { key: 'accuracy', label: 'Avg accuracy', format: (v) => `${v}%` }]} empty="Analyse games to track your mistakes over time.">
          <ResponsiveContainer>
            <BarChart data={data.mistakesMonthly.map((m) => ({ ...m, month: shortMonth(m.month) }))} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="month" {...AXIS} />
              <YAxis {...AXIS} />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip />} />
              <Bar dataKey="perGame" name="Errors per game" fill={SERIES[2]} radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
      </div>
    </div>
  );
}

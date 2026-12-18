import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { ArrowRight, Puzzle as PuzzleIcon, Timer, Trophy } from 'lucide-react';
import { db } from '../db/schema';
import type { Puzzle } from '../content/types';
import { PUZZLE_THEMES } from '../content/puzzles';
import { getAllPuzzles, recentPuzzleIds, recordPuzzleAttempt, selectPuzzle } from '../services/puzzles';
import { getProfile } from '../services/profile';
import { PuzzleBoard, type PuzzleOutcome } from '../components/exercise/PuzzleBoard';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardBody } from '../components/ui/card';
import { Badge, EmptyState, PageHeader, Select, Stat } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { ChartFrame, AXIS, GRID, SERIES, ChartTooltip } from '../components/charts';
import { useSettings } from '../app/settings-context';
import { notify } from '../lib/events';
import { formatDate } from '../lib/dates';

type Mode = 'learning' | 'timed';

function Trainer({ all }: { all: Puzzle[] }) {
  const TIMED_SECONDS = useSettings().timedPuzzleSeconds;
  const [mode, setMode] = useState<Mode>('learning');
  const [theme, setTheme] = useState<string>(() => new URLSearchParams(location.search).get('theme') ?? '');
  const [puzzle, setPuzzle] = useState<Puzzle | null>(null);
  const [done, setDone] = useState<{ solved: boolean; ratingBefore: number; ratingAfter: number } | null>(null);
  const [streak, setStreak] = useState(0);
  const [seq, setSeq] = useState(0);

  const next = useCallback(async () => {
    const profile = await getProfile();
    const exclude = await recentPuzzleIds();
    const p = selectPuzzle(all, { theme: theme || null, rating: profile?.puzzleRating ?? 900, exclude, seed: `${Date.now()}:${seq}` });
    setPuzzle(p);
    setDone(null);
    setSeq((s) => s + 1);
  }, [all, theme, seq]);

  useEffect(() => {
    void next();
    // Re-pick only when the filter or mode changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [theme, mode, all]);

  const onFinish = async (o: PuzzleOutcome) => {
    if (!puzzle) return;
    const solved = mode === 'timed' ? o.solved && o.mistakes === 0 && o.hintsUsed === 0 : o.solved && o.clean;
    const newStreak = mode === 'timed' ? (solved ? streak + 1 : 0) : streak;
    setStreak(newStreak);
    try {
      const r = await recordPuzzleAttempt({ puzzle, correct: solved, usedHint: o.hintsUsed > 0, attemptedMoves: o.attemptedMoves, durationMs: o.durationMs, mode, timedStreak: newStreak });
      setDone({ solved, ratingBefore: r.ratingBefore, ratingAfter: r.ratingAfter });
    } catch (e) {
      notify({ kind: 'error', title: 'Could not save the attempt', body: String(e) });
    }
  };

  const themeOptions = useMemo(() => PUZZLE_THEMES.filter((t) => all.some((p) => p.themes.includes(t.id))), [all]);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,560px)_1fr]">
      <div>
        {puzzle ? (
          <PuzzleBoard key={`${puzzle.id}:${seq}`} puzzle={puzzle} onFinish={onFinish} timeLimitSec={mode === 'timed' ? TIMED_SECONDS : undefined} allowRetry={mode === 'learning'} />
        ) : (
          <Card>
            <EmptyState icon={<PuzzleIcon />} title="No puzzle for this filter">Choose another theme.</EmptyState>
          </Card>
        )}
      </div>
      <div className="space-y-4">
        <Card>
          <CardBody className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1 text-xs text-muted">
                Mode
                <Select value={mode} onChange={(e) => { setMode(e.target.value as Mode); setStreak(0); }} data-testid="puzzle-mode">
                  <option value="learning">Learning — untimed, hints</option>
                  <option value="timed">Timed — {TIMED_SECONDS}s, one try</option>
                </Select>
              </label>
              <label className="flex flex-col gap-1 text-xs text-muted">
                Theme
                <Select value={theme} onChange={(e) => setTheme(e.target.value)} data-testid="puzzle-theme">
                  <option value="">Mixed</option>
                  {themeOptions.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.label}
                    </option>
                  ))}
                </Select>
              </label>
            </div>
            <p className="text-xs text-muted">
              {mode === 'learning'
                ? 'Take your time. A wrong move can be retried and hints are available, but only a clean solve (no mistakes, no hints) counts as solved for your puzzle rating.'
                : 'One try, no hints, a clock per puzzle. Build a streak of correct solutions.'}
            </p>
            {mode === 'timed' && (
              <div className="flex items-center gap-2 text-sm">
                <Timer className="size-4 text-gold" /> Streak <span className="font-semibold tabular-nums" data-testid="timed-streak">{streak}</span>
              </div>
            )}
          </CardBody>
        </Card>
        {done && (
          <Card className="animate-fade p-5" data-testid="puzzle-done">
            <p className={done.solved ? 'font-display text-xl text-ok' : 'font-display text-xl text-bad'}>{done.solved ? 'Solved' : 'Not solved — added to your review queue'}</p>
            <p className="mt-1 text-sm text-muted">
              Puzzle rating {Math.round(done.ratingBefore)} → <span className="text-fg tabular-nums">{Math.round(done.ratingAfter)}</span>
              <span className="text-faint"> (internal training indicator, not an Elo)</span>
            </p>
            <Button variant="primary" className="mt-4" onClick={() => void next()} data-testid="puzzle-next">
              Next puzzle <ArrowRight />
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}

function History() {
  const attempts = useLiveQuery(() => db.puzzleAttempts.orderBy('createdAt').toArray(), []);
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  if (!attempts) return null;
  const rated = attempts.filter((a) => a.mode === 'learning' || a.mode === 'timed');
  const weeks = new Map<string, { attempts: number; correct: number }>();
  for (const a of attempts) {
    const d = new Date(a.createdAt);
    d.setHours(0, 0, 0, 0);
    d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
    const k = d.toISOString().slice(0, 10);
    const w = weeks.get(k) ?? { attempts: 0, correct: 0 };
    w.attempts++;
    if (a.correct) w.correct++;
    weeks.set(k, w);
  }
  const weekRows = [...weeks.entries()].map(([week, w]) => ({ week: week.slice(5), attempts: w.attempts, accuracy: Math.round((w.correct / w.attempts) * 100) }));
  const ratingRows = rated.map((a, i) => ({ n: i + 1, rating: Math.round(a.ratingAfter), date: formatDate(a.createdAt) }));
  const solved = attempts.filter((a) => a.correct).length;
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-4">
        <Stat label="Attempts" value={attempts.length} />
        <Stat label="Solved" value={attempts.length ? `${Math.round((solved / attempts.length) * 100)}%` : '—'} sub={`${solved} of ${attempts.length}`} />
        <Stat label="Puzzle rating" value={profile ? Math.round(profile.puzzleRating) : '—'} sub={profile ? `± ${Math.round(profile.puzzleRatingDeviation * 2)} (internal)` : undefined} />
        <Stat label="Median time" value={attempts.length ? `${Math.round([...attempts].map((a) => a.duration).sort((a, b) => a - b)[Math.floor(attempts.length / 2)]! / 1000)}s` : '—'} />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <ChartFrame title="Weekly accuracy" subtitle="Share of puzzles solved cleanly, per week (Monday start)" rows={weekRows} columns={[{ key: 'week', label: 'Week of' }, { key: 'attempts', label: 'Attempts' }, { key: 'accuracy', label: 'Accuracy', format: (v) => `${v}%` }]} empty="Solve a few puzzles to see your accuracy by week.">
          <ResponsiveContainer>
            <BarChart data={weekRows} margin={{ top: 8, right: 8, bottom: 0, left: -18 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="week" {...AXIS} />
              <YAxis {...AXIS} domain={[0, 100]} unit="%" />
              <Tooltip cursor={{ fill: 'var(--cq-surface-3)', opacity: 0.5 }} content={<ChartTooltip format={(v) => `${v}%`} />} />
              <Bar dataKey="accuracy" name="Accuracy" fill={SERIES[0]} radius={[4, 4, 0, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </ChartFrame>
        <ChartFrame title="Puzzle rating" subtitle="Internal Glicko-style indicator after each rated attempt" rows={ratingRows} columns={[{ key: 'n', label: '#' }, { key: 'date', label: 'Date' }, { key: 'rating', label: 'Rating' }]} empty="Your puzzle rating history starts with your first rated puzzle.">
          <ResponsiveContainer>
            <LineChart data={ratingRows} margin={{ top: 8, right: 8, bottom: 0, left: -10 }}>
              <CartesianGrid {...GRID} />
              <XAxis dataKey="n" {...AXIS} />
              <YAxis {...AXIS} domain={['dataMin - 50', 'dataMax + 50']} />
              <Tooltip content={<ChartTooltip />} />
              <Line type="monotone" dataKey="rating" name="Rating" stroke={SERIES[1]} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartFrame>
      </div>
      <Card>
        <CardHeader title="Recent attempts" />
        {attempts.length === 0 ? (
          <EmptyState title="No attempts yet" />
        ) : (
          <div className="scrollbar-thin max-h-96 overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-surface text-xs text-faint">
                <tr>
                  <th className="px-5 py-2 font-medium">Date</th>
                  <th className="px-5 py-2 font-medium">Puzzle</th>
                  <th className="px-5 py-2 font-medium">Mode</th>
                  <th className="px-5 py-2 font-medium">Result</th>
                  <th className="px-5 py-2 font-medium">Time</th>
                </tr>
              </thead>
              <tbody>
                {[...attempts].reverse().slice(0, 100).map((a) => (
                  <tr key={a.id} className="border-t border-line">
                    <td className="px-5 py-2 text-muted">{formatDate(a.createdAt)}</td>
                    <td className="px-5 py-2">
                      <a className="text-fg underline-offset-2 hover:underline" href={`https://lichess.org/training/${a.puzzleId}`} target="_blank" rel="noopener noreferrer">
                        {a.puzzleId}
                      </a>{' '}
                      <span className="text-faint">({a.puzzleRating})</span>
                    </td>
                    <td className="px-5 py-2 text-muted">{a.mode}</td>
                    <td className="px-5 py-2">{a.correct ? <Badge tone="ok">solved</Badge> : <Badge tone="bad">missed</Badge>}</td>
                    <td className="px-5 py-2 tabular-nums text-muted">{Math.round(a.duration / 1000)}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}

function ThemeStats({ all }: { all: Puzzle[] }) {
  const attempts = useLiveQuery(() => db.puzzleAttempts.toArray(), []);
  if (!attempts) return null;
  const rows = PUZZLE_THEMES.map((t) => {
    const xs = attempts.filter((a) => a.themes.includes(t.id));
    const ok = xs.filter((a) => a.correct).length;
    return { ...t, available: all.filter((p) => p.themes.includes(t.id)).length, attempts: xs.length, accuracy: xs.length ? ok / xs.length : null };
  }).filter((r) => r.available > 0);
  return (
    <Card>
      <CardHeader title="Themes" subtitle="Accuracy per theme. Weak themes (under 60% with 5+ attempts) are suggested in daily missions." />
      <div className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((r) => (
          <a key={r.id} href={`/puzzles?theme=${r.id}`} className="flex items-center justify-between bg-surface px-5 py-3 hover:bg-surface-2">
            <div>
              <div className="text-sm text-fg">{r.label}</div>
              <div className="text-xs text-faint">{r.available} puzzles · {r.attempts} attempts</div>
            </div>
            <span className={r.accuracy === null ? 'text-sm text-faint' : r.accuracy < 0.6 && r.attempts >= 5 ? 'text-sm font-medium text-bad' : 'text-sm font-medium text-fg'}>{r.accuracy === null ? '—' : `${Math.round(r.accuracy * 100)}%`}</span>
          </a>
        ))}
      </div>
    </Card>
  );
}

export default function Puzzles() {
  useTrainingTimer('puzzle');
  const [all, setAll] = useState<Puzzle[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
    getAllPuzzles().then(setAll, (e) => setError(String(e)));
  }, []);
  return (
    <div>
      <PageHeader
        eyebrow="Tactics"
        title="Puzzle training"
        subtitle={
          <>
            Real puzzles from the Lichess puzzle database (CC0), filtered by theme and matched to your puzzle rating.
          </>
        }
      />
      {error && <Card className="p-5 text-sm text-bad">Could not load the puzzle set: {error}</Card>}
      {all && all.length === 0 && (
        <Card>
          <EmptyState icon={<Trophy />} title="The puzzle set is not bundled in this build">
            Run <code className="font-mono">npm run data:puzzles</code> to download the Lichess puzzle database (CC0) and generate the offline subset. See the README.
          </EmptyState>
        </Card>
      )}
      {all && all.length > 0 && (
        <Tabs defaultValue="train">
          <TabsList>
            <TabsTrigger value="train">Train</TabsTrigger>
            <TabsTrigger value="themes">Themes</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>
          <TabsContent value="train">
            <Trainer all={all} />
          </TabsContent>
          <TabsContent value="themes">
            <ThemeStats all={all} />
          </TabsContent>
          <TabsContent value="history">
            <History />
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}

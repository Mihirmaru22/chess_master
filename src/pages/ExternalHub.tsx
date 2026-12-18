import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CheckCircle2, Circle, Clock, RefreshCw, SkipForward, Undo2 } from 'lucide-react';
import { db } from '../db/schema';
import type { ExternalTaskRecord } from '../db/types';
import { EXTERNAL_TASKS, PLATFORMS, type ExternalTask, type Platform } from '../content/external';
import { currentPhase } from '../services/curriculum';
import { lessonProgressMap } from '../services/stats';
import { ExternalError, fetchChessComRatings, fetchLichessRatings, saveRatingSnapshots, validUsername, type PlatformRating } from '../services/external';
import { logTime, recordActivity } from '../services/activity';
import { getProfile, saveProfile } from '../services/profile';
import { refreshEstimate } from '../services/estimate';
import { useOnline } from '../hooks/useOnline';
import { Button } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, ExternalLink, Input, PageHeader, Select } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { notify } from '../lib/events';
import { formatDate } from '../lib/dates';
import { cn } from '../lib/utils';

const DIFF_TONE = { easy: 'ok', medium: 'gold', hard: 'bad' } as const;

function TaskCard({ task, rec }: { task: ExternalTask; rec: ExternalTaskRecord | undefined }) {
  const [result, setResult] = useState(rec?.result ?? '');
  const [minutes, setMinutes] = useState(String(task.estimatedMinutes));
  const status = rec?.status ?? 'todo';
  const p = PLATFORMS[task.platform];

  const markDone = async () => {
    const now = Date.now();
    await db.externalTasks.put({ id: task.id, status: 'done', completedAt: now, ...(result.trim() ? { result: result.trim().slice(0, 500) } : {}) });
    const mins = Math.max(0, Math.min(240, Math.round(Number(minutes) || 0)));
    if (mins > 0) await logTime('external', mins * 60, now);
    await recordActivity({ xp: { source: 'external', refId: task.id, amount: 15, reason: `External: ${task.title}` }, mission: { type: 'external' } }, now);
  };

  return (
    <li className={cn('px-5 py-4', status !== 'todo' && 'bg-surface-2/40')} data-testid={`ext-${task.id}`}>
      <div className="flex items-start gap-3">
        <div className="mt-0.5">{status === 'done' ? <CheckCircle2 className="size-5 text-ok" /> : status === 'skipped' ? <SkipForward className="size-5 text-faint" /> : <Circle className="size-5 text-faint" />}</div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-medium text-fg">{task.title}</span>
            <Badge>{p.name}</Badge>
            <Badge tone={DIFF_TONE[task.difficulty]}>{task.difficulty}</Badge>
            <span className="flex items-center gap-1 text-xs text-faint">
              <Clock className="size-3" /> ~{task.estimatedMinutes} min
            </span>
          </div>
          <p className="mt-1 text-sm text-fg/90">{task.description}</p>
          <p className="mt-1 text-xs text-muted">Why: {task.reason}</p>
          <div className="mt-2 text-sm">
            <ExternalLink href={task.url}>Open on {p.name}</ExternalLink>
          </div>
          {status === 'todo' ? (
            <div className="mt-3 flex flex-wrap items-end gap-2">
              <label className="flex flex-col gap-1 text-xs text-muted">
                {task.resultPrompt ?? 'Result (optional)'}
                <Input value={result} onChange={(e) => setResult(e.target.value)} className="w-56" maxLength={500} />
              </label>
              <label className="flex flex-col gap-1 text-xs text-muted">
                Minutes spent
                <Input type="number" min={0} max={240} value={minutes} onChange={(e) => setMinutes(e.target.value)} className="w-24" />
              </label>
              <Button size="sm" variant="primary" onClick={markDone} data-testid={`ext-done-${task.id}`}>
                Mark done
              </Button>
              <Button size="sm" variant="ghost" onClick={() => db.externalTasks.put({ id: task.id, status: 'skipped' })}>
                Skip
              </Button>
            </div>
          ) : (
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted">
              {status === 'done' && rec?.completedAt && <span>Completed {formatDate(rec.completedAt)}</span>}
              {rec?.result && <span>Result: {rec.result}</span>}
              <Button size="sm" variant="ghost" onClick={() => db.externalTasks.put({ id: task.id, status: 'todo' })}>
                <Undo2 /> Reopen
              </Button>
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

function Ratings() {
  const online = useOnline();
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const snapshots = useLiveQuery(() => db.ratingSnapshots.where('kind').equals('platform').reverse().sortBy('date'), []);
  const [lichess, setLichess] = useState<string | null>(null);
  const [chesscom, setChesscom] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [latest, setLatest] = useState<PlatformRating[] | null>(null);
  const [manual, setManual] = useState({ platform: 'lichess', kind: 'rapid', rating: '' });

  const li = lichess ?? profile?.preferences.lichessUsername ?? '';
  const cc = chesscom ?? profile?.preferences.chessComUsername ?? '';

  const fetchAll = async () => {
    setBusy(true);
    setError(null);
    const out: PlatformRating[] = [];
    const errs: string[] = [];
    try {
      if (li) {
        if (!validUsername(li)) errs.push('Invalid Lichess username.');
        else out.push(...(await fetchLichessRatings(li).catch((e) => (errs.push(`Lichess: ${e instanceof ExternalError ? e.message : 'failed'}`), []))));
      }
      if (cc) {
        if (!validUsername(cc)) errs.push('Invalid Chess.com username.');
        else out.push(...(await fetchChessComRatings(cc).catch((e) => (errs.push(`Chess.com: ${e instanceof ExternalError ? e.message : 'failed'}`), []))));
      }
      await saveRatingSnapshots(out);
      const p = await getProfile();
      if (p) await saveProfile({ ...p, preferences: { ...p.preferences, ...(li ? { lichessUsername: li, hasLichess: true } : {}), ...(cc ? { chessComUsername: cc, hasChessCom: true } : {}) } });
      setLatest(out);
      await refreshEstimate().catch(() => undefined);
      if (errs.length) setError(errs.join(' '));
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader title="Public platform ratings" subtitle="Read from official public APIs using only the username. No password is asked for or stored." />
        <CardBody className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-xs text-muted">
              Lichess username
              <Input value={li} onChange={(e) => setLichess(e.target.value)} />
            </label>
            <label className="flex flex-col gap-1 text-xs text-muted">
              Chess.com username
              <Input value={cc} onChange={(e) => setChesscom(e.target.value)} />
            </label>
          </div>
          <Button variant="primary" onClick={fetchAll} disabled={busy || !online || (!li && !cc)}>
            <RefreshCw /> {busy ? 'Fetching…' : 'Fetch ratings'}
          </Button>
          {!online && <p className="text-sm text-bad">You are offline.</p>}
          {error && <p className="text-sm text-bad">{error}</p>}
          {latest && (
            <ul className="divide-y divide-line rounded-lg border border-line">
              {latest.length === 0 && <li className="px-3 py-2 text-sm text-muted">No rated games found.</li>}
              {latest.map((r) => (
                <li key={r.source} className="flex items-center justify-between px-3 py-2 text-sm">
                  <span className="text-muted">{r.label}</span>
                  <span className="tabular-nums text-fg">
                    {r.rating}
                    {r.provisional ? <span className="text-faint"> ?</span> : ''}
                    {r.games !== undefined && <span className="ml-2 text-xs text-faint">{r.games} games</span>}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </CardBody>
      </Card>
      <Card>
        <CardHeader title="Record a rating manually" subtitle="For ratings you see on a platform yourself. Stored as a platform rating with today's date." />
        <CardBody className="space-y-3">
          <div className="grid grid-cols-3 gap-2">
            <Select value={manual.platform} onChange={(e) => setManual({ ...manual, platform: e.target.value })} aria-label="Platform">
              <option value="lichess">Lichess</option>
              <option value="chesscom">Chess.com</option>
              <option value="fide">FIDE</option>
              <option value="national">National federation</option>
            </Select>
            <Select value={manual.kind} onChange={(e) => setManual({ ...manual, kind: e.target.value })} aria-label="Time control">
              {['rapid', 'blitz', 'classical', 'bullet', 'daily', 'standard'].map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </Select>
            <Input type="number" min={100} max={3500} value={manual.rating} onChange={(e) => setManual({ ...manual, rating: e.target.value })} placeholder="Rating" aria-label="Rating" />
          </div>
          <Button
            onClick={async () => {
              const r = Math.round(Number(manual.rating));
              if (!Number.isFinite(r) || r < 100 || r > 3500) return notify({ kind: 'error', title: 'Enter a rating between 100 and 3500' });
              await db.ratingSnapshots.add({ source: `${manual.platform}-${manual.kind}`, kind: 'platform', date: Date.now(), rating: r, note: 'entered manually' });
              setManual({ ...manual, rating: '' });
              await refreshEstimate().catch(() => undefined);
              notify({ kind: 'success', title: 'Rating recorded' });
            }}
          >
            Save rating
          </Button>
          <div className="scrollbar-thin max-h-56 overflow-auto">
            <table className="w-full text-sm">
              <tbody>
                {snapshots?.slice(0, 40).map((s) => (
                  <tr key={s.id} className="border-t border-line">
                    <td className="py-1.5 text-muted">{formatDate(s.date)}</td>
                    <td className="py-1.5 text-muted">{s.source}</td>
                    <td className="py-1.5 text-right tabular-nums text-fg">{s.rating}</td>
                    <td className="py-1.5 pl-3 text-xs text-faint">{s.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}

export default function ExternalHub() {
  const lp = useLiveQuery(() => lessonProgressMap(), []);
  const records = useLiveQuery(() => db.externalTasks.toArray(), []);
  const phase = lp ? currentPhase(lp) : 0;
  const [filter, setFilter] = useState<'now' | 'all'>('now');
  const byId = new Map((records ?? []).map((r) => [r.id, r]));
  const tasks = EXTERNAL_TASKS.filter((t) => filter === 'all' || t.minPhase <= phase);
  const done = tasks.filter((t) => byId.get(t.id)?.status === 'done').length;
  return (
    <div>
      <PageHeader
        eyebrow="External training"
        title="External Training Hub"
        subtitle="Curated assignments on Lichess, Chess.com, ChessTempo and DecodeChess. Links open the official sites; you record completion here. Nothing is read from your accounts without you asking."
      />
      <Tabs defaultValue="tasks">
        <TabsList>
          <TabsTrigger value="tasks">Assignments</TabsTrigger>
          <TabsTrigger value="ratings">Ratings</TabsTrigger>
          <TabsTrigger value="platforms">What is automated?</TabsTrigger>
        </TabsList>
        <TabsContent value="tasks">
          <div className="mb-3 flex items-center gap-3">
            <Select value={filter} onChange={(e) => setFilter(e.target.value as 'now' | 'all')} className="max-w-60" aria-label="Show">
              <option value="now">For my current phase</option>
              <option value="all">All assignments</option>
            </Select>
            <span className="text-sm text-muted">
              {done} of {tasks.length} done
            </span>
          </div>
          <Card>
            <ul className="divide-y divide-line">
              {tasks.map((t) => (
                <TaskCard key={t.id} task={t} rec={byId.get(t.id)} />
              ))}
            </ul>
          </Card>
        </TabsContent>
        <TabsContent value="ratings">
          <Ratings />
        </TabsContent>
        <TabsContent value="platforms">
          <div className="grid gap-4 md:grid-cols-2">
            {(Object.keys(PLATFORMS) as Platform[]).map((k) => {
              const p = PLATFORMS[k];
              return (
                <Card key={k}>
                  <CardHeader title={p.name} subtitle={p.roles.join(' · ')} action={<ExternalLink href={p.home}>Website</ExternalLink>} />
                  <CardBody className="space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-ok">Automated</p>
                      {p.automated.length ? (
                        <ul className="mt-1 list-disc space-y-1 pl-5 text-fg/90">
                          {p.automated.map((a) => (
                            <li key={a}>{a}</li>
                          ))}
                        </ul>
                      ) : (
                        <p className="mt-1 text-muted">Nothing — no supported public API.</p>
                      )}
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-muted">Manual tracking</p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-fg/90">
                        {p.manual.map((a) => (
                          <li key={a}>{a}</li>
                        ))}
                      </ul>
                    </div>
                  </CardBody>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

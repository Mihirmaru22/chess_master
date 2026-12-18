import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Download, Eye, EyeOff, HardDrive, RotateCcw, Upload } from 'lucide-react';
import { db } from '../db/schema';
import { useSettings } from '../app/settings-context';
import { setSetting, type AppSettings } from '../services/settings';
import { downloadText, exportAll, resetAllData, restoreBackup, validateBackup, MAX_BACKUP_BYTES, type BackupFile } from '../services/backup';
import { ANALYSIS_PROFILES, type AnalysisProfileId } from '../engine/levels';
import { DEFAULT_SRS, type SrsConfig } from '../learning/srs';
import { DEFAULT_THRESHOLDS, type ClassifyThresholds } from '../analysis/classify';
import { Button } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { ExternalLink, Input, Label, PageHeader, Select, Switch } from '../components/ui/misc';
import { Dialog } from '../components/ui/dialog';
import { notify } from '../lib/events';
import { cn } from '../lib/utils';

function Row({ label, hint, children }: { label: string; hint?: ReactNode; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="max-w-md">
        <div className="text-sm text-fg">{label}</div>
        {hint && <div className="text-xs text-muted">{hint}</div>}
      </div>
      <div className="shrink-0">{children}</div>
    </div>
  );
}

function NumberField({ value, onCommit, min, max, step = 1, suffix, id }: { value: number; onCommit: (v: number) => void; min: number; max: number; step?: number; suffix?: string; id?: string }) {
  const [v, setV] = useState(String(value));
  useEffect(() => setV(String(value)), [value]);
  const commit = () => {
    const n = Number(v);
    if (!Number.isFinite(n)) return setV(String(value));
    const c = Math.min(max, Math.max(min, n));
    setV(String(c));
    if (c !== value) onCommit(c);
  };
  return (
    <span className="inline-flex items-center gap-2">
      <Input id={id} type="number" className="w-24" value={v} min={min} max={max} step={step} onChange={(e) => setV(e.target.value)} onBlur={commit} onKeyDown={(e) => e.key === 'Enter' && commit()} />
      {suffix && <span className="text-xs text-muted">{suffix}</span>}
    </span>
  );
}

const set = <K extends keyof AppSettings>(k: K, v: AppSettings[K]) => setSetting(k, v);

export default function Settings() {
  const s = useSettings();
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const [showToken, setShowToken] = useState(false);
  const [token, setToken] = useState<string | null>(null);
  const [pending, setPending] = useState<{ backup: BackupFile; counts: Record<string, number> } | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [resetText, setResetText] = useState('');
  const [persisted, setPersisted] = useState<boolean | null>(null);
  const [usage, setUsage] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    void navigator.storage?.persisted?.().then(setPersisted);
    void navigator.storage?.estimate?.().then((e) => e.usage !== undefined && setUsage(`${(e.usage / 1024 / 1024).toFixed(1)} MB`));
  }, []);

  const srs = (patch: Partial<SrsConfig>) => set('srs', { ...s.srs, ...patch });
  const thr = (patch: Partial<ClassifyThresholds>) => {
    const next = { ...s.thresholds, ...patch };
    if (!(next.inaccuracy < next.mistake && next.mistake < next.blunder)) return notify({ kind: 'error', title: 'Thresholds must increase: inaccuracy < mistake < blunder' });
    void set('thresholds', next);
  };

  return (
    <div className="max-w-3xl">
      <PageHeader eyebrow="Settings" title="Settings" subtitle="Everything is stored locally in this browser. Nothing is uploaded." />

      <Card className="mb-6">
        <CardHeader title="Appearance" />
        <CardBody className="divide-y divide-line py-0">
          <Row label="Theme">
            <Select value={s.theme} onChange={(e) => set('theme', e.target.value as AppSettings['theme'])} aria-label="Theme" data-testid="theme-select">
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </Select>
          </Row>
          <Row label="Board colours">
            <div className="flex gap-2">
              {(['walnut', 'slate', 'olive', 'marble'] as const).map((b) => (
                <button key={b} type="button" data-board={b} onClick={() => set('boardTheme', b)} aria-pressed={s.boardTheme === b} aria-label={`${b} board`} className={cn('grid size-10 grid-cols-2 overflow-hidden rounded-md ring-offset-2 ring-offset-surface', s.boardTheme === b && 'ring-2 ring-gold')}>
                  <span style={{ background: 'var(--cq-sq-light)' }} />
                  <span style={{ background: 'var(--cq-sq-dark)' }} />
                  <span style={{ background: 'var(--cq-sq-dark)' }} />
                  <span style={{ background: 'var(--cq-sq-light)' }} />
                </button>
              ))}
            </div>
          </Row>
          <Row label="Board coordinates">
            <Switch checked={s.showCoordinates} onChange={(v) => set('showCoordinates', v)} label="Board coordinates" />
          </Row>
          <Row label="Show legal moves" hint="Dots and rings on squares the selected piece can move to.">
            <Switch checked={s.showLegalMoves} onChange={(v) => set('showLegalMoves', v)} label="Show legal moves" />
          </Row>
          <Row label="Animations" hint="Turn off to reduce motion everywhere in the app.">
            <Switch checked={s.animations} onChange={(v) => set('animations', v)} label="Animations" />
          </Row>
        </CardBody>
      </Card>

      {profile && (
        <Card className="mb-6">
          <CardHeader title="Profile & training" />
          <CardBody className="divide-y divide-line py-0">
            <Row label="Name">
              <Input className="w-48" defaultValue={profile.name} maxLength={40} onBlur={(e) => e.target.value.trim() && db.profile.update('me', { name: e.target.value.trim().slice(0, 40) })} aria-label="Name" />
            </Row>
            <Row label="Daily training time" hint="Scales today's plan (default 45 minutes).">
              <NumberField value={profile.preferredTrainingMinutes} min={15} max={180} step={5} suffix="min" onCommit={(v) => db.profile.update('me', { preferredTrainingMinutes: v })} />
            </Row>
            <Row label="Long-term target" hint="Used only for wording and milestones.">
              <NumberField value={profile.targetRating} min={600} max={2500} step={50} onCommit={(v) => db.profile.update('me', { targetRating: v })} />
            </Row>
            <Row label="Timed puzzle limit">
              <NumberField value={s.timedPuzzleSeconds} min={15} max={300} step={5} suffix="s" onCommit={(v) => set('timedPuzzleSeconds', v)} />
            </Row>
            <Row label="Streak: minimum minutes per day">
              <NumberField value={s.streak.minMinutes} min={1} max={120} suffix="min" onCommit={(v) => set('streak', { ...s.streak, minMinutes: v })} />
            </Row>
            <Row label="Streak: grace days per week" hint="Missed days forgiven within any 7-day window.">
              <NumberField value={s.streak.graceDaysPerWeek} min={0} max={3} onCommit={(v) => set('streak', { ...s.streak, graceDaysPerWeek: v })} />
            </Row>
          </CardBody>
        </Card>
      )}

      <Card className="mb-6">
        <CardHeader title="Spaced repetition (SM-2)" subtitle="Intervals for Again / Hard / Good / Easy. A wrong answer on the board always counts as Again." action={<Button size="sm" variant="ghost" onClick={() => set('srs', DEFAULT_SRS)}><RotateCcw /> Defaults</Button>} />
        <CardBody className="grid gap-x-6 py-0 sm:grid-cols-2">
          <Row label="Again (relearn after)">
            <NumberField value={s.srs.againMinutes} min={1} max={1440} suffix="min" onCommit={(v) => srs({ againMinutes: v })} />
          </Row>
          <Row label="Hard (first)">
            <NumberField value={s.srs.hardFirstDays} min={0.5} max={30} step={0.5} suffix="days" onCommit={(v) => srs({ hardFirstDays: v })} />
          </Row>
          <Row label="Good (first)">
            <NumberField value={s.srs.goodFirstDays} min={1} max={30} suffix="days" onCommit={(v) => srs({ goodFirstDays: v })} />
          </Row>
          <Row label="Good (second)">
            <NumberField value={s.srs.goodSecondDays} min={1} max={60} suffix="days" onCommit={(v) => srs({ goodSecondDays: v })} />
          </Row>
          <Row label="Easy (first)">
            <NumberField value={s.srs.easyFirstDays} min={1} max={60} suffix="days" onCommit={(v) => srs({ easyFirstDays: v })} />
          </Row>
          <Row label="Easy bonus">
            <NumberField value={s.srs.easyBonus} min={1} max={3} step={0.1} suffix="×" onCommit={(v) => srs({ easyBonus: v })} />
          </Row>
          <Row label="Hard multiplier">
            <NumberField value={s.srs.hardMultiplier} min={1} max={2} step={0.1} suffix="×" onCommit={(v) => srs({ hardMultiplier: v })} />
          </Row>
          <Row label="Maximum interval">
            <NumberField value={s.srs.maxIntervalDays} min={7} max={3650} suffix="days" onCommit={(v) => srs({ maxIntervalDays: v })} />
          </Row>
        </CardBody>
      </Card>

      <Card className="mb-6">
        <CardHeader
          title="Analysis"
          subtitle="Moves are classified by the drop in the mover's winning chances (0–100%), following the approach Lichess documents. A move is never called a mistake just because it differs from the engine's first choice."
          action={<Button size="sm" variant="ghost" onClick={() => set('thresholds', DEFAULT_THRESHOLDS)}><RotateCcw /> Defaults</Button>}
        />
        <CardBody className="divide-y divide-line py-0">
          <Row label="Engine profile" hint="Deeper is more reliable but slower.">
            <Select value={s.analysisProfile} onChange={(e) => set('analysisProfile', e.target.value as AnalysisProfileId)} aria-label="Engine profile">
              {(Object.keys(ANALYSIS_PROFILES) as AnalysisProfileId[]).map((k) => (
                <option key={k} value={k}>
                  {ANALYSIS_PROFILES[k].label} — depth {ANALYSIS_PROFILES[k].gameDepth}
                </option>
              ))}
            </Select>
          </Row>
          <Row label="Inaccuracy" hint="Drop in winning chances (percentage points).">
            <NumberField value={s.thresholds.inaccuracy} min={1} max={50} suffix="%" onCommit={(v) => thr({ inaccuracy: v })} />
          </Row>
          <Row label="Mistake">
            <NumberField value={s.thresholds.mistake} min={2} max={60} suffix="%" onCommit={(v) => thr({ mistake: v })} />
          </Row>
          <Row label="Blunder">
            <NumberField value={s.thresholds.blunder} min={3} max={80} suffix="%" onCommit={(v) => thr({ blunder: v })} />
          </Row>
        </CardBody>
      </Card>

      <Card className="mb-6">
        <CardHeader title="Integrations" subtitle="Optional. Usernames are only used for public data. Passwords are never asked for." />
        <CardBody className="divide-y divide-line py-0">
          <Row
            label="Lichess personal API token"
            hint={
              <>
                Only needed if the Lichess opening explorer asks for authentication. Create one without any scopes at <ExternalLink href="https://lichess.org/account/oauth/token">lichess.org/account/oauth/token</ExternalLink>. It stays in this browser, is sent only to Lichess, and is excluded from backups.
              </>
            }
          >
            <span className="inline-flex items-center gap-1">
              <Input type={showToken ? 'text' : 'password'} autoComplete="off" spellCheck={false} className="w-52 font-mono text-xs" value={token ?? s.lichessToken} onChange={(e) => setToken(e.target.value)} onBlur={() => token !== null && set('lichessToken', token.trim().slice(0, 200))} aria-label="Lichess token" />
              <Button size="icon" variant="ghost" aria-label={showToken ? 'Hide token' : 'Show token'} onClick={() => setShowToken((v) => !v)}>
                {showToken ? <EyeOff /> : <Eye />}
              </Button>
            </span>
          </Row>
          {profile && (
            <>
              <Row label="Lichess username">
                <Input className="w-48" defaultValue={profile.preferences.lichessUsername ?? ''} maxLength={30} onBlur={(e) => db.profile.update('me', { preferences: { ...profile.preferences, lichessUsername: e.target.value.trim() } })} aria-label="Lichess username" />
              </Row>
              <Row label="Chess.com username">
                <Input className="w-48" defaultValue={profile.preferences.chessComUsername ?? ''} maxLength={30} onBlur={(e) => db.profile.update('me', { preferences: { ...profile.preferences, chessComUsername: e.target.value.trim() } })} aria-label="Chess.com username" />
              </Row>
            </>
          )}
        </CardBody>
      </Card>

      <Card className="mb-6">
        <CardHeader title="Your data" subtitle={<span className="inline-flex items-center gap-1.5"><HardDrive className="size-3.5" /> {usage ? `${usage} used` : 'Stored in IndexedDB'} · {persisted === null ? 'persistence unknown' : persisted ? 'persistent storage granted' : 'the browser may clear data under storage pressure — export backups regularly'}</span>} />
        <CardBody className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              variant="primary"
              data-testid="export-backup"
              onClick={async () => {
                const b = await exportAll();
                downloadText(`chess-quest-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(b));
              }}
            >
              <Download /> Export backup (JSON)
            </Button>
            <input
              ref={fileRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              data-testid="import-backup-input"
              onChange={async (e) => {
                const f = e.target.files?.[0];
                e.target.value = '';
                if (!f) return;
                if (f.size > MAX_BACKUP_BYTES) return notify({ kind: 'error', title: 'File too large' });
                const r = validateBackup(await f.text());
                if (!r.ok) return notify({ kind: 'error', title: 'Backup rejected', body: r.error });
                setPending({ backup: r.backup, counts: r.counts });
              }}
            />
            <Button onClick={() => fileRef.current?.click()}>
              <Upload /> Restore backup…
            </Button>
            <Button
              onClick={async () => {
                const games = await db.games.toArray();
                downloadText(`chess-quest-games-${new Date().toISOString().slice(0, 10)}.pgn`, games.map((g) => g.pgn).join('\n\n'), 'application/x-chess-pgn');
              }}
            >
              <Download /> Export all games (PGN)
            </Button>
          </div>
          <div className="border-t border-line pt-4">
            <Button variant="danger" onClick={() => setResetOpen(true)}>
              Reset all data…
            </Button>
          </div>
        </CardBody>
      </Card>

      <Card className="mb-6">
        <CardHeader title="About & licences" />
        <CardBody className="space-y-2 text-sm text-muted">
          <p>
            Engine: <ExternalLink href="https://stockfishchess.org/">Stockfish</ExternalLink> (GPLv3) via the <ExternalLink href="https://github.com/nmrugg/stockfish.js">stockfish.js</ExternalLink> WebAssembly build, running locally in a Web Worker.
          </p>
          <p>
            Puzzles: <ExternalLink href="https://database.lichess.org/#puzzles">Lichess puzzle database</ExternalLink> (CC0). Opening names: <ExternalLink href="https://github.com/lichess-org/chess-openings">lichess-org/chess-openings</ExternalLink> (CC0).
          </p>
          <p>Rules: chess.js. No analytics, trackers or third-party scripts are loaded.</p>
        </CardBody>
      </Card>

      <Dialog open={!!pending} onOpenChange={(o) => !o && setPending(null)} title="Restore this backup?" description="All current data in this browser will be replaced. This cannot be undone — export a backup first if unsure.">
        {pending && (
          <>
            <ul className="grid grid-cols-2 gap-x-6 text-sm text-muted">
              {Object.entries(pending.counts)
                .filter(([, n]) => n > 0)
                .map(([k, n]) => (
                  <li key={k} className="flex justify-between">
                    <span>{k}</span>
                    <span className="tabular-nums">{n}</span>
                  </li>
                ))}
            </ul>
            <div className="mt-5 flex justify-end gap-2">
              <Button onClick={() => setPending(null)}>Cancel</Button>
              <Button
                variant="danger"
                onClick={async () => {
                  try {
                    await restoreBackup(pending.backup);
                    notify({ kind: 'success', title: 'Backup restored' });
                  } catch (e) {
                    notify({ kind: 'error', title: 'Restore failed — nothing was changed', body: e instanceof Error ? e.message : String(e) });
                  }
                  setPending(null);
                }}
              >
                Replace my data
              </Button>
            </div>
          </>
        )}
      </Dialog>
      <Dialog open={resetOpen} onOpenChange={setResetOpen} title="Reset all data?" description="Deletes your profile, progress, games, reviews and settings from this browser.">
        <Label htmlFor="reset-confirm">Type RESET to confirm</Label>
        <Input id="reset-confirm" value={resetText} onChange={(e) => setResetText(e.target.value)} className="mt-2" />
        <div className="mt-5 flex justify-end gap-2">
          <Button onClick={() => setResetOpen(false)}>Cancel</Button>
          <Button
            variant="danger"
            disabled={resetText !== 'RESET'}
            onClick={async () => {
              await resetAllData();
              setResetOpen(false);
              location.assign('/welcome');
            }}
          >
            Delete everything
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

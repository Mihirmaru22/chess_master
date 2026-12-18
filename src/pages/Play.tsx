import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bot, Clock, Copy, Flag, FlipVertical2, RotateCcw, Undo2 } from 'lucide-react';
import { GameState, START_FEN, describeStatus, type MoveInput } from '../chess/game';
import { DIFFICULTIES, DIFFICULTY_ORDER, getDifficulty, type CustomDifficulty, type DifficultyId } from '../engine/levels';
import { getPlayEngine } from '../engine/service';
import { saveGame } from '../services/games';
import { recordActivity } from '../services/activity';
import { refreshEstimate } from '../services/estimate';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { useEngineState } from '../hooks/useEngine';
import { ChessBoard, type BoardMove } from '../components/board/ChessBoard';
import { MoveList } from '../components/board/MoveList';
import { CapturedPieces } from '../components/board/CapturedPieces';
import { EngineStatusBadge } from '../components/board/EnginePanel';
import { Button, LinkButton } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, Input, Label, PageHeader, Select } from '../components/ui/misc';
import { notify } from '../lib/events';
import { cn } from '../lib/utils';

type TimeControlId = 'unlimited' | '5+0' | '10+0' | '15+10';
const TIME_CONTROLS: Record<TimeControlId, { label: string; base: number; inc: number } | null> = {
  unlimited: null,
  '5+0': { label: '5 min', base: 5 * 60_000, inc: 0 },
  '10+0': { label: '10 min', base: 10 * 60_000, inc: 0 },
  '15+10': { label: '15 min + 10 s', base: 15 * 60_000, inc: 10_000 },
};

interface Config {
  difficulty: DifficultyId;
  custom: CustomDifficulty;
  color: 'w' | 'b' | 'random';
  timeControl: TimeControlId;
  startFen: string;
}

const STORE_KEY = 'cq-play-config';
const DEFAULT_CONFIG: Config = { difficulty: 'beginner', custom: { skillLevel: 5, depth: 5, movetime: 300 }, color: 'w', timeControl: 'unlimited', startFen: START_FEN };

function loadConfig(): Config {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return DEFAULT_CONFIG;
    const c = JSON.parse(raw) as Partial<Config>;
    return {
      ...DEFAULT_CONFIG,
      ...(c.difficulty && (c.difficulty === 'custom' || c.difficulty in DIFFICULTIES) ? { difficulty: c.difficulty } : {}),
      ...(c.color === 'w' || c.color === 'b' || c.color === 'random' ? { color: c.color } : {}),
      ...(c.timeControl && c.timeControl in TIME_CONTROLS ? { timeControl: c.timeControl } : {}),
      ...(c.custom && typeof c.custom.skillLevel === 'number' ? { custom: { skillLevel: clamp(c.custom.skillLevel, 0, 20), depth: clamp(c.custom.depth, 1, 20), movetime: clamp(c.custom.movetime, 50, 5000) } } : {}),
    };
  } catch {
    return DEFAULT_CONFIG;
  }
}
const clamp = (v: number, lo: number, hi: number) => (Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : lo);

function fmtClock(ms: number) {
  const s = Math.max(0, Math.ceil(ms / 1000));
  if (ms < 10_000 && ms > 0) return `0:${(ms / 1000).toFixed(1).padStart(4, '0')}`;
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function Setup({ onStart }: { onStart: (c: Config) => void }) {
  const [c, setC] = useState<Config>(loadConfig);
  const diff = getDifficulty(c.difficulty, c.custom);
  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader title="New game against the computer" subtitle="Stockfish runs locally in your browser. Presets are relative strength levels, not ratings." icon={<Bot className="size-4" />} />
      <CardBody className="space-y-6">
        <div>
          <Label>Opponent</Label>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {[...DIFFICULTY_ORDER, 'custom' as const].map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setC({ ...c, difficulty: id })}
                aria-pressed={c.difficulty === id}
                data-testid={`difficulty-${id}`}
                className={cn('rounded-lg border px-3 py-2 text-left text-sm transition-colors', c.difficulty === id ? 'border-gold bg-gold-soft text-fg' : 'border-line hover:border-line-strong text-muted')}
              >
                {id === 'custom' ? 'Custom' : DIFFICULTIES[id].label}
              </button>
            ))}
          </div>
          <p className="mt-2 text-sm text-muted">{diff.description}</p>
          {c.difficulty === 'custom' && (
            <div className="mt-3 grid grid-cols-3 gap-3">
              <label className="flex flex-col gap-1 text-xs text-muted">
                Skill level (0–20)
                <Input type="number" min={0} max={20} value={c.custom.skillLevel} onChange={(e) => setC({ ...c, custom: { ...c.custom, skillLevel: clamp(+e.target.value, 0, 20) } })} />
              </label>
              <label className="flex flex-col gap-1 text-xs text-muted">
                Depth (1–20)
                <Input type="number" min={1} max={20} value={c.custom.depth} onChange={(e) => setC({ ...c, custom: { ...c.custom, depth: clamp(+e.target.value, 1, 20) } })} />
              </label>
              <label className="flex flex-col gap-1 text-xs text-muted">
                Max ms per move
                <Input type="number" min={50} max={5000} step={50} value={c.custom.movetime} onChange={(e) => setC({ ...c, custom: { ...c.custom, movetime: clamp(+e.target.value, 50, 5000) } })} />
              </label>
            </div>
          )}
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm text-muted">
            Your colour
            <Select value={c.color} onChange={(e) => setC({ ...c, color: e.target.value as Config['color'] })} data-testid="play-color">
              <option value="w">White</option>
              <option value="b">Black</option>
              <option value="random">Random</option>
            </Select>
          </label>
          <label className="flex flex-col gap-1 text-sm text-muted">
            Time control
            <Select value={c.timeControl} onChange={(e) => setC({ ...c, timeControl: e.target.value as TimeControlId })} data-testid="play-time">
              <option value="unlimited">Unlimited (takebacks allowed)</option>
              <option value="5+0">5 + 0</option>
              <option value="10+0">10 + 0</option>
              <option value="15+10">15 + 10</option>
            </Select>
          </label>
        </div>
        <Button
          variant="primary"
          size="lg"
          className="w-full"
          data-testid="play-start"
          onClick={() => {
            localStorage.setItem(STORE_KEY, JSON.stringify({ ...c, startFen: START_FEN }));
            onStart(c);
          }}
        >
          Start game
        </Button>
      </CardBody>
    </Card>
  );
}

interface Live {
  config: Config;
  userColor: 'w' | 'b';
  startedAt: number;
  token: number;
}

function Game({ live, onNew }: { live: Live; onNew: () => void }) {
  const diff = useMemo(() => getDifficulty(live.config.difficulty, live.config.custom), [live.config]);
  const tc = TIME_CONTROLS[live.config.timeControl];
  const [game, setGame] = useState(() => GameState.fromFen(live.config.startFen).withHeaders({ Event: 'Chess Quest training game', Site: 'Chess Quest (local)', Date: new Date(live.startedAt).toISOString().slice(0, 10).replace(/-/g, '.'), White: live.userColor === 'w' ? 'You' : `Stockfish (${diff.label})`, Black: live.userColor === 'b' ? 'You' : `Stockfish (${diff.label})`, TimeControl: tc ? `${tc.base / 1000}+${tc.inc / 1000}` : '-' }));
  const [orientation, setOrientation] = useState<'white' | 'black'>(live.userColor === 'w' ? 'white' : 'black');
  const [clock, setClock] = useState(() => ({ w: tc?.base ?? 0, b: tc?.base ?? 0 }));
  const [thinking, setThinking] = useState(false);
  const [takebacks, setTakebacks] = useState(0);
  const [savedId, setSavedId] = useState<number | null>(null);
  const tickRef = useRef<number>(Date.now());
  const engineState = useEngineState();
  const over = game.isOver();
  const status = game.status();

  // Clock ticking.
  useEffect(() => {
    if (!tc || over || game.ply() === 0) return;
    tickRef.current = Date.now();
    const id = window.setInterval(() => {
      const now = Date.now();
      const dt = now - tickRef.current;
      tickRef.current = now;
      setClock((c) => ({ ...c, [game.turn()]: c[game.turn()] - dt }));
    }, 100);
    return () => window.clearInterval(id);
  }, [tc, over, game]);

  // Flag fall.
  useEffect(() => {
    if (!tc || over) return;
    if (clock.w <= 0) setGame((g) => g.timeout('w'));
    else if (clock.b <= 0) setGame((g) => g.timeout('b'));
  }, [clock, tc, over]);

  const gameRef = useRef(game);
  gameRef.current = game;
  const applyMove = useCallback(
    (m: MoveInput | string) => {
      const g = gameRef.current;
      const n = g.move(m);
      if (!n) return false;
      if (tc && tc.inc) {
        const mover = g.turn();
        setClock((c) => ({ ...c, [mover]: c[mover] + tc.inc }));
      }
      gameRef.current = n;
      setGame(n);
      return true;
    },
    [tc],
  );

  // Engine reply.
  useEffect(() => {
    if (over || game.turn() === live.userColor) return;
    const engine = getPlayEngine();
    let cancelled = false;
    setThinking(true);
    const limits = { ...diff.limits };
    if (tc) {
      const mine = clock[game.turn()];
      limits.movetime = Math.max(50, Math.min(limits.movetime ?? 1000, mine / 30));
    }
    const minDelay = new Promise((r) => setTimeout(r, 350));
    const h = engine.search({ fen: game.fen(), limits, options: diff.options });
    Promise.all([h.promise, minDelay])
      .then(([res]) => {
        if (cancelled || !res.bestMove) return;
        const uci = res.bestMove;
        applyMove({ from: uci.slice(0, 2), to: uci.slice(2, 4), ...(uci[4] ? { promotion: uci[4] } : {}) });
      })
      .catch((e: unknown) => {
        if (!cancelled) notify({ kind: 'error', title: 'The engine could not move', body: e instanceof Error ? e.message : String(e) });
      })
      .finally(() => {
        if (!cancelled) setThinking(false);
      });
    return () => {
      cancelled = true;
      h.cancel();
      setThinking(false);
    };
    // The search depends on the position only; clocks are read at search start.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game.fen(), over, live.userColor, diff]);

  // Save the finished game once.
  const saving = useRef(false);
  useEffect(() => {
    if (!over || saving.current) return;
    saving.current = true;
    const s = game.status();
    const result = game.result();
    const outcome = result === '1/2-1/2' ? 'draw' : (result === '1-0') === (live.userColor === 'w') ? 'win' : 'loss';
    const userMoves = Math.ceil(game.ply() / 2);
    void (async () => {
      const id = await saveGame({
        pgn: game.pgn(takebacks ? { Annotator: `Chess Quest (${takebacks} takeback${takebacks > 1 ? 's' : ''})` } : {}),
        startFen: game.startFen,
        moves: game.history(),
        result,
        outcome,
        termination: describeStatus(s),
        userColor: live.userColor,
        opponent: `Stockfish (${diff.label})`,
        difficulty: diff.id,
        timeControl: live.config.timeControl,
        source: 'engine',
        startedAt: live.startedAt,
        completedAt: Date.now(),
        analyzed: false,
      });
      setSavedId(id);
      void refreshEstimate().catch(() => undefined);
      // Anti-farming: only games with at least 10 of your own moves earn XP/mission credit.
      if (userMoves >= 10) {
        await recordActivity({ xp: { source: 'game', refId: `game:${id}`, amount: 30, reason: 'Finished a game' }, mission: { type: 'game' }, metadata: { outcome } });
      } else {
        notify({ kind: 'info', title: 'Game saved', body: 'Games shorter than 10 moves do not earn XP.' });
      }
    })();
  }, [over, game, live, diff, takebacks]);

  const onMove = (m: BoardMove) => {
    if (over || thinking || game.turn() !== live.userColor) return false;
    return applyMove(m);
  };

  const takeback = () => {
    if (tc || over) return;
    setGame((g) => {
      let n = g;
      if (n.turn() === live.userColor && n.ply() >= 2) n = n.undo().undo();
      else if (n.turn() !== live.userColor && n.ply() >= 1) n = n.undo();
      return n;
    });
    setTakebacks((t) => t + 1);
  };

  const cap = game.captured();
  const balance = game.materialBalance();
  const top = orientation === 'white' ? 'b' : 'w';
  const bottom = top === 'w' ? 'b' : 'w';
  const last = game.lastMove();
  const nameOf = (c: 'w' | 'b') => (c === live.userColor ? 'You' : `Stockfish · ${diff.label}`);
  const ClockBox = ({ c }: { c: 'w' | 'b' }) => (
    <div className="flex items-center justify-between gap-3 py-2">
      <div className="flex min-w-0 items-center gap-2">
        <span className={cn('size-3 rounded-full border border-line-strong', c === 'w' ? 'bg-[#f1ece1]' : 'bg-[#1b1a18]')} />
        <span className="truncate text-sm font-medium text-fg">{nameOf(c)}</span>
        {c !== live.userColor && thinking && <span className="text-xs text-muted animate-pulse">thinking…</span>}
        <CapturedPieces pieces={c === 'w' ? cap.byWhite : cap.byBlack} capturedColor={c === 'w' ? 'b' : 'w'} lead={c === 'w' ? balance : -balance} />
      </div>
      {tc && (
        <span data-testid={`clock-${c}`} className={cn('rounded-md px-2.5 py-1 font-mono text-lg tabular-nums', game.turn() === c && !over ? 'bg-fg text-bg' : 'bg-surface-2 text-muted', clock[c] < 20_000 && 'text-bad')}>
          {fmtClock(clock[c])}
        </span>
      )}
    </div>
  );

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,600px)_1fr]">
      <div>
        <ClockBox c={top} />
        <ChessBoard id="play-board" fen={game.fen()} orientation={orientation} movable={over ? false : live.userColor} onMove={onMove} lastMove={last ? { from: last.from, to: last.to } : null} label="Game board" />
        <ClockBox c={bottom} />
      </div>
      <div className="space-y-4">
        <Card>
          <CardBody className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">{diff.label}</Badge>
              <Badge>
                <Clock className="mr-1 size-3" />
                {tc ? tc.label : 'Unlimited'}
              </Badge>
              <EngineStatusBadge />
            </div>
            <p className={cn('text-sm', over ? 'font-medium text-fg' : status.kind === 'playing' && status.check ? 'text-bad' : 'text-muted')} data-testid="game-status" aria-live="polite">
              {over ? describeStatus(status) : game.turn() === live.userColor ? (status.kind === 'playing' && status.check ? 'Check — your move.' : 'Your move.') : 'Computer to move…'}
            </p>
            {engineState.state === 'error' && <p className="text-sm text-bad">The engine failed to start. Restart it from the analysis panel or reload the page.</p>}
          </CardBody>
        </Card>
        <Card className="p-3">
          <MoveList sans={game.history()} className="max-h-64" />
        </Card>
        <div className="flex flex-wrap gap-2">
          {!over && (
            <>
              <Button size="sm" onClick={takeback} disabled={!!tc || thinking || game.ply() === 0} title={tc ? 'Takebacks are only available in unlimited games' : undefined}>
                <Undo2 /> Takeback
              </Button>
              <Button size="sm" variant="danger" onClick={() => setGame((g) => g.resign(live.userColor))} data-testid="resign">
                <Flag /> Resign
              </Button>
            </>
          )}
          <Button size="sm" variant="ghost" onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}>
            <FlipVertical2 /> Flip
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              void navigator.clipboard?.writeText(game.pgn()).then(() => notify({ kind: 'success', title: 'PGN copied' }));
            }}
          >
            <Copy /> Copy PGN
          </Button>
        </div>
        {over && (
          <Card className="animate-fade p-5" data-testid="game-over">
            <p className="font-display text-2xl">{describeStatus(status)}</p>
            <p className="mt-1 text-sm text-muted">{savedId ? 'Saved to your game history.' : 'Saving…'}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {savedId && (
                <LinkButton to={`/games/${savedId}`} variant="primary" data-testid="analyse-game">
                  Analyse this game
                </LinkButton>
              )}
              <Button onClick={onNew}>
                <RotateCcw /> New game
              </Button>
            </div>
          </Card>
        )}
        {takebacks > 0 && <p className="text-xs text-faint">{takebacks} takeback{takebacks > 1 ? 's' : ''} used — noted in the PGN.</p>}
        <p className="text-xs text-faint">
          Presets use Stockfish’s skill level and search limits. Their order was checked by engine matches; they are not calibrated to any rating. See <Link className="underline" to="/settings">Settings</Link> for analysis depth.
        </p>
      </div>
    </div>
  );
}

export default function Play() {
  useTrainingTimer('game');
  const [live, setLive] = useState<Live | null>(null);
  const counter = useRef(0);
  return (
    <div>
      <PageHeader eyebrow="Practice" title="Play against the computer" subtitle="Apply what you learn in full games. Every finished game is saved for analysis." />
      {live ? (
        <Game key={live.token} live={live} onNew={() => setLive(null)} />
      ) : (
        <Setup
          onStart={(config) => {
            const userColor = config.color === 'random' ? (Math.random() < 0.5 ? 'w' : 'b') : config.color;
            setLive({ config, userColor, startedAt: Date.now(), token: ++counter.current });
          }}
        />
      )}
    </div>
  );
}

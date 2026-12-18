import { useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { CheckCircle2, ChevronLeft, Lightbulb, Lock, RotateCcw, ShieldCheck, XCircle } from 'lucide-react';
import { db } from '../db/schema';
import type { EndgameExercise } from '../content/types';
import { ENDGAMES, ENDGAME_CATEGORIES } from '../content/endgames';
import { GameState, describeStatus } from '../chess/game';
import { formatScore } from '../engine/uci';
import { ENDGAME_THRESHOLDS, recordEndgameResult, verifyPosition } from '../services/endgames';
import { currentPhase } from '../services/curriculum';
import { lessonProgressMap } from '../services/stats';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { ChessBoard, type BoardMove } from '../components/board/ChessBoard';
import { MoveList } from '../components/board/MoveList';
import { EngineStatusBadge } from '../components/board/EnginePanel';
import { Button } from '../components/ui/button';
import { Card, CardHeader } from '../components/ui/card';
import { Badge, PageHeader, Progress } from '../components/ui/misc';
import { cn } from '../lib/utils';

const GOAL_LABEL = { win: 'Win', draw: 'Hold the draw', promote: 'Promote', mate: 'Checkmate', move: 'Find the move' } as const;

type Phase = 'play' | 'checking' | 'success' | 'fail';

function Player({ ex, onBack }: { ex: EndgameExercise; onBack: () => void }) {
  const start = useMemo(() => GameState.fromFen(ex.fen), [ex.fen]);
  const user = start.turn();
  const [game, setGame] = useState(start);
  const [phase, setPhase] = useState<Phase>('play');
  const [message, setMessage] = useState<string | null>(null);
  const [check, setCheck] = useState<string | null>(null);
  const [hints, setHints] = useState(0);
  const token = useRef(0);
  const maxMoves = ex.maxMoves ?? (ex.goal === 'draw' ? 20 : 40);
  const userMoves = Math.ceil(game.ply() / 2);

  const finish = async (success: boolean, text: string, result: 'win' | 'draw' | 'loss', mistake?: Parameters<typeof recordEndgameResult>[3]) => {
    setPhase(success ? 'success' : 'fail');
    setMessage(text);
    await recordEndgameResult(ex, success, result, mistake);
  };

  const reset = () => {
    token.current++;
    setGame(start);
    setPhase('play');
    setMessage(null);
    setCheck(null);
    setHints(0);
  };

  const onMove = (m: BoardMove) => {
    if (phase !== 'play' || game.turn() !== user) return false;
    const before = game;
    const next = game.move(m);
    if (!next) return false;
    const played = next.history()[next.ply() - 1]!;
    const mv = next.lastMove()!;
    setGame(next);

    if (ex.goal === 'move') {
      const ok = (ex.answers ?? []).includes(played);
      if (ok) void finish(true, `${played} is correct. ${ex.explanation}`, 'win');
      else {
        setMessage(`${played} is not the move. Think again — or use a hint.`);
        setTimeout(() => setGame(before), 700);
      }
      return true;
    }
    const st = next.status();
    if (st.kind === 'checkmate') {
      void finish(true, `Checkmate! ${ex.explanation}`, 'win');
      return true;
    }
    if (next.isOver()) {
      const success = ex.goal === 'draw';
      void finish(success, success ? `${describeStatus(st)} — you held it. ${ex.explanation}` : `${describeStatus(st)}. The win slipped away.`, 'draw', success ? undefined : { fen: before.fen(), played, best: null, why: 'This move allowed a draw.' });
      return true;
    }
    if (ex.goal === 'promote' && mv.promotion) {
      void finish(true, `Promoted! ${ex.explanation}`, 'win');
      return true;
    }

    // Engine verification + reply.
    const my = ++token.current;
    setPhase('checking');
    void verifyPosition(next.fen(), user, undefined, ex.opponentDepth ?? ENDGAME_THRESHOLDS.verifyDepth)
      .then(async (v) => {
        if (my !== token.current) return;
        setCheck(`Engine check after ${played}: ${formatScore(v.score)} for you`);
        const throwsWin = (ex.goal === 'win' || ex.goal === 'mate' || ex.goal === 'promote') && v.cp < ENDGAME_THRESHOLDS.stillWinning;
        const loses = ex.goal === 'draw' && v.cp < ENDGAME_THRESHOLDS.stillHolding;
        if (throwsWin || loses) {
          const best = await verifyPosition(before.fen(), user === 'w' ? 'b' : 'w').then((x) => x.bestSan).catch(() => null);
          if (my !== token.current) return;
          await finish(false, throwsWin ? `${played} lets the win slip — the engine now rates the position ${formatScore(v.score)}.${best ? ` Better was ${best}.` : ''}` : `${played} loses — the engine now rates the position ${formatScore(v.score)}.${best ? ` Better was ${best}.` : ''}`, throwsWin ? 'draw' : 'loss', {
            fen: before.fen(),
            played,
            best,
            why: throwsWin ? `After ${played} the engine no longer sees a win (${formatScore(v.score)}).` : `After ${played} the position is lost (${formatScore(v.score)}).`,
          });
          return;
        }
        if (ex.goal === 'win' && mv.promotion && v.cp >= 700) {
          await finish(true, `Promoted with a decisive advantage (${formatScore(v.score)}). ${ex.explanation}`, 'win');
          return;
        }
        if (!v.bestUci) return setPhase('play');
        await new Promise((r) => setTimeout(r, 250));
        if (my !== token.current) return;
        const after = next.move({ from: v.bestUci.slice(0, 2), to: v.bestUci.slice(2, 4), ...(v.bestUci[4] ? { promotion: v.bestUci[4] } : {}) });
        if (!after) return setPhase('play');
        setGame(after);
        if (after.isOver()) {
          const s = after.status();
          if (s.kind === 'checkmate') return finish(false, 'You were checkmated.', 'loss');
          return finish(ex.goal === 'draw', ex.goal === 'draw' ? `${describeStatus(s)} — you held it.` : `${describeStatus(s)}.`, 'draw');
        }
        if (Math.ceil(after.ply() / 2) >= maxMoves) {
          if (ex.goal === 'draw') return finish(true, `You held for ${maxMoves} moves. ${ex.explanation}`, 'draw');
          return finish(false, `Move limit reached (${maxMoves}). The position is still winning — try a more direct plan.`, 'draw');
        }
        setPhase('play');
      })
      .catch((e: unknown) => {
        if (my !== token.current) return;
        setPhase('play');
        setCheck(`Engine unavailable: ${e instanceof Error ? e.message : String(e)}. Results cannot be verified.`);
      });
    return true;
  };

  const last = game.lastMove();
  return (
    <div>
      <Button size="sm" variant="ghost" onClick={onBack} className="mb-3">
        <ChevronLeft /> All endgames
      </Button>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,540px)_1fr]">
        <ChessBoard id="endgame-board" fen={game.fen()} orientation={ex.orientation ?? (user === 'w' ? 'white' : 'black')} movable={phase === 'play' ? user : false} onMove={onMove} lastMove={last ? { from: last.from, to: last.to } : null} />
        <div className="space-y-4">
          <Card className="p-5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="gold">{GOAL_LABEL[ex.goal]}</Badge>
              <Badge>{'●'.repeat(ex.difficulty)}{'○'.repeat(3 - ex.difficulty)}</Badge>
              {ex.goal !== 'move' && <Badge>Max {maxMoves} moves</Badge>}
              <EngineStatusBadge />
            </div>
            <h2 className="mt-3 font-display text-2xl">{ex.title}</h2>
            <p className="mt-1 text-sm text-fg/90">{ex.objective}</p>
            <p className="mt-2 text-xs text-muted">
              You play {user === 'w' ? 'White' : 'Black'}. {ex.goal !== 'move' && 'Stockfish defends at full strength and checks after each of your moves that the result is still in hand.'}
            </p>
          </Card>
          <div aria-live="polite" className="space-y-2" data-testid="endgame-feedback">
            {phase === 'checking' && <p className="text-sm text-muted animate-pulse">Engine is checking your move…</p>}
            {check && phase !== 'checking' && (
              <p className="flex items-center gap-2 text-xs text-muted">
                <ShieldCheck className="size-3.5" /> {check}
              </p>
            )}
            {message && (
              <p className={cn('flex items-start gap-2 text-sm', phase === 'success' ? 'text-ok' : phase === 'fail' ? 'text-bad' : 'text-fg')}>
                {phase === 'success' ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> : phase === 'fail' ? <XCircle className="mt-0.5 size-4 shrink-0" /> : null}
                {message}
              </p>
            )}
          </div>
          {hints > 0 && (
            <ul className="space-y-1 text-sm text-muted">
              {ex.hints.slice(0, hints).map((h) => (
                <li key={h}>• {h}</li>
              ))}
            </ul>
          )}
          <div className="flex flex-wrap gap-2">
            {phase !== 'success' && hints < ex.hints.length && (
              <Button size="sm" variant="outline" onClick={() => setHints((h) => h + 1)}>
                <Lightbulb /> Hint
              </Button>
            )}
            <Button size="sm" onClick={reset} data-testid="endgame-reset">
              <RotateCcw /> {phase === 'success' || phase === 'fail' ? 'Try again' : 'Restart'}
            </Button>
          </div>
          {ex.goal !== 'move' && (
            <Card className="p-3">
              <p className="mb-1 px-1 text-xs text-faint">
                Your moves: {userMoves}/{maxMoves}
              </p>
              <MoveList sans={game.history()} startMoveNumber={start.startMoveNumber()} startTurn={start.startTurn()} current={game.ply()} className="max-h-40" />
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Endgames() {
  useTrainingTimer('endgame');
  const progress = useLiveQuery(() => db.endgameProgress.toArray(), []);
  const lp = useLiveQuery(() => lessonProgressMap(), []);
  const phase = lp ? currentPhase(lp) : 0;
  const [active, setActive] = useState<EndgameExercise | null>(null);
  const done = new Set((progress ?? []).filter((p) => p.completedAt).map((p) => p.exerciseId));
  if (active) return <Player key={active.id} ex={active} onBack={() => setActive(null)} />;
  return (
    <div>
      <PageHeader eyebrow="Endgames" title="Endgame Academy" subtitle="Small positions, exact technique. Each exercise is played out against Stockfish, which verifies that you have not thrown away the result." />
      <div className="mb-6 max-w-md">
        <Progress value={done.size} max={ENDGAMES.length} label="Exercises completed" />
        <p className="mt-1 text-xs text-muted">
          {done.size} of {ENDGAMES.length} completed
        </p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {ENDGAME_CATEGORIES.map((c) => {
          const items = ENDGAMES.filter((e) => e.category === c.id);
          if (!items.length) return null;
          return (
            <Card key={c.id}>
              <CardHeader title={c.title} subtitle={c.description} />
              <ul className="divide-y divide-line">
                {items.map((e) => {
                  const p = progress?.find((x) => x.exerciseId === e.id);
                  const locked = e.minPhase > phase;
                  return (
                    <li key={e.id}>
                      <button type="button" onClick={() => setActive(e)} className="flex w-full items-center gap-3 px-5 py-2.5 text-left hover:bg-surface-2" data-testid={`endgame-${e.id}`}>
                        {done.has(e.id) ? <CheckCircle2 className="size-4 shrink-0 text-ok" /> : locked ? <Lock className="size-4 shrink-0 text-faint" /> : <span className="size-4 shrink-0 rounded-full border border-line-strong" />}
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm text-fg">{e.title}</span>
                          <span className="block text-xs text-faint">
                            {GOAL_LABEL[e.goal]} · {'●'.repeat(e.difficulty)}
                            {locked ? ` · recommended from Phase ${e.minPhase}` : ''}
                            {p ? ` · ${p.successes}/${p.attempts} solved` : ''}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </Card>
          );
        })}
      </div>
    </div>
  );
}

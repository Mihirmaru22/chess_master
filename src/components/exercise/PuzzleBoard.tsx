import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Lightbulb, Eye, CheckCircle2, XCircle, RotateCcw } from 'lucide-react';
import type { Puzzle } from '../../content/types';
import { playPuzzleMove, puzzleHint, solutionSan, startPuzzle, uciOf, type PuzzleState } from '../../learning/puzzle';
import { ChessBoard, type BoardMove } from '../board/ChessBoard';
import { Button } from '../ui/button';
import { Badge } from '../ui/misc';
import { cn } from '../../lib/utils';
import { Chess } from 'chess.js';
import { themeLabel } from '../../learning/missions';

export interface PuzzleOutcome {
  solved: boolean;
  /** Solved without any wrong move, hint or revealed solution. */
  clean: boolean;
  mistakes: number;
  hintsUsed: number;
  durationMs: number;
  attemptedMoves: string[];
}

function lastMoveOf(uci: string | undefined) {
  if (!uci) return null;
  return { from: uci.slice(0, 2), to: uci.slice(2, 4) };
}

/**
 * Plays one Lichess-format puzzle. The opponent's setup move is animated
 * first; after a wrong move the user may retry (the attempt then no longer
 * counts as clean), ask for a hint, or reveal the solution.
 */
export function PuzzleBoard({
  puzzle,
  onFinish,
  showThemes = true,
  timeLimitSec,
  allowRetry = true,
  boardId = 'puzzle-board',
  aside,
}: {
  puzzle: Puzzle;
  onFinish: (o: PuzzleOutcome) => void;
  showThemes?: boolean;
  timeLimitSec?: number;
  allowRetry?: boolean;
  boardId?: string;
  /** Extra content shown under the puzzle panel (e.g. page controls). */
  aside?: ReactNode;
}) {
  const initial = useMemo(() => startPuzzle(puzzle), [puzzle]);
  const [state, setState] = useState<PuzzleState>(initial);
  const [lastMove, setLastMove] = useState(() => lastMoveOf(puzzle.moves[0]));
  const [feedback, setFeedback] = useState<{ tone: 'ok' | 'bad' | 'info'; text: string } | null>(null);
  const [hintLevel, setHintLevel] = useState(0);
  const [hintSquare, setHintSquare] = useState<string | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [remaining, setRemaining] = useState(timeLimitSec ?? 0);
  const started = useRef(Date.now());
  const attempted = useRef<string[]>([]);
  const [replay, setReplay] = useState<{ fens: string[]; idx: number } | null>(null);

  useEffect(() => {
    setState(initial);
    setLastMove(lastMoveOf(puzzle.moves[0]));
    setFeedback(null);
    setHintLevel(0);
    setHintSquare(null);
    setRevealed(false);
    setMistakes(0);
    setFinished(false);
    setReplay(null);
    setRemaining(timeLimitSec ?? 0);
    started.current = Date.now();
    attempted.current = [];
  }, [initial, puzzle, timeLimitSec]);

  const finish = (solved: boolean, m = mistakes, h = hintLevel, rev = revealed) => {
    if (finished) return;
    setFinished(true);
    onFinish({ solved, clean: solved && m === 0 && h === 0 && !rev, mistakes: m, hintsUsed: h, durationMs: Date.now() - started.current, attemptedMoves: attempted.current });
  };

  // Timed mode countdown.
  useEffect(() => {
    if (!timeLimitSec || finished) return;
    const t = setInterval(() => {
      const left = timeLimitSec - Math.floor((Date.now() - started.current) / 1000);
      setRemaining(Math.max(0, left));
      if (left <= 0) {
        clearInterval(t);
        setFeedback({ tone: 'bad', text: 'Time is up.' });
        finish(false);
      }
    }, 250);
    return () => clearInterval(t);
  }, [timeLimitSec, finished, puzzle]);

  const onMove = (m: BoardMove) => {
    if (finished || state.status !== 'playing') return false;
    const uci = uciOf(m);
    const res = playPuzzleMove(state, uci);
    if (res.kind === 'illegal') return false;
    attempted.current.push(res.kind === 'wrong' ? res.san : res.san);
    setHintSquare(null);
    if (res.kind === 'wrong') {
      const nm = mistakes + 1;
      setMistakes(nm);
      setFeedback({ tone: 'bad', text: `${res.san} is not the solution.${allowRetry && !timeLimitSec ? ' Try again — look for forcing moves first.' : ''}` });
      if (!allowRetry || timeLimitSec) finish(false, nm);
      return false;
    }
    setState(res.state);
    if (res.kind === 'solved') {
      setLastMove({ from: m.from, to: m.to });
      setFeedback({ tone: 'ok', text: mistakes === 0 && hintLevel === 0 && !revealed ? 'Solved!' : 'Solved — with help this time.' });
      finish(true);
    } else {
      setFeedback({ tone: 'ok', text: `${res.san} — correct. Keep going.` });
      setLastMove(res.reply ? lastMoveOf(res.reply.uci) : { from: m.from, to: m.to });
    }
    return true;
  };

  const hint = () => {
    const h = puzzleHint(state, hintLevel);
    setHintLevel((x) => x + 1);
    setHintSquare(h.square ?? null);
    setFeedback({ tone: 'info', text: h.text });
  };

  const reveal = () => {
    setRevealed(true);
    const sans = solutionSan(puzzle);
    setFeedback({ tone: 'info', text: `Solution: ${sans.join(' ')}` });
    // Build replay positions from the setup position.
    const c = new Chess(puzzle.fen);
    const fens = [c.fen()];
    for (const u of puzzle.moves) {
      try {
        c.move({ from: u.slice(0, 2), to: u.slice(2, 4), promotion: u[4] });
        fens.push(c.fen());
      } catch {
        break;
      }
    }
    setReplay({ fens, idx: 1 });
    finish(false, mistakes, hintLevel, true);
  };

  const shownFen = replay ? replay.fens[replay.idx]! : state.fen;
  const orientation = state.solverColor === 'w' ? 'white' : 'black';

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,560px)_1fr]" data-puzzle-id={puzzle.id}>
      <ChessBoard
        id={boardId}
        fen={shownFen}
        orientation={orientation}
        movable={!finished && !replay ? state.solverColor : false}
        onMove={onMove}
        lastMove={replay ? null : lastMove}
        annotation={hintSquare ? { highlights: [{ square: hintSquare, tone: 'blue' }] } : undefined}
      />
      <div className="flex flex-col gap-4">
        <div className="rounded-xl border border-line bg-surface p-4">
          <div className="flex items-center justify-between">
            <div className="font-display text-xl">{state.solverColor === 'w' ? 'White' : 'Black'} to move</div>
            {timeLimitSec ? (
              <span className={cn('font-mono text-lg tabular-nums', remaining <= 10 ? 'text-bad' : 'text-fg')} aria-label="Time remaining">
                {Math.floor(remaining / 60)}:{String(remaining % 60).padStart(2, '0')}
              </span>
            ) : (
              <Badge tone="neutral">Rating {puzzle.rating}</Badge>
            )}
          </div>
          {showThemes && finished && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {puzzle.themes.slice(0, 5).map((t) => (
                <Badge key={t} tone="gold">
                  {themeLabel(t)}
                </Badge>
              ))}
            </div>
          )}
          <div className="mt-3 min-h-12" aria-live="polite" data-testid="puzzle-feedback">
            {feedback && (
              <p className={cn('flex items-start gap-2 text-sm', feedback.tone === 'ok' ? 'text-ok' : feedback.tone === 'bad' ? 'text-bad' : 'text-info')}>
                {feedback.tone === 'ok' ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> : feedback.tone === 'bad' ? <XCircle className="mt-0.5 size-4 shrink-0" /> : <Lightbulb className="mt-0.5 size-4 shrink-0" />}
                {feedback.text}
              </p>
            )}
          </div>
          {finished && <p className="mt-2 text-sm text-muted">{puzzle.explanation}</p>}
          <div className="mt-4 flex flex-wrap gap-2">
            {!finished && !timeLimitSec && (
              <Button size="sm" variant="outline" onClick={hint} data-testid="puzzle-hint">
                <Lightbulb /> Hint
              </Button>
            )}
            {!finished && (
              <Button size="sm" variant="ghost" onClick={reveal}>
                <Eye /> Show solution
              </Button>
            )}
            {finished && !replay && (
              <Button size="sm" variant="ghost" onClick={reveal}>
                <RotateCcw /> Replay solution
              </Button>
            )}
          </div>
          {replay && (
            <div className="mt-3 flex items-center gap-2 text-sm">
              <Button size="sm" variant="secondary" disabled={replay.idx <= 0} onClick={() => setReplay({ ...replay, idx: replay.idx - 1 })}>
                ‹ Back
              </Button>
              <Button size="sm" variant="secondary" disabled={replay.idx >= replay.fens.length - 1} onClick={() => setReplay({ ...replay, idx: replay.idx + 1 })}>
                Next ›
              </Button>
              <span className="text-muted">
                Move {replay.idx}/{replay.fens.length - 1}
              </span>
            </div>
          )}
        </div>
        {puzzle.url && (
          <p className="text-xs text-faint">
            Puzzle {puzzle.id} from the Lichess puzzle database (CC0).{' '}
            <a className="underline hover:text-muted" href={puzzle.url} target="_blank" rel="noopener noreferrer">
              Source game ↗
            </a>
          </p>
        )}
        {aside}
      </div>
    </div>
  );
}

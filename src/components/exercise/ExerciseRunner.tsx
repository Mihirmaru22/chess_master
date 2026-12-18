import { useEffect, useMemo, useRef, useState } from 'react';
import { Chess } from 'chess.js';
import { CheckCircle2, Lightbulb, Loader2, XCircle, Eye } from 'lucide-react';
import type { ChoiceExercise, Exercise, MoveExercise, SquaresExercise, PuzzleExercise, Puzzle } from '../../content/types';
import { ChessBoard, type BoardMove } from '../board/ChessBoard';
import { Button } from '../ui/button';
import { checkMoveStatic, checkSquares, mainAnswer, sanEquals } from '../../learning/exercise';
import { verifyWithEngine, puzzleForExercise } from '../../services/exerciseCheck';
import { loadPuzzles } from '../../content/puzzles';
import { PuzzleBoard } from './PuzzleBoard';
import { cn } from '../../lib/utils';

export interface ExerciseResult {
  /** Solved on the first try without hints. */
  firstTry: boolean;
  solved: boolean;
  attempts: number;
  hintsUsed: number;
  /** For move exercises: the first move the user played. */
  firstMove?: string;
}

type Feedback = { tone: 'ok' | 'bad' | 'info'; text: string } | null;

function FeedbackLine({ fb }: { fb: Feedback }) {
  if (!fb) return null;
  const Icon = fb.tone === 'ok' ? CheckCircle2 : fb.tone === 'bad' ? XCircle : Lightbulb;
  return (
    <p className={cn('flex items-start gap-2 text-sm animate-fade', fb.tone === 'ok' ? 'text-ok' : fb.tone === 'bad' ? 'text-bad' : 'text-info')} data-testid="exercise-feedback">
      <Icon className="mt-0.5 size-4 shrink-0" />
      <span>{fb.text}</span>
    </p>
  );
}

function Hints({ hints, used, onUse, disabled }: { hints: string[]; used: number; onUse: () => void; disabled?: boolean }) {
  return (
    <div className="space-y-2">
      {hints.slice(0, used).map((h, i) => (
        <p key={i} className="rounded-lg bg-info-soft px-3 py-2 text-sm text-info">
          <span className="font-medium">Hint {i + 1}:</span> {h}
        </p>
      ))}
      {used < hints.length && !disabled && (
        <Button size="sm" variant="outline" onClick={onUse} data-testid="exercise-hint">
          <Lightbulb /> {used === 0 ? 'Hint' : 'Another hint'}
        </Button>
      )}
    </div>
  );
}

/* ----------------------------- Move exercise ----------------------------- */

function MoveRunner({ ex, onDone, allowHints }: { ex: MoveExercise; onDone: (r: ExerciseResult) => void; allowHints: boolean }) {
  const [fen, setFen] = useState(ex.fen);
  const [step, setStep] = useState(0); // index into continuation for user's follow-up moves
  const [attempts, setAttempts] = useState(0);
  const [hints, setHints] = useState(0);
  const [fb, setFb] = useState<Feedback>(null);
  const [checking, setChecking] = useState(false);
  const [done, setDone] = useState(false);
  const [lastMove, setLastMove] = useState<{ from: string; to: string } | null>(null);
  const firstMove = useRef<string | undefined>(undefined);
  const orientation = ex.orientation ?? (new Chess(ex.fen).turn() === 'w' ? 'white' : 'black');

  useEffect(() => {
    setFen(ex.fen);
    setStep(0);
    setAttempts(0);
    setHints(0);
    setFb(null);
    setDone(false);
    setLastMove(null);
    firstMove.current = undefined;
  }, [ex]);

  const complete = (att: number) => {
    setDone(true);
    onDone({ firstTry: att === 1 && hints === 0, solved: true, attempts: att, hintsUsed: hints, ...(firstMove.current ? { firstMove: firstMove.current } : {}) });
  };

  const applyAndContinue = (san: string, from: string, to: string, att: number) => {
    const c = new Chess(fen);
    c.move(san);
    setLastMove({ from, to });
    const cont = ex.continuation ?? [];
    if (step < cont.length) {
      // Opponent reply from the authored continuation.
      const reply = cont[step]!;
      const mv = c.move(reply);
      setFen(c.fen());
      setLastMove({ from: mv.from, to: mv.to });
      if (step + 1 >= cont.length) {
        setFb({ tone: 'ok', text: `Correct. ${reply} was forced.` });
        complete(att);
      } else {
        setStep(step + 1);
        setFb({ tone: 'ok', text: `Correct. After ${reply}, continue.` });
      }
    } else {
      setFen(c.fen());
      setFb({ tone: 'ok', text: ex.explanation });
      complete(att);
    }
  };

  const onMove = (m: BoardMove) => {
    if (done || checking) return false;
    const c = new Chess(fen);
    let mv;
    try {
      mv = c.move(m);
    } catch {
      return false;
    }
    const san = mv.san;
    const att = attempts + 1;
    setAttempts(att);
    if (!firstMove.current) firstMove.current = san;

    // Follow-up moves in a multi-move solution must match the authored line.
    if (step > 0) {
      const expected = (ex.continuation ?? [])[step];
      const isMateFinish = c.isCheckmate();
      if ((expected && sanEquals(expected, san)) || isMateFinish) {
        setStep(step + 1);
        setFen(c.fen());
        setLastMove({ from: mv.from, to: mv.to });
        const next = (ex.continuation ?? [])[step + 1];
        if (next && !isMateFinish) {
          const r = c.move(next);
          setFen(c.fen());
          setLastMove({ from: r.from, to: r.to });
          setStep(step + 2);
          setFb({ tone: 'ok', text: `Correct. ${next}; keep going.` });
        } else {
          setFb({ tone: 'ok', text: ex.explanation });
          complete(att);
        }
        return true;
      }
      setFb({ tone: 'bad', text: `${san} is not the continuation here. Try again.` });
      return false;
    }

    const verdict = checkMoveStatic(ex.accept, fen, san);
    if (verdict === 'correct') {
      applyAndContinue(san, mv.from, mv.to, att);
      return true;
    }
    if (verdict === 'incorrect') {
      setFb({ tone: 'bad', text: ex.wrongMoveFeedback?.[san.replace(/[+#]/g, '')] ?? ex.wrongMoveFeedback?.[san] ?? `${san} is not right. Look again${ex.hints.length ? ' — a hint may help' : ''}.` });
      return false;
    }
    // Not in the offline list: ask the local engine.
    if (ex.accept.kind !== 'engine') return false;
    setChecking(true);
    setFb({ tone: 'info', text: `Checking ${san} with Stockfish…` });
    verifyWithEngine(fen, san, ex.accept.tolerance)
      .then((v) => {
        if (v.accepted) {
          applyAndContinue(san, mv.from, mv.to, att);
          setFb({ tone: 'ok', text: `${san} also works (engine: ${v.played}, best ${v.best}). ${ex.explanation}` });
        } else setFb({ tone: 'bad', text: ex.wrongMoveFeedback?.[san] ?? `${san} is weaker (engine: ${v.played} vs ${v.best} for the best move). Try again.` });
      })
      .catch(() => setFb({ tone: 'bad', text: `${san} is not in the answer list, and the engine is unavailable to check alternatives. Try another move.` }))
      .finally(() => setChecking(false));
    return false;
  };

  const showSolution = () => {
    const ans = mainAnswer(ex);
    setFb({ tone: 'info', text: `${ans ? `Solution: ${ans}. ` : ''}${ex.explanation}` });
    setDone(true);
    onDone({ firstTry: false, solved: false, attempts, hintsUsed: hints, ...(firstMove.current ? { firstMove: firstMove.current } : {}) });
  };

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,520px)_1fr]">
      <ChessBoard id="exercise-board" fen={fen} orientation={orientation} movable={done ? false : new Chess(fen).turn()} onMove={onMove} lastMove={lastMove} annotation={ex.annotation} />
      <div className="space-y-4">
        <p className="text-base text-fg">{ex.prompt}</p>
        {checking && (
          <p className="flex items-center gap-2 text-sm text-muted">
            <Loader2 className="size-4 animate-spin" /> Verifying with the engine…
          </p>
        )}
        <FeedbackLine fb={fb} />
        {!done && allowHints && <Hints hints={ex.hints} used={hints} onUse={() => setHints((h) => h + 1)} />}
        {!done && attempts >= 2 && (
          <Button size="sm" variant="ghost" onClick={showSolution}>
            <Eye /> Show solution
          </Button>
        )}
      </div>
    </div>
  );
}

/* ---------------------------- Squares exercise --------------------------- */

function SquaresRunner({ ex, onDone, allowHints }: { ex: SquaresExercise; onDone: (r: ExerciseResult) => void; allowHints: boolean }) {
  const [sel, setSel] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [hints, setHints] = useState(0);
  const [fb, setFb] = useState<Feedback>(null);
  const [done, setDone] = useState(false);
  useEffect(() => {
    setSel([]);
    setAttempts(0);
    setHints(0);
    setFb(null);
    setDone(false);
  }, [ex]);
  const toggle = (s: string) => !done && setSel((x) => (x.includes(s) ? x.filter((y) => y !== s) : [...x, s]));
  const check = () => {
    const att = attempts + 1;
    setAttempts(att);
    const r = checkSquares(ex, sel);
    if (r.correct) {
      setFb({ tone: 'ok', text: ex.explanation });
      setDone(true);
      onDone({ firstTry: att === 1 && hints === 0, solved: true, attempts: att, hintsUsed: hints });
    } else {
      const parts = [];
      if (r.missing.length) parts.push(`${r.missing.length} square${r.missing.length > 1 ? 's are' : ' is'} missing`);
      if (r.wrong.length) parts.push(`${r.wrong.join(', ')} ${r.wrong.length > 1 ? 'are' : 'is'} not correct`);
      setFb({ tone: 'bad', text: `Not quite: ${parts.join('; ')}.` });
    }
  };
  const reveal = () => {
    setSel(ex.answer);
    setDone(true);
    setFb({ tone: 'info', text: `Answer: ${ex.answer.join(', ')}. ${ex.explanation}` });
    onDone({ firstTry: false, solved: false, attempts, hintsUsed: hints });
  };
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,520px)_1fr]">
      <ChessBoard id="exercise-board" fen={ex.fen} orientation={ex.orientation ?? 'white'} selectMode selectedSquares={sel} onSquareSelect={toggle} />
      <div className="space-y-4">
        <p className="text-base text-fg">{ex.prompt}</p>
        <p className="text-sm text-muted">
          Selected: <span className="font-mono text-fg">{sel.length ? [...sel].sort().join(', ') : '—'}</span>
        </p>
        <FeedbackLine fb={fb} />
        {!done && (
          <div className="flex flex-wrap gap-2">
            <Button variant="primary" onClick={check} disabled={sel.length === 0} data-testid="squares-check">
              Check
            </Button>
            {sel.length > 0 && (
              <Button variant="ghost" onClick={() => setSel([])}>
                Clear
              </Button>
            )}
            {attempts >= 2 && (
              <Button variant="ghost" onClick={reveal}>
                <Eye /> Show answer
              </Button>
            )}
          </div>
        )}
        {!done && allowHints && <Hints hints={ex.hints} used={hints} onUse={() => setHints((h) => h + 1)} />}
      </div>
    </div>
  );
}

/* ----------------------------- Choice exercise --------------------------- */

export function ChoiceRunner({ ex, onDone, allowHints }: { ex: Pick<ChoiceExercise, 'id' | 'prompt' | 'options' | 'explanation' | 'fen' | 'hints' | 'orientation'>; onDone: (r: ExerciseResult & { choiceId: string }) => void; allowHints: boolean }) {
  const [picked, setPicked] = useState<string[]>([]);
  const [hints, setHints] = useState(0);
  const [done, setDone] = useState(false);
  useEffect(() => {
    setPicked([]);
    setHints(0);
    setDone(false);
  }, [ex]);
  const choose = (id: string) => {
    if (done || picked.includes(id)) return;
    const next = [...picked, id];
    setPicked(next);
    const opt = ex.options.find((o) => o.id === id)!;
    if (opt.correct) {
      setDone(true);
      onDone({ firstTry: next.length === 1 && hints === 0, solved: true, attempts: next.length, hintsUsed: hints, choiceId: picked[0] ?? id });
    }
  };
  const last = picked.length ? ex.options.find((o) => o.id === picked[picked.length - 1]) : undefined;
  const body = (
    <div className="space-y-3">
      <p className="text-base text-fg">{ex.prompt}</p>
      <div className="grid gap-2" role="group" aria-label="Answer options">
        {ex.options.map((o) => {
          const isPicked = picked.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              onClick={() => choose(o.id)}
              disabled={done && !isPicked}
              data-testid={`choice-${o.id}`}
              className={cn(
                'rounded-lg border px-4 py-2.5 text-left text-sm transition-colors',
                isPicked && o.correct && 'border-ok bg-ok-soft text-fg',
                isPicked && !o.correct && 'border-bad/60 bg-bad-soft text-muted line-through decoration-bad/40',
                !isPicked && 'border-line bg-surface-2 text-fg hover:border-gold/60',
              )}
            >
              {o.text}
            </button>
          );
        })}
      </div>
      {last && <FeedbackLine fb={{ tone: last.correct ? 'ok' : 'bad', text: last.feedback }} />}
      {done && ex.explanation && <p className="text-sm text-muted">{ex.explanation}</p>}
      {!done && allowHints && ex.hints && <Hints hints={ex.hints} used={hints} onUse={() => setHints((h) => h + 1)} />}
    </div>
  );
  if (!ex.fen) return body;
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,520px)_1fr]">
      <ChessBoard id="exercise-board" fen={ex.fen} orientation={ex.orientation ?? 'white'} />
      {body}
    </div>
  );
}

/* ----------------------------- Puzzle exercise --------------------------- */

function PuzzleRunner({ ex, onDone }: { ex: PuzzleExercise; onDone: (r: ExerciseResult) => void }) {
  const [puzzle, setPuzzle] = useState<Puzzle | null | 'error'>(null);
  useEffect(() => {
    let live = true;
    loadPuzzles()
      .then((all) => live && setPuzzle(puzzleForExercise(all, ex.theme, ex.ratingMax, ex.pick) ?? 'error'))
      .catch(() => live && setPuzzle('error'));
    return () => {
      live = false;
    };
  }, [ex]);
  if (puzzle === null) return <p className="text-sm text-muted">Loading puzzle…</p>;
  if (puzzle === 'error') return <p className="text-sm text-bad">The bundled puzzle set could not be loaded, so this exercise cannot be shown.</p>;
  return (
    <div className="space-y-3">
      <p className="text-base text-fg">{ex.prompt}</p>
      <PuzzleBoard
        puzzle={puzzle}
        boardId="exercise-board"
        onFinish={(o) => onDone({ firstTry: o.clean, solved: o.solved, attempts: o.mistakes + (o.solved ? 1 : 0), hintsUsed: o.hintsUsed, ...(o.attemptedMoves[0] ? { firstMove: o.attemptedMoves[0] } : {}) })}
      />
      <p className="text-sm text-muted">{ex.explanation}</p>
    </div>
  );
}

/** Renders any exercise kind and reports one result when it is finished. */
export function ExerciseRunner({ exercise, onDone, allowHints = true }: { exercise: Exercise; onDone: (r: ExerciseResult) => void; allowHints?: boolean }) {
  const key = useMemo(() => exercise.id, [exercise]);
  switch (exercise.kind) {
    case 'move':
      return <MoveRunner key={key} ex={exercise} onDone={onDone} allowHints={allowHints} />;
    case 'squares':
      return <SquaresRunner key={key} ex={exercise} onDone={onDone} allowHints={allowHints} />;
    case 'choice':
      return <ChoiceRunner key={key} ex={exercise} onDone={onDone} allowHints={allowHints} />;
    case 'puzzle':
      return <PuzzleRunner key={key} ex={exercise} onDone={onDone} />;
  }
}

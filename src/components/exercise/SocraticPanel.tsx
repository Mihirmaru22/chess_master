import { useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { Brain, CheckCircle2, ChevronRight, XCircle } from 'lucide-react';
import { SOCRATIC_TREES } from '../../content/socratic';
import { buildSocraticQuestions, gradeSet, type SocraticQuestion } from '../../learning/socratic';
import { ChessBoard, type BoardMove } from '../board/ChessBoard';
import { Button } from '../ui/button';
import { Textarea } from '../ui/misc';
import { completeSocratic, gradeCandidate, saveSocraticAnswer } from '../../services/socratic';
import type { Acceptance } from '../../content/types';
import { cn } from '../../lib/utils';

/**
 * Walks the student through a pre-authored question tree for one position.
 * Every answer is stored (with a thinking-error tag when wrong).
 */
export function SocraticPanel({
  treeId,
  fen,
  context,
  acceptance,
  orientation,
  onComplete,
}: {
  treeId: string;
  fen: string;
  /** Where the position came from (lesson id, game id…), saved with answers. */
  context: string;
  acceptance?: Acceptance;
  orientation?: 'white' | 'black';
  onComplete?: () => void;
}) {
  const tree = SOCRATIC_TREES[treeId];
  const questions = useMemo(() => (tree ? buildSocraticQuestions(tree, fen) : []), [tree, fen]);
  const [idx, setIdx] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [result, setResult] = useState<{ correct: boolean; text: string } | null>(null);
  const [selection, setSelection] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [finished, setFinished] = useState(false);
  const turn = new Chess(fen).turn();

  if (!tree) return null;
  const q: SocraticQuestion | undefined = questions[idx];

  const record = async (answerId: string, correct: boolean, feedback: string, errorTag?: string) => {
    setAnswered(true);
    setResult({ correct, text: feedback });
    if (correct) setCorrectCount((c) => c + 1);
    await saveSocraticAnswer({ treeId, questionId: q!.stepId, answerId, correct, ...(errorTag ? { errorTag } : {}), context });
  };

  const next = async () => {
    setAnswered(false);
    setResult(null);
    setSelection([]);
    setText('');
    if (idx + 1 >= questions.length) {
      setFinished(true);
      await completeSocratic(treeId, context, correctCount, questions.length);
      onComplete?.();
    } else setIdx(idx + 1);
  };

  const onCandidate = (m: BoardMove) => {
    if (answered || busy) return false;
    const c = new Chess(fen);
    let san: string;
    try {
      san = c.move(m).san;
    } catch {
      return false;
    }
    setBusy(true);
    void gradeCandidate(fen, san, acceptance)
      .then((g) => record(san, g.correct, g.feedback, g.correct ? undefined : 'wrong-candidate'))
      .finally(() => setBusy(false));
    return false;
  };

  if (finished) {
    return (
      <div className="rounded-xl border border-line bg-surface p-5" data-testid="socratic-panel">
        <div className="flex items-center gap-2 text-gold">
          <Brain className="size-4" />
          <span className="text-sm font-medium">{tree.title}</span>
        </div>
        <p className="mt-2 text-sm text-fg">
          Routine complete: {correctCount}/{questions.length} answered well. Your answers are saved so recurring thinking errors show up in Analytics.
        </p>
      </div>
    );
  }
  if (!q) return null;

  const needsBoard = q.kind === 'squares' || q.kind === 'candidate';

  return (
    <div className="rounded-xl border border-line bg-surface p-5" data-testid="socratic-panel">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-gold">
          <Brain className="size-4" />
          <span className="text-sm font-medium">{tree.title}</span>
        </div>
        <span className="text-xs text-faint">
          Question {idx + 1} of {questions.length}
        </span>
      </div>
      {idx === 0 && <p className="mt-1 text-xs text-muted">{tree.intro}</p>}
      <div className={cn('mt-4 grid gap-5', needsBoard && 'lg:grid-cols-[minmax(0,420px)_1fr]')}>
        {needsBoard && (
          <ChessBoard
            id="socratic-board"
            fen={fen}
            orientation={orientation ?? (turn === 'w' ? 'white' : 'black')}
            selectMode={q.kind === 'squares'}
            selectedSquares={selection}
            onSquareSelect={(s) => !answered && setSelection((x) => (x.includes(s) ? x.filter((y) => y !== s) : [...x, s]))}
            movable={q.kind === 'candidate' && !answered ? turn : false}
            onMove={onCandidate}
          />
        )}
        <div className="space-y-3">
          <p className="font-display text-lg text-fg">{q.question}</p>

          {q.kind === 'choice' && (
            <div className="grid gap-2">
              {q.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  disabled={answered}
                  onClick={() => record(o.id, o.correct, o.feedback, o.errorTag)}
                  className="rounded-lg border border-line bg-surface-2 px-4 py-2.5 text-left text-sm text-fg hover:border-gold/60 disabled:opacity-60"
                >
                  {o.text}
                </button>
              ))}
            </div>
          )}

          {q.kind === 'multi' && (
            <>
              <div className="flex flex-wrap gap-2">
                {q.options.map((o) => {
                  const on = selection.includes(o);
                  return (
                    <button
                      key={o}
                      type="button"
                      disabled={answered}
                      aria-pressed={on}
                      onClick={() => setSelection((x) => (on ? x.filter((y) => y !== o) : [...x, o]))}
                      className={cn('rounded-md border px-2.5 py-1 font-mono text-sm', on ? 'border-gold bg-gold-soft text-fg' : 'border-line bg-surface-2 text-muted hover:text-fg')}
                    >
                      {o}
                    </button>
                  );
                })}
              </div>
              {!answered && (
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="primary"
                    onClick={() => {
                      const g = gradeSet(q.answer, selection);
                      void record(selection.join(',') || 'none', g.correct, g.correct ? `Correct. ${q.explanation}` : `${g.missed.length ? `Missed: ${g.missed.join(', ')}. ` : ''}${g.extra.length ? `Not ${q.missTag === 'missed-check' ? 'checks' : 'captures'}: ${g.extra.join(', ')}. ` : ''}${q.explanation}`, g.correct ? undefined : q.missTag);
                    }}
                  >
                    Check
                  </Button>
                  {q.answer.length === 0 && selection.length === 0 && <span className="self-center text-xs text-muted">Nothing to select? Press Check with no selection.</span>}
                </div>
              )}
            </>
          )}

          {q.kind === 'squares' && !answered && (
            <div className="flex flex-wrap gap-2">
              <Button
                size="sm"
                variant="primary"
                onClick={() => {
                  const g = gradeSet(q.answer, selection);
                  void record(selection.join(',') || 'none', g.correct, g.correct ? `Correct. ${q.explanation}` : q.explanation, g.correct ? undefined : g.missed.length ? q.missTag : q.extraTag);
                }}
              >
                {selection.length ? 'Check' : 'None'}
              </Button>
              <span className="self-center text-xs text-muted">Click squares on the board.</span>
            </div>
          )}

          {q.kind === 'candidate' && !answered && <p className="text-sm text-muted">{busy ? 'Checking your candidate…' : 'Play your candidate move on the board.'}</p>}

          {q.kind === 'reflection' && !answered && (
            <>
              <Textarea rows={3} value={text} onChange={(e) => setText(e.target.value.slice(0, 500))} placeholder={q.placeholder} aria-label={q.question} />
              <Button size="sm" variant="primary" disabled={text.trim().length < 3} onClick={() => record(text.trim(), true, 'Saved. Compare your idea with the solution after the challenge.')}>
                Save reflection
              </Button>
            </>
          )}

          {result && (
            <p className={cn('flex items-start gap-2 text-sm', result.correct ? 'text-ok' : 'text-bad')}>
              {result.correct ? <CheckCircle2 className="mt-0.5 size-4 shrink-0" /> : <XCircle className="mt-0.5 size-4 shrink-0" />}
              {result.text}
            </p>
          )}
          {answered && (
            <Button size="sm" variant="secondary" onClick={next} data-testid="socratic-next">
              {idx + 1 >= questions.length ? 'Finish' : 'Next question'} <ChevronRight />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { ArrowLeft, ArrowRight, Brain, CheckCircle2, Repeat, Sparkles } from 'lucide-react';
import { lessonById, lessonUnlocked, orderedLessons } from '../services/curriculum';
import { lessonProgressMap } from '../services/stats';
import { completeLesson, saveLessonStep, startLesson, type LessonCompletion } from '../services/lessons';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { DemoBoard, ExploreBoard } from '../components/board/DemoBoard';
import { ExerciseRunner, ChoiceRunner, type ExerciseResult } from '../components/exercise/ExerciseRunner';
import { SocraticPanel } from '../components/exercise/SocraticPanel';
import { ChessBoard } from '../components/board/ChessBoard';
import { Button, LinkButton } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/misc';
import { cn } from '../lib/utils';
import type { MoveExercise } from '../content/types';

const STEPS = ['Objective', 'Demonstration', 'Explore', 'Guided exercise', 'Challenge', 'Solution', 'Knowledge check', 'Complete'] as const;

export default function LessonPlayer() {
  const { lessonId = '' } = useParams();
  const navigate = useNavigate();
  const lesson = lessonById(lessonId);
  const progress = useLiveQuery(() => lessonProgressMap(), []);
  const [step, setStep] = useState(0);
  const [guided, setGuided] = useState<ExerciseResult | null>(null);
  const [challenge, setChallenge] = useState<ExerciseResult | null>(null);
  const [thinkFirst, setThinkFirst] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizFirstTry, setQuizFirstTry] = useState<boolean[]>([]);
  const [quizDone, setQuizDone] = useState(false);
  const [completion, setCompletion] = useState<LessonCompletion | null>(null);
  const [saving, setSaving] = useState(false);
  useTrainingTimer('lesson', Boolean(lesson));

  useEffect(() => {
    if (lesson) void startLesson(lesson.id);
    setStep(0);
    setGuided(null);
    setChallenge(null);
    setThinkFirst(false);
    setQuizIdx(0);
    setQuizFirstTry([]);
    setQuizDone(false);
    setCompletion(null);
  }, [lesson]);

  useEffect(() => {
    if (lesson) void saveLessonStep(lesson.id, step);
    window.scrollTo?.({ top: 0, behavior: 'smooth' });
  }, [lesson, step]);

  const nextLesson = useMemo(() => {
    if (!lesson) return null;
    const all = orderedLessons();
    return all[all.findIndex((l) => l.id === lesson.id) + 1] ?? null;
  }, [lesson]);

  if (!lesson) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted">Lesson not found.</p>
        <LinkButton to="/learn" className="mt-4">
          Back to the learning path
        </LinkButton>
      </div>
    );
  }
  if (progress && !lessonUnlocked(lesson.id, progress)) {
    return (
      <div className="py-16 text-center">
        <p className="text-muted">This lesson unlocks after you complete the previous one.</p>
        <LinkButton to="/learn" className="mt-4">
          Back to the learning path
        </LinkButton>
      </div>
    );
  }

  const canNext =
    (step === 3 && guided !== null) || (step === 4 && challenge !== null) || (step === 6 && quizDone) || step === 0 || step === 1 || step === 2 || step === 5;

  const finish = async () => {
    setSaving(true);
    const items = [guided?.firstTry ?? false, challenge?.firstTry ?? false, ...quizFirstTry];
    const accuracy = items.filter(Boolean).length / items.length;
    const attempts = (guided?.attempts ?? 0) + (challenge?.attempts ?? 0);
    const c = await completeLesson(lesson, accuracy, attempts);
    setCompletion(c);
    setSaving(false);
    setStep(7);
  };

  const quiz = lesson.quiz[quizIdx];
  const challengeFen = 'fen' in lesson.challenge && lesson.challenge.fen ? lesson.challenge.fen : null;

  return (
    <div>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <Link to="/learn" className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-fg">
          <ArrowLeft className="size-4" /> Learning path
        </Link>
        <Badge tone="gold">
          Phase {lesson.phase} · Lesson {lesson.order + 1} · ~{lesson.estimatedMinutes} min
        </Badge>
      </div>
      <h1 className="font-display text-3xl font-medium tracking-tight">{lesson.title}</h1>

      {/* Step indicator */}
      <ol className="mt-5 flex flex-wrap gap-1.5" aria-label="Lesson steps">
        {STEPS.map((s, i) => (
          <li key={s}>
            <button
              type="button"
              disabled={i > step}
              onClick={() => i < step && i < 7 && setStep(i)}
              className={cn(
                'rounded-full px-3 py-1 text-xs transition-colors',
                i === step ? 'bg-gold text-on-gold' : i < step ? 'bg-surface-3 text-fg hover:bg-line-strong' : 'bg-surface text-faint',
              )}
              aria-current={i === step ? 'step' : undefined}
            >
              {i + 1}. {s}
            </button>
          </li>
        ))}
      </ol>

      <Card className="mt-6 p-6 animate-fade" key={step}>
        {step === 0 && (
          <div className="max-w-3xl">
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Objective</div>
            <p className="mt-2 font-display text-xl leading-snug">{lesson.objective}</p>
            <div className="mt-6 space-y-3 text-[15px] leading-relaxed text-fg/90">
              {lesson.explanation.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        )}
        {step === 1 && <DemoBoard demo={lesson.demo} />}
        {step === 2 && <ExploreBoard fen={lesson.explore.fen} prompt={lesson.explore.prompt} {...(lesson.explore.annotation ? { annotation: lesson.explore.annotation } : {})} {...(lesson.explore.orientation ? { orientation: lesson.explore.orientation } : {})} />}
        {step === 3 && (
          <div>
            <div className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-gold">Guided exercise · hints available</div>
            <ExerciseRunner exercise={lesson.guided} onDone={setGuided} />
          </div>
        )}
        {step === 4 && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Independent challenge</div>
              {lesson.socraticTree && challengeFen && !challenge && (
                <Button size="sm" variant={thinkFirst ? 'secondary' : 'outline'} onClick={() => setThinkFirst((t) => !t)}>
                  <Brain /> {thinkFirst ? 'Hide thinking questions' : 'Think it through first'}
                </Button>
              )}
            </div>
            {thinkFirst && lesson.socraticTree && challengeFen && (
              <SocraticPanel treeId={lesson.socraticTree} fen={challengeFen} context={`lesson:${lesson.id}`} {...(lesson.challenge.kind === 'move' ? { acceptance: (lesson.challenge as MoveExercise).accept } : {})} />
            )}
            <ExerciseRunner exercise={lesson.challenge} onDone={setChallenge} />
          </div>
        )}
        {step === 5 && (
          <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_1fr]">
            {challengeFen ? <ChessBoard id="solution-board" fen={challengeFen} orientation={lesson.challenge.kind !== 'puzzle' && lesson.challenge.orientation ? lesson.challenge.orientation : 'white'} /> : <div />}
            <div>
              <div className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Solution explained</div>
              <p className="mt-2 text-[15px] leading-relaxed">{lesson.solutionExplanation}</p>
              {challenge && (
                <p className={cn('mt-4 flex items-center gap-2 text-sm', challenge.firstTry ? 'text-ok' : 'text-muted')}>
                  <CheckCircle2 className="size-4" />
                  {challenge.firstTry ? 'You solved the challenge on the first try.' : challenge.solved ? `Solved after ${challenge.attempts} attempt${challenge.attempts === 1 ? '' : 's'}${challenge.hintsUsed ? ' with hints' : ''}.` : 'You saw the solution — this position will come back in your reviews.'}
                </p>
              )}
            </div>
          </div>
        )}
        {step === 6 && quiz && (
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center justify-between text-xs">
              <span className="font-medium uppercase tracking-[0.18em] text-gold">Knowledge check</span>
              <span className="text-muted">
                Question {quizIdx + 1} of {lesson.quiz.length}
              </span>
            </div>
            <ChoiceRunner
              key={quiz.id}
              ex={{ id: quiz.id, prompt: quiz.question, options: quiz.options, explanation: '', ...(quiz.fen ? { fen: quiz.fen } : {}) }}
              allowHints={false}
              onDone={(r) => {
                const all = [...quizFirstTry, r.firstTry];
                setQuizFirstTry(all);
                if (quizIdx + 1 >= lesson.quiz.length) setQuizDone(true);
              }}
            />
            {quizFirstTry.length === quizIdx + 1 && quizIdx + 1 < lesson.quiz.length && (
              <Button className="mt-4" onClick={() => setQuizIdx(quizIdx + 1)}>
                Next question <ArrowRight />
              </Button>
            )}
          </div>
        )}
        {step === 7 && completion && (
          <div className="max-w-3xl" data-testid="lesson-complete">
            <div className="flex items-center gap-3">
              <div className="flex size-11 items-center justify-center rounded-full bg-ok-soft text-ok">
                <CheckCircle2 className="size-6" />
              </div>
              <div>
                <h2 className="font-display text-2xl">Lesson complete</h2>
                <p className="text-sm text-muted">
                  {completion.firstCompletion ? 'Recorded in your learning path.' : 'Repeat completion recorded.'}
                  {completion.xp > 0 && (
                    <span className="ml-2 inline-flex items-center gap-1 text-gold">
                      <Sparkles className="size-3.5" />+{completion.xp} XP
                    </span>
                  )}
                </p>
              </div>
            </div>
            <div className="mt-6 rounded-lg border border-line bg-surface-2 p-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Repeat className="size-4 text-gold" /> Related review cards
              </div>
              {completion.cardsAdded.length > 0 ? (
                <>
                  <p className="mt-1 text-sm text-muted">These positions were added to your spaced-repetition queue and will come back tomorrow, then at growing intervals.</p>
                  <ul className="mt-3 space-y-1 text-sm">
                    {completion.cardsAdded.map((c) => (
                      <li key={c.fen} className="text-fg">
                        · {c.prompt}
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="mt-1 text-sm text-muted">{completion.firstCompletion ? 'This lesson has no position cards; its themes appear in your puzzle missions instead.' : 'Cards for this lesson were added on your first completion, so their schedule is unchanged.'}</p>
              )}
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {nextLesson ? (
                <Button variant="primary" onClick={() => navigate(`/learn/${nextLesson.id}`)} data-testid="next-lesson">
                  Next: {nextLesson.title} <ArrowRight />
                </Button>
              ) : (
                <LinkButton to="/learn" variant="primary">
                  Curriculum complete — back to the path
                </LinkButton>
              )}
              <LinkButton to="/" variant="ghost">
                Dashboard
              </LinkButton>
            </div>
          </div>
        )}
      </Card>

      {step < 7 && (
        <div className="mt-5 flex justify-between">
          <Button variant="ghost" disabled={step === 0} onClick={() => setStep(step - 1)}>
            <ArrowLeft /> Back
          </Button>
          {step < 6 ? (
            <Button variant="primary" disabled={!canNext} onClick={() => setStep(step + 1)} data-testid="lesson-next">
              {step === 3 && !guided ? 'Solve the exercise to continue' : step === 4 && !challenge ? 'Solve the challenge to continue' : 'Continue'} <ArrowRight />
            </Button>
          ) : (
            <Button variant="primary" disabled={!quizDone || saving} onClick={finish} data-testid="lesson-finish">
              Complete lesson <CheckCircle2 />
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

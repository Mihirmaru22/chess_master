import { Link } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import { CheckCircle2, Circle, Clock, Lock, PlayCircle } from 'lucide-react';
import { LESSONS, PHASES } from '../content/curriculum';
import { lessonProgressMap } from '../services/stats';
import { currentPhase, isCompleted, lessonUnlocked } from '../services/curriculum';
import { phaseReadiness } from '../services/readiness';
import { PageHeader, Badge, Progress } from '../components/ui/misc';
import { cn } from '../lib/utils';

export default function LearningPath() {
  const data = useLiveQuery(async () => {
    const progress = await lessonProgressMap();
    const phase = currentPhase(progress);
    const readiness = await phaseReadiness(phase);
    return { progress, phase, readiness };
  }, []);
  if (!data) return null;
  const { progress, phase, readiness } = data;

  return (
    <div>
      <PageHeader
        eyebrow="Fixed, sequential curriculum"
        title="Learning Path"
        subtitle="Five phases from the rules to 1500-level play. Each lesson unlocks the next; every lesson has a demonstration, guided practice, an independent challenge and a knowledge check."
      />
      <div className="space-y-8">
        {PHASES.map((p) => {
          const lessons = LESSONS.filter((l) => l.phase === p.phase);
          const done = lessons.filter((l) => isCompleted(progress.get(l.id))).length;
          const isCurrent = p.phase === phase;
          return (
            <section key={p.phase} className={cn('rounded-2xl border bg-surface p-6', isCurrent ? 'border-gold/40' : 'border-line')} aria-labelledby={`phase-${p.phase}`}>
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="font-display text-sm text-gold">Phase {p.phase}</span>
                    {isCurrent && <Badge tone="gold">Current</Badge>}
                    {done === lessons.length && <Badge tone="ok">Complete</Badge>}
                  </div>
                  <h2 id={`phase-${p.phase}`} className="mt-1 font-display text-2xl">
                    {p.title}
                  </h2>
                  <p className="mt-1 max-w-2xl text-sm text-muted">{p.subtitle}</p>
                </div>
                <div className="w-48">
                  <div className="flex justify-between text-xs text-muted">
                    <span>Lessons</span>
                    <span className="tabular-nums">
                      {done}/{lessons.length}
                    </span>
                  </div>
                  <Progress value={done} max={lessons.length} className="mt-1.5" tone={done === lessons.length ? 'ok' : 'gold'} label={`Phase ${p.phase} progress`} />
                </div>
              </div>

              {isCurrent && readiness.length > 0 && (
                <div className="mt-5 rounded-lg border border-line bg-surface-2 p-4">
                  <div className="text-xs font-medium uppercase tracking-wider text-faint">Ready for the next phase when</div>
                  <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                    {readiness.map((r) => (
                      <li key={r.label} className="flex items-center gap-2 text-sm">
                        {r.met ? <CheckCircle2 className="size-4 shrink-0 text-ok" /> : <Circle className="size-4 shrink-0 text-faint" />}
                        <span className={r.met ? 'text-fg' : 'text-muted'}>{r.label}</span>
                        <span className="ml-auto shrink-0 text-xs tabular-nums text-faint">{r.value === null ? 'no data yet' : `${r.value}${r.unit}`}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-2 text-xs text-faint">Lessons unlock in order regardless; these criteria tell you when your skills match the next phase.</p>
                </div>
              )}

              <ol className="mt-5 grid gap-2 md:grid-cols-2">
                {lessons.map((l, i) => {
                  const prog = progress.get(l.id);
                  const completed = isCompleted(prog);
                  const unlocked = lessonUnlocked(l.id, progress);
                  const inner = (
                    <>
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-xs tabular-nums text-muted">
                        {completed ? <CheckCircle2 className="size-4 text-ok" /> : unlocked ? <PlayCircle className="size-4 text-gold" /> : <Lock className="size-3.5 text-faint" />}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className={cn('truncate text-sm font-medium', unlocked ? 'text-fg' : 'text-faint')}>
                          {i + 1}. {l.title}
                        </div>
                        <div className="truncate text-xs text-muted">{l.objective}</div>
                      </div>
                      <div className="flex shrink-0 flex-col items-end gap-1 text-xs text-faint">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="size-3" />
                          {l.estimatedMinutes}m
                        </span>
                        {prog?.testedOut ? <span>reviewed</span> : completed ? <span>{Math.round(prog!.accuracy * 100)}%</span> : prog?.status === 'in-progress' ? <span className="text-gold">in progress</span> : null}
                      </div>
                    </>
                  );
                  return (
                    <li key={l.id}>
                      {unlocked ? (
                        <Link to={`/learn/${l.id}`} className="flex items-center gap-3 rounded-lg border border-line bg-surface-2 px-3 py-2.5 transition-colors hover:border-gold/50" data-testid={`lesson-${l.id}`} data-status={completed ? 'completed' : unlocked ? 'unlocked' : 'locked'}>
                          {inner}
                        </Link>
                      ) : (
                        <div className="flex cursor-not-allowed items-center gap-3 rounded-lg border border-line/60 px-3 py-2.5 opacity-70" title="Complete the previous lesson first" aria-disabled>
                          {inner}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          );
        })}
      </div>
    </div>
  );
}


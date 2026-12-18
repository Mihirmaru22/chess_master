import { LESSONS, PHASES } from '../content/curriculum';
import type { Lesson, Phase } from '../content/types';
import type { LessonProgress } from '../db/types';

export function lessonById(id: string): Lesson | undefined {
  return LESSONS.find((l) => l.id === id);
}

/** The fixed learning order. */
export function orderedLessons(): Lesson[] {
  return [...LESSONS].sort((a, b) => a.phase - b.phase || a.order - b.order);
}

export function isCompleted(p: LessonProgress | undefined): boolean {
  return p?.status === 'completed';
}

/** A lesson is unlocked when every earlier lesson in the sequence is completed. */
export function lessonUnlocked(lessonId: string, progress: Map<string, LessonProgress>): boolean {
  for (const l of orderedLessons()) {
    if (l.id === lessonId) return true;
    if (!isCompleted(progress.get(l.id))) return false;
  }
  return false;
}

export function nextLesson(progress: Map<string, LessonProgress>): Lesson | null {
  return orderedLessons().find((l) => !isCompleted(progress.get(l.id))) ?? null;
}

/** Current phase = phase of the next lesson (or the last phase when finished). */
export function currentPhase(progress: Map<string, LessonProgress>): Phase {
  return nextLesson(progress)?.phase ?? 4;
}

/** Puzzle themes taught by completed lessons, plus the lesson in progress. */
export function unlockedThemes(progress: Map<string, LessonProgress>): string[] {
  const set = new Set<string>();
  const next = nextLesson(progress);
  for (const l of orderedLessons()) {
    if (isCompleted(progress.get(l.id)) || l.id === next?.id) for (const t of l.themes) set.add(t);
  }
  return [...set];
}

export function phaseCompletion(progress: Map<string, LessonProgress>): { phase: Phase; done: number; total: number }[] {
  return PHASES.map((p) => {
    const ls = LESSONS.filter((l) => l.phase === p.phase);
    return { phase: p.phase, done: ls.filter((l) => isCompleted(progress.get(l.id))).length, total: ls.length };
  });
}

import { Chess } from 'chess.js';
import { db } from '../db/schema';
import type { Lesson, MoveExercise } from '../content/types';
import { recordActivity } from './activity';
import { addReviewCard } from './reviews';
import { mainAnswer } from '../learning/exercise';
import { dateKey } from '../lib/dates';

export async function startLesson(lessonId: string, now = Date.now()) {
  const p = await db.lessonProgress.get(lessonId);
  if (!p) await db.lessonProgress.put({ lessonId, status: 'in-progress', step: 0, attempts: 0, accuracy: 0, startedAt: now, completions: 0 });
}

export async function saveLessonStep(lessonId: string, step: number) {
  const p = await db.lessonProgress.get(lessonId);
  if (p && step > p.step) await db.lessonProgress.update(lessonId, { step });
}

/** Position-based exercises of a lesson that make good review cards. */
function reviewableExercises(lesson: Lesson): MoveExercise[] {
  return [lesson.guided, lesson.challenge].filter((e): e is MoveExercise => e.kind === 'move');
}

export interface LessonCompletion {
  firstCompletion: boolean;
  cardsAdded: { fen: string; solution: string; prompt: string }[];
  xp: number;
}

/**
 * Record a finished lesson: progress row (completion record), XP (full on the
 * first completion, a small capped amount on repeats), mission progress and
 * the related spaced-repetition cards (added on the first completion only, so
 * repeating a lesson never resets their schedule).
 */
export async function completeLesson(lesson: Lesson, accuracy: number, attempts: number, now = Date.now()): Promise<LessonCompletion> {
  const prev = await db.lessonProgress.get(lesson.id);
  const firstCompletion = !prev || prev.status !== 'completed' || prev.testedOut === true;
  await db.lessonProgress.put({
    lessonId: lesson.id,
    status: 'completed',
    step: 9,
    attempts: (prev?.attempts ?? 0) + attempts,
    accuracy: Math.round(Math.max(accuracy, firstCompletion ? 0 : prev?.accuracy ?? 0) * 100) / 100,
    startedAt: prev?.startedAt ?? now,
    completedAt: now,
    completions: (prev?.completions ?? 0) + 1,
  });

  const cardsAdded: LessonCompletion['cardsAdded'] = [];
  if (firstCompletion) {
    for (const ex of reviewableExercises(lesson)) {
      const ans = mainAnswer(ex);
      if (!ans) continue;
      // A card needs a position where the answer is unambiguous; skip pure rules drills (start position etc.).
      if (new Chess(ex.fen).moves().length < 2) continue;
      try {
        await addReviewCard(
          { sourceType: 'lesson', sourceId: `${lesson.id}:${ex.id}`, fen: ex.fen, solution: ex.accept.kind === 'mate' ? [ans] : ex.accept.moves, category: 'lesson', explanation: ex.explanation, themes: lesson.themes, note: ex.prompt },
          now,
        );
        cardsAdded.push({ fen: ex.fen, solution: ans, prompt: ex.prompt });
      } catch {
        /* invalid card positions are skipped */
      }
    }
  }

  const outcome = await recordActivity(
    {
      xp: firstCompletion
        ? { source: 'lesson', refId: lesson.id, amount: 40 + Math.round(20 * accuracy), reason: `Lesson: ${lesson.title}` }
        : { source: 'lesson-repeat', refId: `${lesson.id}:${dateKey(now)}`, amount: 10, reason: `Lesson review: ${lesson.title}` },
      mission: { type: 'lesson', lessonId: lesson.id },
      score: accuracy,
    },
    now,
  );
  return { firstCompletion, cardsAdded, xp: outcome.xpGained };
}

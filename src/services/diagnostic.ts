import { db } from '../db/schema';
import { DIAGNOSTIC, scoreDiagnostic, type DiagnosticProfile } from '../content/diagnostic';
import { estimateStrength } from '../learning/rating';
import { LESSONS } from '../content/curriculum';
import { recordActivity } from './activity';
import type { UserProfile } from '../db/types';

export interface DiagnosticAnswer {
  questionId: string;
  correct: boolean;
}

/**
 * Store a completed diagnostic and derive the provisional profile. The
 * strength estimate is a wide range with an explicit confidence label —
 * never a single Elo number.
 */
export async function finishDiagnostic(
  profile: UserProfile,
  answers: DiagnosticAnswer[],
  opts: { platformRatings: { source: string; rating: number }[]; skipFoundations: boolean; now?: number },
): Promise<{ result: DiagnosticProfile; estimate: UserProfile['estimatedRating'] }> {
  const now = opts.now ?? Date.now();
  const result = scoreDiagnostic(answers);
  const est = estimateStrength({ diagnosticScore: result.overall, games: [], puzzleRating: null, puzzleAttempts: 0, platformRatings: opts.platformRatings });
  const estimate = est ? { low: est.low, high: est.high, confidence: est.confidence } : null;
  // A strong diagnostic gives a slightly better starting puzzle rating (still with a wide deviation).
  const puzzleRating = Math.round(700 + result.overall * 600);

  await db.transaction('rw', [db.profile, db.diagnosticResults, db.ratingSnapshots, db.lessonProgress], async () => {
    await db.diagnosticResults.add({
      completedAt: now,
      answers: answers.map((a) => ({ ...a, section: DIAGNOSTIC.find((d) => d.id === a.questionId)?.section ?? 'unknown' })),
      sectionScores: result.sectionScores,
    });
    if (estimate) await db.ratingSnapshots.add({ source: 'provisional', kind: 'provisional', date: now, rating: Math.round((estimate.low + estimate.high) / 2), low: estimate.low, high: estimate.high, note: `Diagnostic (${est!.basis.join(', ')})` });
    await db.profile.put({ ...profile, estimatedRating: estimate, diagnosticCompletedAt: now, onboardingComplete: true, puzzleRating, puzzleRatingDeviation: 300 });
    if (opts.skipFoundations && result.recommendation.canSkipFoundations) await markFoundationsReviewed(now);
  });
  await recordActivity({ xp: { source: 'assessment', refId: `diagnostic:${now}`, amount: 100, reason: 'Completed the diagnostic' } }, now);
  return { result, estimate };
}

/** Mark Phase 0 lessons as reviewed ("tested out") after a strong diagnostic. */
export async function markFoundationsReviewed(now = Date.now()) {
  await db.transaction('rw', db.lessonProgress, async () => {
    for (const l of LESSONS.filter((x) => x.phase === 0)) {
      const existing = await db.lessonProgress.get(l.id);
      if (!existing || existing.status !== 'completed')
        await db.lessonProgress.put({ lessonId: l.id, status: 'completed', step: 0, attempts: 0, accuracy: 1, startedAt: now, completedAt: now, completions: 1, testedOut: true });
    }
  });
}

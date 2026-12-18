import { db, PRIORITY_BY_CATEGORY } from '../db/schema';
import type { ReviewCard, ReviewCategory, ReviewRating, ReviewSource } from '../db/types';
import { newCardDefaults, schedule, sortDueCards } from '../learning/srs';
import { checkFen } from '../chess/validation';
import { sanToMove } from '../chess/game';
import { getSettings } from './settings';
import { recordActivity } from './activity';
import { XP_RULES } from '../learning/xp';

export interface NewCardInput {
  sourceType: ReviewSource;
  sourceId: string;
  fen: string;
  solution: string[];
  line?: string[];
  category: ReviewCategory;
  originalMove?: string;
  explanation: string;
  whyOriginalFailed?: string;
  themes?: string[];
  note?: string;
}

/**
 * Add a position to the review queue. Validates the FEN and that every
 * solution move is legal. If a card for the same position already exists, it
 * is made due again and escalated to "repeated-blunder" when the same mistake
 * comes back.
 */
export async function addReviewCard(input: NewCardInput, now = Date.now()): Promise<{ id: number; created: boolean }> {
  const fen = checkFen(input.fen);
  if (!fen.ok) throw new Error(`Cannot save this position: ${fen.error}`);
  const solution = input.solution.filter((s) => sanToMove(fen.value, s));
  if (solution.length === 0) throw new Error('Cannot save this position: the solution move is not legal.');
  const dedupeKey = `${fen.value.split(' ').slice(0, 4).join(' ')}|${solution[0]}`;
  const settings = await getSettings();
  return db.transaction('rw', db.reviewCards, async () => {
    const existing = await db.reviewCards.where('dedupeKey').equals(dedupeKey).first();
    if (existing?.id) {
      const repeated = input.sourceType === 'game' && (existing.sourceType === 'game' || existing.category === 'blunder' || existing.category === 'mistake');
      const category: ReviewCategory = repeated ? 'repeated-blunder' : existing.category;
      await db.reviewCards.update(existing.id, {
        nextReviewAt: Math.min(existing.nextReviewAt, now),
        category,
        priority: PRIORITY_BY_CATEGORY[category] ?? existing.priority,
        status: existing.status === 'suspended' ? 'learning' : existing.status,
      });
      return { id: existing.id, created: false };
    }
    const card: ReviewCard = {
      dedupeKey,
      sourceType: input.sourceType,
      sourceId: input.sourceId,
      fen: fen.value,
      solution,
      ...(input.line ? { line: input.line } : {}),
      category: input.category,
      ...(input.originalMove ? { originalMove: input.originalMove } : {}),
      explanation: input.explanation,
      ...(input.whyOriginalFailed ? { whyOriginalFailed: input.whyOriginalFailed } : {}),
      themes: input.themes ?? [],
      priority: PRIORITY_BY_CATEGORY[input.category] ?? 10,
      ...(input.note ? { note: input.note } : {}),
      ...newCardDefaults(now, settings.srs),
    };
    const id = await db.reviewCards.add(card);
    return { id, created: true };
  });
}

export async function dueCards(now = Date.now()): Promise<ReviewCard[]> {
  const cards = await db.reviewCards.where('nextReviewAt').belowOrEqual(now).filter((c) => c.status !== 'suspended').toArray();
  return sortDueCards(cards, now);
}

export async function dueCount(now = Date.now()): Promise<number> {
  return db.reviewCards.where('nextReviewAt').belowOrEqual(now).filter((c) => c.status !== 'suspended').count();
}

/** Check a board answer against the card. */
export function isCorrectAnswer(card: ReviewCard, playedSan: string): boolean {
  const played = sanToMove(card.fen, playedSan);
  if (!played) return false;
  if (card.solution.some((s) => sanToMove(card.fen, s)?.san === played.san)) return true;
  // Any checkmating move is correct when the answer is a mate.
  const main = sanToMove(card.fen, card.solution[0] ?? '');
  return Boolean(main?.san.endsWith('#') && played.san.endsWith('#'));
}

/** Grade a review and reschedule it. */
export async function answerReview(cardId: number, rating: ReviewRating, correct: boolean, playedMove?: string, now = Date.now()) {
  const settings = await getSettings();
  const card = await db.reviewCards.get(cardId);
  if (!card) throw new Error('Review card not found.');
  // A wrong move can never be scheduled as remembered.
  const effective: ReviewRating = correct ? rating : 'again';
  const s = schedule(card, effective, now, settings.srs);
  await db.transaction('rw', db.reviewCards, db.reviewLogs, async () => {
    await db.reviewCards.update(cardId, {
      ...s,
      lastReviewedAt: now,
      reviewCount: card.reviewCount + 1,
      correctCount: card.correctCount + (correct ? 1 : 0),
      incorrectCount: card.incorrectCount + (correct ? 0 : 1),
    });
    await db.reviewLogs.add({ cardId, reviewedAt: now, rating: effective, correct, intervalBefore: card.interval, intervalAfter: s.interval, ...(playedMove ? { playedMove } : {}) });
  });
  await recordActivity({
    xp: { source: 'review', refId: `${cardId}:${now}`, amount: correct ? XP_RULES.review.base : 2, reason: 'Spaced-repetition review' },
    mission: { type: 'reviews' },
  }, now);
  return s;
}

export async function setCardSuspended(cardId: number, suspended: boolean) {
  const card = await db.reviewCards.get(cardId);
  if (!card) return;
  await db.reviewCards.update(cardId, { status: suspended ? 'suspended' : card.repetitions > 0 ? 'review' : 'new' });
}

/** Retention = share of reviews of previously learned cards answered correctly. */
export async function retentionRate(sinceMs: number): Promise<{ rate: number; n: number }> {
  const logs = await db.reviewLogs.where('reviewedAt').aboveOrEqual(sinceMs).filter((l) => l.intervalBefore >= 1).toArray();
  if (logs.length === 0) return { rate: 0, n: 0 };
  return { rate: logs.filter((l) => l.correct).length / logs.length, n: logs.length };
}

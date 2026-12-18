import { DAY_MS } from '../lib/dates';
import type { ReviewCard, ReviewRating } from '../db/types';
import { PRIORITY_BY_CATEGORY } from '../db/schema';

/**
 * SM-2 spaced repetition, adapted for chess positions.
 *
 * Differences from textbook SM-2:
 *  - Four buttons (Again/Hard/Good/Easy) like Anki instead of 0–5 grades.
 *  - "Again" schedules a short relearning step (same session, default 10 min)
 *    and counts a lapse instead of resetting the ease to zero.
 *  - A wrong move on the board can never be graded better than "Again".
 *  - All intervals are configurable.
 */
export interface SrsConfig {
  againMinutes: number;
  hardFirstDays: number;
  goodFirstDays: number;
  goodSecondDays: number;
  easyFirstDays: number;
  easyBonus: number;
  hardMultiplier: number;
  minEase: number;
  startEase: number;
  maxIntervalDays: number;
}

export const DEFAULT_SRS: SrsConfig = {
  againMinutes: 10,
  hardFirstDays: 1,
  goodFirstDays: 1,
  goodSecondDays: 3,
  easyFirstDays: 4,
  easyBonus: 1.3,
  hardMultiplier: 1.2,
  minEase: 1.3,
  startEase: 2.5,
  maxIntervalDays: 365,
};

export interface ScheduleResult {
  interval: number;
  easeFactor: number;
  repetitions: number;
  lapses: number;
  nextReviewAt: number;
  status: ReviewCard['status'];
  difficulty: number;
}

type SchedState = Pick<ReviewCard, 'interval' | 'easeFactor' | 'repetitions' | 'lapses' | 'difficulty'>;

export function schedule(card: SchedState, rating: ReviewRating, now: number, cfg: SrsConfig = DEFAULT_SRS): ScheduleResult {
  let { interval, easeFactor, repetitions, lapses } = card;
  let status: ReviewCard['status'];
  switch (rating) {
    case 'again':
      lapses += 1;
      repetitions = 0;
      easeFactor = Math.max(cfg.minEase, easeFactor - 0.2);
      interval = cfg.againMinutes / (24 * 60);
      status = 'learning';
      break;
    case 'hard':
      easeFactor = Math.max(cfg.minEase, easeFactor - 0.15);
      interval = repetitions === 0 ? cfg.hardFirstDays : Math.max(cfg.hardFirstDays, interval * cfg.hardMultiplier);
      repetitions += 1;
      status = 'review';
      break;
    case 'good':
      if (repetitions === 0) interval = cfg.goodFirstDays;
      else if (repetitions === 1) interval = Math.max(cfg.goodSecondDays, interval + 1);
      else interval = Math.max(interval + 1, interval * easeFactor);
      repetitions += 1;
      status = 'review';
      break;
    case 'easy':
      easeFactor = easeFactor + 0.15;
      if (repetitions === 0) interval = cfg.easyFirstDays;
      else interval = Math.max(interval + 2, interval * easeFactor * cfg.easyBonus);
      repetitions += 1;
      status = 'review';
      break;
  }
  interval = Math.min(cfg.maxIntervalDays, interval);
  if (interval >= 1) interval = Math.round(interval);
  const delta = { again: 0.15, hard: 0.05, good: -0.05, easy: -0.1 }[rating];
  const difficulty = Math.max(0, Math.min(1, card.difficulty + delta));
  return {
    interval,
    easeFactor: Math.round(easeFactor * 100) / 100,
    repetitions,
    lapses,
    nextReviewAt: now + interval * DAY_MS,
    status,
    difficulty,
  };
}

/** Preview the next interval for each button (shown under the buttons). */
export function previewIntervals(card: SchedState, now: number, cfg: SrsConfig = DEFAULT_SRS): Record<ReviewRating, number> {
  return {
    again: schedule(card, 'again', now, cfg).interval,
    hard: schedule(card, 'hard', now, cfg).interval,
    good: schedule(card, 'good', now, cfg).interval,
    easy: schedule(card, 'easy', now, cfg).interval,
  };
}

export function formatInterval(days: number): string {
  if (days < 1) {
    const m = Math.max(1, Math.round(days * 24 * 60));
    return m < 60 ? `${m} min` : `${Math.round(m / 60)} h`;
  }
  if (days < 30) return `${Math.round(days)} d`;
  if (days < 365) return `${Math.round(days / 30)} mo`;
  return `${(days / 365).toFixed(1)} y`;
}

/**
 * Order due cards: repeated blunders first, then failed puzzles, missed mates,
 * opening mistakes, endgame mistakes — and within a class, cards that lapse
 * often and are most overdue come first.
 */
export function sortDueCards(cards: ReviewCard[], now: number): ReviewCard[] {
  const score = (c: ReviewCard) => {
    const base = c.priority ?? PRIORITY_BY_CATEGORY[c.category] ?? 10;
    const lapseBoost = Math.min(30, c.lapses * 10);
    const overdueDays = Math.max(0, (now - c.nextReviewAt) / DAY_MS);
    return base + lapseBoost + Math.min(10, overdueDays);
  };
  return [...cards].sort((a, b) => score(b) - score(a) || a.nextReviewAt - b.nextReviewAt);
}

export function newCardDefaults(now: number, cfg: SrsConfig = DEFAULT_SRS) {
  return {
    createdAt: now,
    reviewCount: 0,
    correctCount: 0,
    incorrectCount: 0,
    lapses: 0,
    difficulty: 0.5,
    easeFactor: cfg.startEase,
    interval: 0,
    repetitions: 0,
    nextReviewAt: now,
    status: 'new' as const,
  };
}

/** A wrong board answer caps the rating at "again"; a hint caps it at "hard". */
export function allowedRatings(correct: boolean, usedHint: boolean): ReviewRating[] {
  if (!correct) return ['again'];
  if (usedHint) return ['again', 'hard'];
  return ['again', 'hard', 'good', 'easy'];
}

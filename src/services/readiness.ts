import { db } from '../db/schema';
import { LESSONS, PHASES } from '../content/curriculum';
import type { Phase, ReadinessMetric } from '../content/types';
import { retentionRate } from './reviews';
import { DAY_MS } from '../lib/dates';

export interface ReadinessItem {
  label: string;
  metric: ReadinessMetric;
  target: number;
  /** null when there is no evidence yet (shown as "no data", never 0). */
  value: number | null;
  met: boolean;
  unit: string;
}

/** Measurable readiness criteria of a phase, computed from stored activity. */
export async function phaseReadiness(phase: Phase, now = Date.now()): Promise<ReadinessItem[]> {
  const info = PHASES.find((p) => p.phase === phase);
  if (!info) return [];
  const [progress, attempts, profile, games, endgames] = await Promise.all([
    db.lessonProgress.toArray(),
    db.puzzleAttempts.orderBy('createdAt').reverse().limit(30).toArray(),
    db.profile.get('me'),
    db.games.toArray(),
    db.endgameProgress.toArray(),
  ]);
  const out: ReadinessItem[] = [];
  for (const r of info.readiness) {
    let value: number | null = null;
    let unit = '';
    let lowerIsBetter = false;
    switch (r.metric) {
      case 'lessons-completed-pct': {
        const ids = LESSONS.filter((l) => l.phase === phase).map((l) => l.id);
        const done = progress.filter((p) => ids.includes(p.lessonId) && p.status === 'completed').length;
        value = Math.round((done / ids.length) * 100);
        unit = '%';
        break;
      }
      case 'puzzle-accuracy-30':
        value = attempts.length >= 10 ? Math.round((attempts.filter((a) => a.correct).length / attempts.length) * 100) : null;
        unit = '%';
        break;
      case 'puzzle-rating':
        value = (await db.puzzleAttempts.count()) >= 10 ? (profile?.puzzleRating ?? null) : null;
        break;
      case 'games-played':
        value = games.filter((g) => g.source === 'engine' && g.outcome !== 'unfinished').length;
        break;
      case 'blunders-per-game': {
        const analyzed = games.filter((g) => g.summary).sort((a, b) => b.completedAt - a.completedAt).slice(0, 10);
        value = analyzed.length >= 3 ? Math.round((analyzed.reduce((a, g) => a + g.summary!.blunders, 0) / analyzed.length) * 10) / 10 : null;
        lowerIsBetter = true;
        break;
      }
      case 'reviews-retention': {
        const rr = await retentionRate(now - 30 * DAY_MS);
        value = rr.n >= 20 ? Math.round(rr.rate * 100) : null;
        unit = '%';
        break;
      }
      case 'endgames-completed':
        value = endgames.filter((e) => e.completedAt).length;
        break;
      case 'assessment-score':
        value = null;
        break;
    }
    const met = value !== null && (lowerIsBetter ? value <= r.target : value >= r.target);
    out.push({ ...r, value, met, unit });
  }
  return out;
}

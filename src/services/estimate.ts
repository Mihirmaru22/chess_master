import { db } from '../db/schema';
import { estimateStrength } from '../learning/rating';

const PLATFORM_FOR_ESTIMATE = /(rapid|classical|blitz|daily)/;

/**
 * Recompute the provisional strength range from all stored evidence
 * (diagnostic, games against presets, puzzle rating, real platform ratings).
 * A new provisional snapshot is stored only when the range changes.
 */
export async function refreshEstimate(now = Date.now()) {
  const profile = await db.profile.get('me');
  if (!profile) return null;
  const [diag, games, attempts, snaps] = await Promise.all([
    db.diagnosticResults.orderBy('completedAt').last(),
    db.games.where('source').equals('engine').toArray(),
    db.puzzleAttempts.count(),
    db.ratingSnapshots.where('kind').equals('platform').toArray(),
  ]);
  const diagScore = diag ? Object.values(diag.sectionScores).reduce((a, b) => a + b, 0) / Math.max(1, Object.keys(diag.sectionScores).length) : null;
  const latestBySource = new Map<string, { rating: number; date: number; note?: string }>();
  for (const s of snaps) {
    const prev = latestBySource.get(s.source);
    if (!prev || prev.date < s.date) latestBySource.set(s.source, { rating: s.rating, date: s.date, ...(s.note ? { note: s.note } : {}) });
  }
  const platformRatings = [...latestBySource.entries()]
    .filter(([src, v]) => PLATFORM_FOR_ESTIMATE.test(src) && !/provisional/i.test(v.note ?? '') && now - v.date < 365 * 86_400_000)
    .map(([source, v]) => ({ source, rating: v.rating }));
  const graded = games
    .filter((g) => g.difficulty && (g.outcome === 'win' || g.outcome === 'draw' || g.outcome === 'loss') && g.moves.length >= 20)
    .sort((a, b) => b.completedAt - a.completedAt)
    .slice(0, 40)
    .map((g) => ({ difficulty: g.difficulty!, score: g.outcome === 'win' ? 1 : g.outcome === 'draw' ? 0.5 : 0 }));
  const est = estimateStrength({ diagnosticScore: diagScore, games: graded, puzzleRating: profile.puzzleRating, puzzleAttempts: attempts, platformRatings });
  if (!est) return null;
  const cur = profile.estimatedRating;
  if (cur && cur.low === est.low && cur.high === est.high && cur.confidence === est.confidence) return cur;
  const estimate = { low: est.low, high: est.high, confidence: est.confidence };
  await db.transaction('rw', db.profile, db.ratingSnapshots, async () => {
    await db.profile.update('me', { estimatedRating: estimate });
    await db.ratingSnapshots.add({ source: 'provisional', kind: 'provisional', date: now, rating: Math.round((est.low + est.high) / 2), low: est.low, high: est.high, note: est.basis.join(', ') });
  });
  return estimate;
}

/**
 * Rating logic.
 *
 * 1. Puzzle rating: a Glicko-1 style update on the same scale as the bundled
 *    Lichess puzzle ratings. It measures puzzle-solving only.
 * 2. Provisional playing-strength range: combines the diagnostic, results
 *    against the engine presets and (when available) real platform ratings.
 *    It is always shown as a wide range with a confidence label — never as a
 *    precise Elo number.
 */

const Q = Math.log(10) / 400;

export function glickoUpdate(
  rating: number,
  rd: number,
  opponent: number,
  opponentRd: number,
  score: 0 | 0.5 | 1,
): { rating: number; rd: number } {
  const g = 1 / Math.sqrt(1 + (3 * Q * Q * opponentRd * opponentRd) / (Math.PI * Math.PI));
  const e = 1 / (1 + Math.pow(10, (-g * (rating - opponent)) / 400));
  const d2 = 1 / (Q * Q * g * g * e * (1 - e));
  const newRdSq = 1 / (1 / (rd * rd) + 1 / d2);
  const newRating = rating + Q * newRdSq * g * (score - e);
  const newRd = Math.max(60, Math.sqrt(newRdSq));
  return { rating: Math.round(newRating), rd: Math.round(newRd) };
}

/** Update puzzle rating; using a hint counts as a failure for rating purposes. */
export function updatePuzzleRating(user: { rating: number; rd: number }, puzzleRating: number, solved: boolean, usedHint: boolean) {
  const score = solved && !usedHint ? 1 : 0;
  const r = glickoUpdate(user.rating, user.rd, puzzleRating, 80, score);
  return { rating: Math.max(400, Math.min(3000, r.rating)), rd: r.rd };
}

/**
 * Very rough anchors for engine presets. These are deliberately WIDE bands,
 * used only to nudge the provisional range. They are not Elo claims.
 */
export const PRESET_ANCHORS: Record<string, { low: number; high: number }> = {
  'very-easy': { low: 300, high: 700 },
  easy: { low: 500, high: 900 },
  beginner: { low: 700, high: 1200 },
  intermediate: { low: 1100, high: 1600 },
  advanced: { low: 1500, high: 2100 },
};

export interface StrengthEvidence {
  /** Diagnostic score 0–1. */
  diagnosticScore: number | null;
  /** Game results vs presets: score 0/0.5/1. */
  games: { difficulty: string; score: number }[];
  puzzleRating: number | null;
  puzzleAttempts: number;
  /** Latest real platform ratings (e.g. Lichess rapid). */
  platformRatings: { source: string; rating: number }[];
}

export interface StrengthEstimate {
  low: number;
  high: number;
  confidence: 'very-low' | 'low' | 'medium' | 'high';
  basis: string[];
}

/** Combine evidence into a provisional range. More evidence → narrower range. */
export function estimateStrength(ev: StrengthEvidence): StrengthEstimate | null {
  const basis: string[] = [];
  const centers: { c: number; w: number }[] = [];

  if (ev.platformRatings.length > 0) {
    for (const p of ev.platformRatings) {
      centers.push({ c: p.rating, w: 6 });
      basis.push(`${p.source} rating ${p.rating}`);
    }
  }
  if (ev.diagnosticScore !== null) {
    centers.push({ c: 350 + ev.diagnosticScore * 650, w: 1 });
    basis.push(`diagnostic score ${Math.round(ev.diagnosticScore * 100)}%`);
  }
  const graded = ev.games.filter((g) => PRESET_ANCHORS[g.difficulty]);
  if (graded.length > 0) {
    let sum = 0;
    for (const g of graded) {
      const a = PRESET_ANCHORS[g.difficulty]!;
      const mid = (a.low + a.high) / 2;
      // Win → above the anchor, loss → below, draw → at it.
      sum += mid + (g.score - 0.5) * 400;
    }
    centers.push({ c: sum / graded.length, w: Math.min(4, graded.length * 0.5) });
    basis.push(`${graded.length} game${graded.length === 1 ? '' : 's'} vs the computer`);
  }
  if (ev.puzzleRating !== null && ev.puzzleAttempts >= 20) {
    // Puzzle ratings run well above game ratings for most improving players.
    centers.push({ c: ev.puzzleRating - 300, w: Math.min(2, ev.puzzleAttempts / 100) });
    basis.push(`puzzle rating ${ev.puzzleRating} (${ev.puzzleAttempts} attempts)`);
  }
  if (centers.length === 0) return null;
  const totalW = centers.reduce((a, b) => a + b.w, 0);
  const center = centers.reduce((a, b) => a + b.c * b.w, 0) / totalW;

  let confidence: StrengthEstimate['confidence'] = 'very-low';
  let half = 300;
  if (ev.platformRatings.length > 0) {
    confidence = 'high';
    half = 100;
  } else if (graded.length >= 15) {
    confidence = 'medium';
    half = 175;
  } else if (graded.length >= 5) {
    confidence = 'low';
    half = 225;
  }
  const round = (n: number) => Math.round(n / 25) * 25;
  return { low: Math.max(100, round(center - half)), high: round(center + half), confidence, basis };
}

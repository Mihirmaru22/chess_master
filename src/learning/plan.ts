import type { ActivityType } from '../db/types';
import type { Phase } from '../content/types';

export interface PlanBlock {
  id: string;
  title: string;
  description: string;
  minutes: number;
  activities: ActivityType[];
  link: string;
}

export interface PlanContext {
  phase: Phase;
  totalMinutes: number;
  dueReviews: number;
  gamesPlayed: number;
  unanalyzedGames: number;
  nextLessonId: string | null;
}

/**
 * Build today's training plan. The default 45-minute template is:
 * review 8 · lesson 10 · tactics 12 · game/position 10 · reflection 5.
 * From Phase 2 on, ~10–15% goes to endgames; as game history grows, more of
 * the practical block shifts to analysing your own games.
 */
export function buildDailyPlan(ctx: PlanContext): PlanBlock[] {
  let review = 8;
  let lesson = 10;
  let tactics = 12;
  let practical = 10;
  const reflection = 5;
  let endgame = 0;
  let analysis = 0;

  if (ctx.phase >= 2) {
    // ~13% of 45 min for endgames, taken from tactics and the practical block.
    endgame = 6;
    tactics -= 3;
    practical -= 3;
  }
  if (ctx.gamesPlayed >= 3) {
    // Progressively more analysis: 2 min at 3 games, up to 8 min at 24+ games.
    const want = Math.min(8, 2 + Math.floor((ctx.gamesPlayed - 3) / 4));
    const fromPractical = Math.min(practical - 5, Math.ceil(want / 2));
    const fromLesson = Math.min(lesson - 6, want - fromPractical);
    practical -= fromPractical;
    lesson -= fromLesson;
    analysis = fromPractical + fromLesson;
  }
  if (ctx.dueReviews === 0) {
    // Nothing due: shift review time to tactics (patterns still need repetition).
    tactics += review - 2;
    review = 2;
  }
  if (!ctx.nextLessonId) {
    // Curriculum finished: lesson time becomes practical play.
    practical += lesson;
    lesson = 0;
  }

  const blocks: PlanBlock[] = [];
  if (review > 0)
    blocks.push({
      id: 'review',
      title: ctx.dueReviews > 0 ? 'Review previous mistakes' : 'Quick review check',
      description: ctx.dueReviews > 0 ? `${ctx.dueReviews} position${ctx.dueReviews === 1 ? '' : 's'} due for spaced repetition.` : 'No positions due — skim your notes or move on.',
      minutes: review,
      activities: ['review'],
      link: '/review',
    });
  if (lesson > 0)
    blocks.push({ id: 'lesson', title: 'Interactive lesson', description: 'Continue the learning path.', minutes: lesson, activities: ['lesson', 'diagnostic'], link: ctx.nextLessonId ? `/learn/${ctx.nextLessonId}` : '/learn' });
  blocks.push({ id: 'tactics', title: 'Tactical puzzles', description: 'Pattern recognition on themes you have studied.', minutes: tactics, activities: ['puzzle'], link: '/puzzles' });
  if (endgame > 0) blocks.push({ id: 'endgame', title: 'Endgame technique', description: 'One endgame exercise from the academy.', minutes: endgame, activities: ['endgame'], link: '/endgames' });
  blocks.push({
    id: 'practical',
    title: ctx.phase === 0 ? 'Position exercise' : 'Practical game',
    description: ctx.phase === 0 ? 'Play out a simple position against the computer.' : 'Play a game against the computer (or on Lichess/Chess.com).',
    minutes: practical,
    activities: ['game', 'opening', 'external'],
    link: '/play',
  });
  if (analysis > 0)
    blocks.push({
      id: 'analysis',
      title: 'Game analysis',
      description: ctx.unanalyzedGames > 0 ? `${ctx.unanalyzedGames} game${ctx.unanalyzedGames === 1 ? '' : 's'} waiting for review.` : 'Revisit critical positions from recent games.',
      minutes: analysis,
      activities: ['analysis'],
      link: '/games',
    });
  blocks.push({ id: 'reflection', title: 'Reflection & progress', description: 'Write one lesson learned and check your progress report.', minutes: reflection, activities: ['reflection'], link: '/analytics' });

  // Scale to the user's available time if it differs from 45 minutes.
  const sum = blocks.reduce((a, b) => a + b.minutes, 0);
  if (ctx.totalMinutes !== sum && sum > 0) {
    const f = ctx.totalMinutes / sum;
    for (const b of blocks) b.minutes = Math.max(1, Math.round(b.minutes * f));
  }
  return blocks;
}

/** Minutes done per block from today's activity seconds. */
export function planProgress(blocks: PlanBlock[], secondsByActivity: Partial<Record<ActivityType, number>>): Record<string, number> {
  const used: Partial<Record<ActivityType, number>> = { ...secondsByActivity };
  const out: Record<string, number> = {};
  for (const b of blocks) {
    let s = 0;
    for (const a of b.activities) s += used[a] ?? 0;
    out[b.id] = Math.min(b.minutes, s / 60);
  }
  return out;
}

import type { DailyMission, MissionType } from '../db/types';
import type { Phase } from '../content/types';
import { pick, seededRandom } from '../lib/rng';

export interface MissionContext {
  date: string;
  phase: Phase;
  /** Next lesson in the fixed sequence (null when the curriculum is complete). */
  nextLesson: { id: string; title: string } | null;
  dueReviews: number;
  gamesPlayed: number;
  unanalyzedGames: number;
  /** Puzzle themes the student has been taught so far. */
  unlockedThemes: string[];
  endgamesUnlocked: boolean;
}

const THEME_LABEL: Record<string, string> = {
  fork: 'fork',
  pin: 'pin',
  skewer: 'skewer',
  discoveredAttack: 'discovered attack',
  doubleCheck: 'double check',
  deflection: 'deflection',
  attraction: 'attraction',
  capturingDefender: 'remove-the-defender',
  backRankMate: 'back-rank mate',
  hangingPiece: 'hanging piece',
  mateIn1: 'mate-in-one',
  mateIn2: 'mate-in-two',
  mateIn3: 'mate-in-three',
  defensiveMove: 'defensive',
  mate: 'checkmate',
};

export function themeLabel(t: string): string {
  return THEME_LABEL[t] ?? t;
}

const PUZZLES_BY_PHASE: Record<Phase, number> = { 0: 3, 1: 5, 2: 6, 3: 8, 4: 10 };

/**
 * Deterministic daily missions: the same date + curriculum state always yields
 * the same missions, so refreshing never re-rolls or resets them.
 */
export function generateMissions(ctx: MissionContext): DailyMission[] {
  const rnd = seededRandom(`${ctx.date}:${ctx.phase}`);
  const base = (slot: DailyMission['slot'], type: MissionType, title: string, description: string, target: number, xp: number, link: string, theme?: string): DailyMission => ({
    id: `${ctx.date}:${slot}`,
    date: ctx.date,
    slot,
    type,
    title,
    description,
    target,
    progress: 0,
    xpReward: xp,
    link,
    ...(theme ? { theme } : {}),
  });

  const missions: DailyMission[] = [];

  // Main mission: always the next step in the fixed curriculum.
  if (ctx.nextLesson) {
    missions.push(base('main', 'lesson', `Lesson: ${ctx.nextLesson.title}`, 'Complete the next lesson on your learning path.', 1, 40, `/learn/${ctx.nextLesson.id}`));
  } else {
    missions.push(base('main', 'game', 'Play a full game', 'You have finished the curriculum — keep applying it in real games.', 1, 40, '/play'));
  }

  // Supporting 1: themed puzzles from what has been taught.
  const n = PUZZLES_BY_PHASE[ctx.phase];
  const themes = ctx.unlockedThemes.length ? ctx.unlockedThemes : ['mateIn1'];
  const theme = pick(themes, rnd);
  missions.push(
    base('support-1', 'puzzles-theme', `Solve ${n} ${themeLabel(theme)} puzzles`, `Pattern recognition practice on a theme you have learned.`, n, 25, `/puzzles?theme=${theme}`, theme),
  );

  // Supporting 2: rotates between games, analysis, endgames and thinking drills.
  const options: DailyMission[] = [];
  if (ctx.phase >= 1) options.push(base('support-2', 'game', 'Play one complete game', 'Play a full game against the computer at a level that challenges you.', 1, 30, '/play'));
  if (ctx.unanalyzedGames > 0) options.push(base('support-2', 'analyze-game', 'Analyse one of your games', 'Run the engine review and read your three biggest mistakes.', 1, 30, '/games'));
  if (ctx.endgamesUnlocked) options.push(base('support-2', 'endgame', 'Complete two endgame exercises', 'Endgame technique turns advantages into wins.', 2, 30, '/endgames'));
  options.push(base('support-2', 'socratic', 'Answer five thinking-process questions', 'Practise the checklist: threats, checks, captures, candidates.', 5, 20, '/puzzles?mode=think'));
  if (ctx.phase === 0) options.push(base('support-2', 'puzzles', 'Solve three mate-in-one puzzles', 'Recognise checkmate patterns quickly.', 3, 20, '/puzzles?theme=mateIn1', 'mateIn1'));
  missions.push(pick(options, rnd));

  // Review mission.
  if (ctx.dueReviews > 0) {
    const t = Math.min(10, Math.max(3, ctx.dueReviews));
    missions.push(base('review', 'reviews', `Review ${t} saved positions`, 'Spaced repetition: revisit mistakes before you forget them.', t, 25, '/review'));
  } else {
    missions.push(base('review', 'puzzles', 'Solve three puzzles of any theme', 'No reviews are due today — keep your pattern memory fresh.', 3, 15, '/puzzles'));
  }

  // Optional challenge.
  const challenges: DailyMission[] = [
    base('challenge', 'timed-puzzles', 'Timed challenge: 5 puzzles in a row', 'Solve five timed puzzles without a mistake.', 5, 40, '/puzzles?mode=timed'),
  ];
  if (ctx.phase >= 2) challenges.push(base('challenge', 'opening', 'Train your repertoire twice', 'Play through two of your saved opening lines from memory.', 2, 30, '/repertoire'));
  if (ctx.phase >= 1) challenges.push(base('challenge', 'external', 'Complete one external assignment', 'Do an assigned task on Lichess, Chess.com or ChessTempo and record the result.', 1, 30, '/external'));
  missions.push(pick(challenges, rnd));

  return missions;
}

export interface MissionEvent {
  type: MissionType;
  theme?: string[];
  amount?: number;
  /** For lesson missions: the lesson completed. */
  lessonId?: string;
  /** For timed-puzzles: current streak length. */
  streak?: number;
}

/** Apply an activity event to a mission. Returns the updated mission or null if unaffected. */
export function applyMissionEvent(m: DailyMission, ev: MissionEvent, now: number): DailyMission | null {
  if (m.completedAt) return null;
  let progress = m.progress;
  const amt = ev.amount ?? 1;
  switch (m.type) {
    case 'lesson':
      if (ev.type !== 'lesson') return null;
      progress += amt;
      break;
    case 'puzzles':
      if (ev.type !== 'puzzles' && ev.type !== 'puzzles-theme') return null;
      if (m.theme && !(ev.theme ?? []).includes(m.theme)) return null;
      progress += amt;
      break;
    case 'puzzles-theme':
      if (ev.type !== 'puzzles' && ev.type !== 'puzzles-theme') return null;
      if (m.theme && !(ev.theme ?? []).includes(m.theme)) return null;
      progress += amt;
      break;
    case 'timed-puzzles':
      if (ev.type !== 'timed-puzzles') return null;
      progress = Math.max(progress, ev.streak ?? 0);
      break;
    default:
      if (ev.type !== m.type) return null;
      progress += amt;
  }
  progress = Math.min(m.target, progress);
  if (progress === m.progress) return null;
  return { ...m, progress, ...(progress >= m.target ? { completedAt: now } : {}) };
}

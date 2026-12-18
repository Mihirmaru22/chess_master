import type { Lesson, PhaseInfo } from '../types';
import { PHASE0 } from './phase0';
import { PHASE1 } from './phase1';
import { PHASE2 } from './phase2';
import { PHASE3 } from './phase3';
import { PHASE4 } from './phase4';

/** The fixed, sequential curriculum. Prerequisites are the previous lesson. */
export const LESSONS: Lesson[] = (() => {
  const all = [...PHASE0, ...PHASE1, ...PHASE2, ...PHASE3, ...PHASE4];
  return all.map((l, i) => ({ ...l, prerequisites: i === 0 ? [] : [all[i - 1]!.id] }));
})();

export const PHASES: PhaseInfo[] = [
  {
    phase: 0,
    title: 'Chess foundations',
    subtitle: 'Rules, notation and how games end',
    goals: ['Move every piece legally', 'Tell checkmate from stalemate', 'Read and write notation'],
    readiness: [
      { label: 'All Phase 0 lessons completed', metric: 'lessons-completed-pct', target: 100 },
      { label: 'Puzzle accuracy (last 30) ≥ 50%', metric: 'puzzle-accuracy-30', target: 50 },
    ],
  },
  {
    phase: 1,
    title: 'Beginner tactical foundation',
    subtitle: 'Stop hanging pieces; learn the basic tactics',
    goals: ['Spot hanging pieces every move', 'Recognise forks, pins and skewers', 'Deliver basic mates'],
    readiness: [
      { label: 'All Phase 1 lessons completed', metric: 'lessons-completed-pct', target: 100 },
      { label: 'Puzzle accuracy (last 30) ≥ 60%', metric: 'puzzle-accuracy-30', target: 60 },
      { label: 'At least 5 games played', metric: 'games-played', target: 5 },
    ],
  },
  {
    phase: 2,
    title: 'Building playing strength',
    subtitle: 'Opening principles, structure, activity and endgame basics',
    goals: ['Play principled openings', 'Evaluate positions with a checklist', 'Win basic king-and-pawn endings'],
    readiness: [
      { label: 'All Phase 2 lessons completed', metric: 'lessons-completed-pct', target: 100 },
      { label: 'Puzzle rating ≥ 1100', metric: 'puzzle-rating', target: 1100 },
      { label: '≤ 2 blunders per game (last 10)', metric: 'blunders-per-game', target: 2 },
      { label: '5 endgame exercises completed', metric: 'endgames-completed', target: 5 },
    ],
  },
  {
    phase: 3,
    title: 'Intermediate chess',
    subtitle: 'Calculation, structure and theoretical endgames',
    goals: ['Calculate with candidate moves', 'Use pawn structures to plan', 'Know Lucena and Philidor'],
    readiness: [
      { label: 'All Phase 3 lessons completed', metric: 'lessons-completed-pct', target: 100 },
      { label: 'Puzzle rating ≥ 1300', metric: 'puzzle-rating', target: 1300 },
      { label: 'Review retention ≥ 80%', metric: 'reviews-retention', target: 80 },
      { label: '12 endgame exercises completed', metric: 'endgames-completed', target: 12 },
    ],
  },
  {
    phase: 4,
    title: 'Approaching 1500',
    subtitle: 'Planning, accuracy, conversion and full-game review',
    goals: ['Plan from positional features', 'Convert winning positions', 'Review every game you play'],
    readiness: [
      { label: 'All Phase 4 lessons completed', metric: 'lessons-completed-pct', target: 100 },
      { label: 'Puzzle rating ≥ 1500', metric: 'puzzle-rating', target: 1500 },
      { label: '≤ 1 blunder per game (last 10)', metric: 'blunders-per-game', target: 1 },
      { label: 'At least 30 games played', metric: 'games-played', target: 30 },
    ],
  },
];

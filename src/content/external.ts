import type { Phase } from './types';

export type Platform = 'lichess' | 'chesscom' | 'chesstempo' | 'decodechess';

/**
 * What the app can and cannot do with each platform. Shown verbatim in the
 * External Hub so the user knows exactly what is automated and what is
 * tracked manually.
 */
export const PLATFORMS: Record<
  Platform,
  { name: string; home: string; roles: string[]; automated: string[]; manual: string[] }
> = {
  lichess: {
    name: 'Lichess',
    home: 'https://lichess.org/',
    roles: ['Free puzzles', 'Practical games', 'Game analysis', 'Opening explorer'],
    automated: [
      'Public ratings of a username you enter (public API, no login).',
      'Opening explorer statistics on the Openings page when online (public API; Lichess may require a personal token, which you can add in Settings and which is stored only on this device).',
      'Importing your recent public games by username (public API) for analysis here.',
    ],
    manual: ['Puzzle and practice completion: the public API does not expose another user’s puzzle history without OAuth, so you record results here yourself.'],
  },
  chesscom: {
    name: 'Chess.com',
    home: 'https://www.chess.com/',
    roles: ['Supplementary lessons', 'Puzzles', 'Computer games'],
    automated: ['Public ratings and public monthly game archives of a username you enter (Chess.com Published-Data API, read-only, no login).'],
    manual: [
      'Lessons, puzzles and bot games: these require a logged-in account and have no public completion API, so you mark them done here.',
    ],
  },
  chesstempo: {
    name: 'ChessTempo',
    home: 'https://chesstempo.com/',
    roles: ['Endgame studies', 'Tactical practice'],
    automated: [],
    manual: ['No supported public integration was verified; use the official link and record your result here.'],
  },
  decodechess: {
    name: 'DecodeChess',
    home: 'https://decodechess.com/',
    roles: ['Supplementary explanations of your own games'],
    automated: [],
    manual: ['No supported public integration; paste a PGN exported from Chess Quest there yourself, then record the session here.'],
  },
};

export interface ExternalTask {
  id: string;
  platform: Platform;
  title: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  reason: string;
  estimatedMinutes: number;
  url: string;
  minPhase: Phase;
  /** What the user should record when done, e.g. "score" or "result". */
  resultPrompt?: string;
}

export const EXTERNAL_TASKS: ExternalTask[] = [
  {
    id: 'li-learn-basics',
    platform: 'lichess',
    title: 'Lichess Learn: chess basics',
    description: 'Work through the piece-movement and capture stages of Lichess “Learn chess”.',
    difficulty: 'easy',
    reason: 'A second, playful pass over the rules reinforces Phase 0 and is completely free.',
    estimatedMinutes: 15,
    url: 'https://lichess.org/learn',
    minPhase: 0,
  },
  {
    id: 'li-puzzles-mixed',
    platform: 'lichess',
    title: '15 rated puzzles on Lichess',
    description: 'Solve 15 puzzles from the Lichess puzzle trainer. Take your time on each one.',
    difficulty: 'easy',
    reason: 'Extra tactical volume from a different puzzle stream keeps pattern recognition fresh.',
    estimatedMinutes: 15,
    url: 'https://lichess.org/training',
    minPhase: 1,
    resultPrompt: 'How many did you solve correctly?',
  },
  {
    id: 'li-puzzle-themes',
    platform: 'lichess',
    title: 'Theme practice: forks and pins',
    description: 'Open the puzzle themes page and do 10 “Fork” and 10 “Pin” puzzles.',
    difficulty: 'medium',
    reason: 'Your Phase 1 lessons on double attacks are best cemented by focused repetition.',
    estimatedMinutes: 20,
    url: 'https://lichess.org/training/themes',
    minPhase: 1,
    resultPrompt: 'Score (e.g. 16/20)',
  },
  {
    id: 'li-practice-checkmates',
    platform: 'lichess',
    title: 'Lichess Practice: basic checkmates',
    description: 'Complete the “Checkmates” section of Lichess Practice (queen, rook and two-bishop mates).',
    difficulty: 'medium',
    reason: 'Mating technique against a defending engine complements the Endgame Academy.',
    estimatedMinutes: 20,
    url: 'https://lichess.org/practice',
    minPhase: 1,
  },
  {
    id: 'li-rapid-game',
    platform: 'lichess',
    title: 'Play one 15+10 rapid game',
    description: 'Play a rated or casual 15+10 game against a human. Use the blunder-check before every move.',
    difficulty: 'medium',
    reason: 'Practical games against people test whether your thinking routine survives real pressure.',
    estimatedMinutes: 35,
    url: 'https://lichess.org/',
    minPhase: 1,
    resultPrompt: 'Result (win / draw / loss) and one lesson learned',
  },
  {
    id: 'li-analysis',
    platform: 'lichess',
    title: 'Self-analysis on the Lichess board',
    description: 'Before using the engine, write down your own thoughts on the critical moments of your last game, then compare with the analysis board.',
    difficulty: 'medium',
    reason: 'Analysing without the engine first builds calculation and honest self-assessment.',
    estimatedMinutes: 20,
    url: 'https://lichess.org/analysis',
    minPhase: 2,
  },
  {
    id: 'cc-lessons',
    platform: 'chesscom',
    title: 'Chess.com lesson on the current topic',
    description: 'Watch one Chess.com lesson that matches your current Chess Quest lesson topic.',
    difficulty: 'easy',
    reason: 'A different teacher explaining the same idea helps it stick. (Requires a free Chess.com account.)',
    estimatedMinutes: 15,
    url: 'https://www.chess.com/lessons',
    minPhase: 0,
  },
  {
    id: 'cc-puzzles',
    platform: 'chesscom',
    title: 'Chess.com Puzzles: 10 puzzles',
    description: 'Solve 10 puzzles in Chess.com Puzzles.',
    difficulty: 'easy',
    reason: 'Supplementary tactics practice. Completion cannot be read automatically, so record your score here.',
    estimatedMinutes: 12,
    url: 'https://www.chess.com/puzzles',
    minPhase: 1,
    resultPrompt: 'How many did you solve?',
  },
  {
    id: 'cc-bot-game',
    platform: 'chesscom',
    title: 'Game against a Chess.com bot',
    description: 'Play one full game against a bot that is slightly stronger than you. No takebacks.',
    difficulty: 'medium',
    reason: 'Bot personalities play differently from Stockfish and expose different weaknesses.',
    estimatedMinutes: 25,
    url: 'https://www.chess.com/play/computer',
    minPhase: 1,
    resultPrompt: 'Bot name and result',
  },
  {
    id: 'ct-tactics',
    platform: 'chesstempo',
    title: 'ChessTempo tactics: 20 problems',
    description: 'Solve 20 tactics problems in ChessTempo’s tactics trainer.',
    difficulty: 'medium',
    reason: 'ChessTempo’s large problem set and detailed statistics are excellent for tactical volume.',
    estimatedMinutes: 20,
    url: 'https://chesstempo.com/chess-tactics/',
    minPhase: 1,
    resultPrompt: 'Score and accuracy',
  },
  {
    id: 'ct-endgames',
    platform: 'chesstempo',
    title: 'ChessTempo endgame practice',
    description: 'Play out 5 theoretical endgame positions against the computer on ChessTempo.',
    difficulty: 'hard',
    reason: 'Playing endgames out against resistance turns rules (opposition, Lucena, Philidor) into technique.',
    estimatedMinutes: 25,
    url: 'https://chesstempo.com/chess-endgames/',
    minPhase: 2,
    resultPrompt: 'How many did you convert or hold?',
  },
  {
    id: 'dc-game-explain',
    platform: 'decodechess',
    title: 'DecodeChess explanation of a loss',
    description: 'Export one of your recent losses from Game History (PGN) and open it in DecodeChess. Read the explanations for the two biggest mistakes.',
    difficulty: 'medium',
    reason: 'Natural-language explanations of plans and threats complement the engine numbers in Chess Quest.',
    estimatedMinutes: 20,
    url: 'https://decodechess.com/',
    minPhase: 2,
  },
];

export function tasksForPhase(phase: Phase): ExternalTask[] {
  return EXTERNAL_TASKS.filter((t) => t.minPhase <= phase);
}

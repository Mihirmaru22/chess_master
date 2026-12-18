import type { Exercise } from './types';
import { mv, mate, engine, sq, ch } from './curriculum/builders';

/**
 * Onboarding diagnostic. Six short sections; each item is checked by
 * chess.js (and, for practical positions, accepted moves verified with
 * Stockfish by scripts/content.verify.test.ts).
 *
 * The result is a provisional skill *profile* (strengths per section and a
 * suggested starting point), never an Elo rating.
 */
export type DiagnosticSection = 'rules' | 'values' | 'mates' | 'tactics' | 'evaluation' | 'practical';

export const DIAGNOSTIC_SECTIONS: { id: DiagnosticSection; title: string; description: string }[] = [
  { id: 'rules', title: 'Rules and legal moves', description: 'How the pieces move, castling, en passant and promotion.' },
  { id: 'values', title: 'Piece value and board awareness', description: 'Counting material and spotting loose pieces.' },
  { id: 'mates', title: 'Check, checkmate and stalemate', description: 'Recognising and delivering checkmate.' },
  { id: 'tactics', title: 'Basic tactics', description: 'Forks, pins and free material.' },
  { id: 'evaluation', title: 'Simple evaluation', description: 'Judging who is better and why.' },
  { id: 'practical', title: 'Practical positions', description: 'Positions from real openings and games.' },
];

export interface DiagnosticItem {
  id: string;
  section: DiagnosticSection;
  exercise: Exercise;
}

export const DIAGNOSTIC: DiagnosticItem[] = [
  // 1. Rules
  {
    id: 'd-castle',
    section: 'rules',
    exercise: ch(
      'd-castle',
      'White to move. Can White castle kingside (O-O) here?',
      [
        ['Yes, nothing is in the way', false, 'The bishop on a6 attacks f1. The king may not pass through an attacked square.'],
        ['No: the king would cross an attacked square', true, 'Correct. The black bishop on a6 controls f1, so kingside castling is illegal.'],
        ['No: White is in check', false, 'White is not in check. The problem is the square f1, which the bishop attacks.'],
      ],
      'Castling is illegal out of check, through an attacked square, or into check.',
      'r3k2r/8/b7/8/8/8/8/R3K2R w KQkq - 0 1',
    ),
  },
  {
    id: 'd-ep',
    section: 'rules',
    exercise: mv('d-ep', '4k3/8/8/3pP3/8/8/8/4K3 w - d6 0 1', 'Black has just played …d7-d5. Capture that pawn with your e-pawn.', { kind: 'moves', moves: ['exd6'] }, ['This special capture only exists immediately after a two-square pawn move.'], 'En passant: the e5 pawn captures as if the d-pawn had moved one square, landing on d6.'),
  },
  {
    id: 'd-knight',
    section: 'rules',
    exercise: sq('d-knight', '4k3/8/8/8/3N4/8/8/4K3 w - - 0 1', 'Click every square the knight on d4 can move to.', ['b3', 'b5', 'c2', 'c6', 'e2', 'e6', 'f3', 'f5'], ['A knight moves in an L: two squares one way and one to the side.'], 'From the centre a knight reaches eight squares.'),
  },
  {
    id: 'd-promote',
    section: 'rules',
    exercise: mv('d-promote', '7k/P7/8/8/8/8/8/K7 w - - 0 1', 'Promote the pawn to a queen.', { kind: 'moves', moves: ['a8=Q'] }, ['Push the pawn to the last rank and choose a queen.'], 'A pawn reaching the last rank must promote; a queen is almost always best.'),
  },
  // 2. Values and awareness
  {
    id: 'd-material',
    section: 'values',
    exercise: ch(
      'd-material',
      'Count the material. Who is ahead?',
      [
        ['White, by about one point', true, 'Queen (9) + two pawns (2) = 11 against two rooks (10).'],
        ['Black, by about one point', false, 'Two rooks are 10 points; White has a queen and two pawns, 11.'],
        ['Material is exactly equal', false, 'Count again: Q = 9, R = 5, P = 1.'],
      ],
      'Standard values: pawn 1, knight 3, bishop 3, rook 5, queen 9.',
      '3rr1k1/8/8/8/8/8/PPQ5/6K1 w - - 0 1',
    ),
  },
  {
    id: 'd-loose',
    section: 'values',
    exercise: sq('d-loose', '4k3/1p6/2n5/6b1/8/3q4/8/4K3 w - - 0 1', "Click every black piece that is not defended by another black piece (ignore the king).", ['b7', 'd3', 'g5'], ['For each piece ask: if it were captured, could Black recapture?'], 'Only the knight on c6 is defended (by the b7 pawn). Loose pieces drop off.'),
  },
  {
    id: 'd-trade',
    section: 'values',
    exercise: ch(
      'd-trade',
      'You can give your bishop to win your opponent’s rook. Is that a good trade?',
      [
        ['Yes: a rook (5) is worth more than a bishop (3)', true, 'Correct: winning "the exchange" gains about two points.'],
        ['No: bishops are worth more than rooks', false, 'A rook is usually worth about 5 points, a bishop about 3.'],
        ['It makes no difference', false, 'Rooks are significantly stronger than minor pieces in most positions.'],
      ],
      'Rook ≈ 5, bishop ≈ 3: rook for bishop wins material.',
    ),
  },
  // 3. Mates
  {
    id: 'd-backrank',
    section: 'mates',
    exercise: mv('d-backrank', '6k1/5ppp/8/8/8/8/8/R5K1 w - - 0 1', 'White to move. Deliver checkmate in one move.', mate, ['The black king is trapped behind its own pawns.'], 'Ra8# is a back-rank mate: the pawns on f7, g7 and h7 block the king’s escape.'),
  },
  {
    id: 'd-queenmate',
    section: 'mates',
    exercise: mv('d-queenmate', 'k7/8/1K6/8/8/8/7Q/8 w - - 0 1', 'White to move. Checkmate in one.', mate, ['Your king already guards a7, b7 and the escape squares. Give check along the eighth rank.'], 'Qh8# checks along the rank; the white king covers every escape square.'),
  },
  {
    id: 'd-stalemate',
    section: 'mates',
    exercise: ch(
      'd-stalemate',
      'Black to move. What is the result?',
      [
        ['Stalemate: a draw', true, 'Correct: Black is not in check and has no legal move.'],
        ['Checkmate: White wins', false, 'The black king is not in check, so it cannot be checkmate.'],
        ['The game continues', false, 'Try to find a legal black move: g8, g7 and h7 are all controlled.'],
      ],
      'No legal move and not in check = stalemate (draw).',
      '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1',
    ),
  },
  {
    id: 'd-ismate',
    section: 'mates',
    exercise: ch(
      'd-ismate',
      'Black to move. What is the result?',
      [
        ['Checkmate: White wins', true, 'Correct: the queen checks and is protected by the king, and there is no escape.'],
        ['Stalemate', false, 'The black king is in check from the queen on g7, so it is not stalemate.'],
        ['Black captures the queen', false, 'The queen is protected by the white king on g6; capturing would put the king in check.'],
      ],
      'Check + no legal escape = checkmate.',
      '7k/6Q1/6K1/8/8/8/8/8 b - - 0 1',
    ),
  },
  // 4. Tactics
  {
    id: 'd-fork',
    section: 'tactics',
    exercise: mv('d-fork', 'r3k3/8/8/1N6/8/8/8/4K3 w - - 0 1', 'White to move. Win material.', { kind: 'moves', moves: ['Nc7+'] }, ['Look for a knight move that attacks two pieces at once.'], 'Nc7+ forks the king and the rook on a8: after the king moves, Nxa8.'),
  },
  {
    id: 'd-free',
    section: 'tactics',
    exercise: mv('d-free', '4k3/8/8/3q4/8/8/3R4/4K3 w - - 0 1', 'White to move. What is the best move?', { kind: 'moves', moves: ['Rxd5'] }, ['Is anything undefended?'], 'The queen on d5 is undefended: Rxd5 wins it for free.'),
  },
  {
    id: 'd-pin',
    section: 'tactics',
    exercise: mv('d-pin', '4k3/8/2q5/8/P7/8/8/4KB2 w - - 0 1', 'White to move. Win the black queen.', engine(['Bb5'], 0), ['The queen and the king are on the same diagonal.'], 'Bb5 pins the queen to the king. If …Qxb5, axb5 wins the queen for a bishop.'),
  },
  // 5. Evaluation
  {
    id: 'd-structure',
    section: 'evaluation',
    exercise: ch(
      'd-structure',
      'Material is equal. Whose pawn structure is healthier?',
      [
        ['Black’s', true, 'White has doubled, isolated c-pawns and an isolated a-pawn; Black’s pawns are in two connected groups.'],
        ['White’s', false, 'Look at c2/c3: doubled and isolated, and the a2 pawn has no neighbour either.'],
        ['They are the same', false, 'Black’s pawns can protect each other; White’s queenside pawns cannot.'],
      ],
      'Doubled and isolated pawns are long-term weaknesses.',
      '4k3/pp2pppp/8/8/8/2P5/P1P2PPP/4K3 w - - 0 1',
    ),
  },
  {
    id: 'd-count',
    section: 'evaluation',
    exercise: ch(
      'd-count',
      'White attacks the e5 pawn twice and Black defends it once. Should White play Nxe5?',
      [
        ['No: after …dxe5 Rxe5+ White has given a knight for two pawns', true, 'Right. Counting attackers is not enough: the defender (a pawn) is cheaper than the first attacker (a knight).'],
        ['Yes: two attackers beat one defender', false, 'The values matter too: Nxe5 dxe5 Rxe5+ trades a 3-point knight for two pawns.'],
      ],
      'When counting attackers and defenders, also compare the value of the pieces that capture.',
      '4k3/8/3p4/4p3/8/5N2/8/4RK2 w - - 0 1',
    ),
  },
  {
    id: 'd-kingsafety',
    section: 'evaluation',
    exercise: ch(
      'd-kingsafety',
      'Material is equal. Which factor matters most here?',
      [
        ['Black’s king is stuck in the centre on an open file', true, 'Correct. With a rook on e1 and Black uncastled, White’s attack comes first.'],
        ['Black has more pawns in the centre', false, 'Pawn count is equal; the real issue is the exposed black king on the open e-file.'],
        ['Nothing: the position is equal', false, 'Equal material does not mean an equal position. King safety and development matter.'],
      ],
      'King safety and development often outweigh small material differences.',
      'r1bqk2r/ppp2ppp/2n2n2/8/1b6/2N2N2/PPP2PPP/R1BQRBK1 b kq - 0 8',
    ),
  },
  // 6. Practical
  {
    id: 'd-queenattacked',
    section: 'practical',
    exercise: mv('d-queenattacked', 'r1bqkbnr/pppp1ppp/2n5/8/3QP3/8/PPP2PPP/RNB1KBNR w KQkq - 1 4', 'Your queen is attacked by the knight. Find a good square for it.', engine(['Qe3', 'Qa4', 'Qd1', 'Qc4', 'Qd3'], 80), ['Where is the queen safe from the knight and pawns?'], 'Any safe retreat is fine; Qe3 is common and keeps an eye on the centre. Squares like Qd5 or Qc5 can be hit again.'),
  },
  {
    id: 'd-scholar',
    section: 'practical',
    exercise: mv('d-scholar', 'r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR b KQkq - 3 3', 'Black to move. White threatens checkmate. Defend.', engine(['g6', 'Qe7', 'Qf6'], 100), ['Which square are the queen and bishop aiming at?'], 'White threatens Qxf7#. Moves like …g6, …Qe7 or …Qf6 defend; …Nf6?? allows mate.', { orientation: 'black', wrongMoveFeedback: { Nf6: 'Qxf7# — the knight does not cover f7.' } }),
  },
  {
    id: 'd-develop',
    section: 'practical',
    exercise: ch(
      'd-develop',
      'After 1.e4 e5, which move follows opening principles best?',
      [
        ['2.Nf3', true, 'Develops a piece and attacks the e5 pawn.'],
        ['2.Qh5', false, 'An early queen sortie can be chased with tempo (…Nc6, …g6, …Nf6).'],
        ['2.h4', false, 'A wing pawn move that does nothing for development.'],
      ],
      'Develop knights and bishops towards the centre first.',
      'rnbqkbnr/pppp1ppp/8/4p3/4P3/8/PPPP1PPP/RNBQKBNR w KQkq - 0 2',
    ),
  },
];

export interface DiagnosticProfile {
  overall: number;
  sectionScores: Record<DiagnosticSection, number>;
  strengths: DiagnosticSection[];
  weaknesses: DiagnosticSection[];
  /** Suggested place to start. Phase 0 can be marked as reviewed when the basics are solid. */
  recommendation: { canSkipFoundations: boolean; text: string };
}

export function scoreDiagnostic(answers: { questionId: string; correct: boolean }[]): DiagnosticProfile {
  const sectionScores = {} as Record<DiagnosticSection, number>;
  for (const s of DIAGNOSTIC_SECTIONS) {
    const items = DIAGNOSTIC.filter((d) => d.section === s.id);
    const right = items.filter((it) => answers.find((a) => a.questionId === it.id)?.correct).length;
    sectionScores[s.id] = items.length ? right / items.length : 0;
  }
  const values = Object.values(sectionScores);
  const overall = values.reduce((a, b) => a + b, 0) / values.length;
  const strengths = DIAGNOSTIC_SECTIONS.filter((s) => sectionScores[s.id] >= 0.75).map((s) => s.id);
  const weaknesses = DIAGNOSTIC_SECTIONS.filter((s) => sectionScores[s.id] < 0.5).map((s) => s.id);
  const basics = (sectionScores.rules + sectionScores.mates + sectionScores.values) / 3;
  const canSkipFoundations = basics >= 0.9;
  const text = canSkipFoundations
    ? 'You know the rules well. You may mark Phase 0 as reviewed and start with tactics, or work through it quickly as a refresher.'
    : 'Start with Phase 0: the foundations section will fill the gaps the diagnostic found.';
  return { overall, sectionScores, strengths, weaknesses, recommendation: { canSkipFoundations, text } };
}

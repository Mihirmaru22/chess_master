/**
 * Deterministic, pre-authored Socratic question trees (no language model).
 *
 * A tree is an ordered list of steps. Generic steps ("threats", "undefended",
 * "checks", "captures") are *computed from the position* with chess.js, so
 * the same tree works on any lesson, puzzle or game position and the answers
 * are always correct. "choice" steps are authored multiple-choice questions,
 * "candidate" asks for a move on the board, and "reflection" collects a short
 * written answer that is saved for later review.
 */
export type SocraticStep =
  | { kind: 'threats'; id: string; question: string }
  | { kind: 'undefended'; id: string; question: string; side: 'mine' | 'theirs' }
  | { kind: 'checks'; id: string; question: string }
  | { kind: 'captures'; id: string; question: string }
  | { kind: 'undeveloped'; id: string; question: string }
  | { kind: 'candidate'; id: string; question: string }
  | {
      kind: 'choice';
      id: string;
      question: string;
      options: { id: string; text: string; correct: boolean; feedback: string; errorTag?: string }[];
    }
  | { kind: 'reflection'; id: string; question: string; placeholder: string };

export interface SocraticTree {
  id: string;
  title: string;
  intro: string;
  steps: SocraticStep[];
}

const threats = (id = 'threats'): SocraticStep => ({ kind: 'threats', id, question: 'What is your opponent threatening?' });
const undefended = (side: 'mine' | 'theirs' = 'mine'): SocraticStep => ({
  kind: 'undefended',
  id: `undefended-${side}`,
  side,
  question: side === 'mine' ? 'Which of your pieces are currently undefended? (Click them, or choose "None".)' : "Which of your opponent's pieces are undefended?",
});
const checks: SocraticStep = { kind: 'checks', id: 'checks', question: 'Which of these moves give check? Select all of them.' };
const captures: SocraticStep = { kind: 'captures', id: 'captures', question: 'Which of these moves are captures? Select all of them.' };
const candidate: SocraticStep = { kind: 'candidate', id: 'candidate', question: 'Which candidate move addresses the position? Play it on the board.' };
const response: SocraticStep = {
  kind: 'reflection',
  id: 'response',
  question: "What happens after your opponent's strongest response?",
  placeholder: 'e.g. "If they play …Qxd4 I recapture with the knight and keep the extra piece."',
};

export const SOCRATIC_TREES: Record<string, SocraticTree> = {
  'full-scan': {
    id: 'full-scan',
    title: 'The six questions',
    intro: 'Ask these six questions before every important move. With practice they take a few seconds.',
    steps: [threats(), undefended('mine'), checks, captures, candidate, response],
  },
  'blunder-check': {
    id: 'blunder-check',
    title: 'Blunder check',
    intro: 'Most games at this level are decided by a piece left hanging. Check your own safety first.',
    steps: [
      threats(),
      undefended('mine'),
      candidate,
      {
        kind: 'reflection',
        id: 'after-move',
        question: 'After your move, which of your pieces could be captured for free?',
        placeholder: 'List any piece that would be undefended or attacked by something cheaper.',
      },
    ],
  },
  'tactic-scan': {
    id: 'tactic-scan',
    title: 'Tactic scan: checks, captures, threats',
    intro: 'Look at forcing moves first, for both sides. Forcing moves are where tactics hide.',
    steps: [checks, captures, undefended('theirs'), threats(), candidate],
  },
  'candidate-moves': {
    id: 'candidate-moves',
    title: 'Candidate moves',
    intro: 'Strong players list a few candidate moves before calculating any of them.',
    steps: [
      threats(),
      checks,
      captures,
      {
        kind: 'choice',
        id: 'order',
        question: 'In which order should you usually examine your candidates?',
        options: [
          { id: 'forcing', text: 'Checks, then captures, then threats, then quiet moves', correct: true, feedback: 'Right: forcing moves limit the replies, so they are quickest to calculate and most often decisive.' },
          { id: 'quiet', text: 'Quiet developing moves first', correct: false, feedback: 'Quiet moves matter, but you might miss a winning check or capture if you never look at forcing moves first.', errorTag: 'skips-forcing-moves' },
          { id: 'first', text: 'Just play the first move that looks good', correct: false, feedback: 'The first move you see is often not the best. Compare at least two or three candidates.', errorTag: 'first-move-impulse' },
        ],
      },
      candidate,
      response,
    ],
  },
  'opening-think': {
    id: 'opening-think',
    title: 'Opening thinking',
    intro: 'In the opening, ask what your opponent wants, then follow the principles.',
    steps: [
      threats(),
      { kind: 'undeveloped', id: 'undeveloped', question: 'Which of your knights and bishops are still on their starting squares?' },
      {
        kind: 'choice',
        id: 'priority',
        question: 'Without a tactic on the board, what is usually the priority in the opening?',
        options: [
          { id: 'develop', text: 'Develop a new minor piece, fight for the centre, castle', correct: true, feedback: 'Yes: each move should add a new piece to the game or make the king safe.' },
          { id: 'queen', text: 'Bring the queen out to attack', correct: false, feedback: 'An early queen is chased by minor pieces and you lose time.', errorTag: 'early-queen' },
          { id: 'pawns', text: 'Push the wing pawns to gain space', correct: false, feedback: 'Wing pawn moves rarely help development and can weaken your king.', errorTag: 'pawn-moves-in-opening' },
          { id: 'grab', text: 'Grab any pawn that is offered', correct: false, feedback: 'Free pawns can cost several tempi. Check what your opponent gets for it first.', errorTag: 'pawn-grabbing' },
        ],
      },
      candidate,
    ],
  },
  'endgame-think': {
    id: 'endgame-think',
    title: 'Endgame thinking',
    intro: 'In the endgame the king becomes a fighting piece and passed pawns decide.',
    steps: [
      threats(),
      {
        kind: 'choice',
        id: 'king',
        question: 'What should your king usually be doing in an endgame?',
        options: [
          { id: 'active', text: 'Walking towards the centre or the pawns', correct: true, feedback: 'Correct. With queens off, the king is safe and strong in the centre.' },
          { id: 'hide', text: 'Staying hidden in the corner', correct: false, feedback: 'With few pieces left there is little danger; a passive king often loses the race.', errorTag: 'passive-king' },
        ],
      },
      candidate,
      response,
    ],
  },
};

/** Thinking-error tags with human readable labels (for analytics). */
export const ERROR_TAG_LABELS: Record<string, string> = {
  'ignored-threat': 'Missed the opponent’s threat',
  'imagined-threat': 'Saw a threat that was not there',
  'missed-undefended': 'Missed an undefended piece',
  'wrong-undefended': 'Thought a defended piece was loose',
  'missed-check': 'Missed a checking move',
  'missed-capture': 'Missed a capture',
  'wrong-candidate': 'Chose a weaker candidate move',
  'skips-forcing-moves': 'Skips forcing moves',
  'first-move-impulse': 'Plays the first move seen',
  'early-queen': 'Early queen sorties',
  'pawn-moves-in-opening': 'Too many pawn moves in the opening',
  'pawn-grabbing': 'Pawn grabbing',
  'passive-king': 'Passive king in the endgame',
  'missed-undeveloped': 'Lost track of undeveloped pieces',
};

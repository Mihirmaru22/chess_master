import { Chess } from 'chess.js';
import type { Phase } from '../types';

export interface OpeningLine {
  eco: string;
  name: string;
  /** SAN moves separated by spaces. */
  moves: string;
  /** EPD of the final position (board, side, castling, ep). */
  epd: string;
}

let cache: Promise<OpeningLine[]> | null = null;
let byEpd: Map<string, OpeningLine> | null = null;

/** Lazily load the bundled CC0 Lichess opening names (offline-capable). */
export function loadOpenings(): Promise<OpeningLine[]> {
  if (!cache) {
    cache = import('./openings.json').then((m) => {
      const list = (m.default as unknown as { openings: OpeningLine[] }).openings;
      byEpd = new Map(list.map((o) => [o.epd, o]));
      return list;
    });
  }
  return cache;
}

export function epdOf(fen: string): string {
  return fen.split(' ').slice(0, 4).join(' ');
}

/** Identify the most specific named opening reached in a game. */
export async function identifyOpening(startFen: string, moves: readonly string[]): Promise<OpeningLine | null> {
  await loadOpenings();
  if (!byEpd) return null;
  const c = new Chess(startFen);
  let found: OpeningLine | null = byEpd.get(epdOf(c.fen())) ?? null;
  for (const m of moves.slice(0, 40)) {
    try {
      c.move(m);
    } catch {
      break;
    }
    const hit = byEpd.get(epdOf(c.fen()));
    if (hit) found = hit;
  }
  return found;
}

/** Synchronous lookup once loaded (returns null if not yet loaded). */
export function openingForFen(fen: string): OpeningLine | null {
  return byEpd?.get(epdOf(fen)) ?? null;
}

/** Beginner-friendly opening guides, introduced gradually by curriculum phase. */
export interface OpeningGuide {
  id: string;
  name: string;
  eco: string;
  side: 'w' | 'b';
  group: 'white' | 'black-vs-e4' | 'black-vs-d4';
  introducedIn: Phase;
  /** Main line in SAN. */
  mainLine: string[];
  summary: string;
  ideas: string[];
  commonMistakes: { moves: string[]; text: string }[];
  tactics: string[];
  variations: { name: string; moves: string[]; note: string }[];
  /** Model positions: ply into the main line (-1 = end of the main line). */
  modelPositions: { ply: number; caption: string }[];
}

export const OPENING_PRINCIPLES = [
  { title: 'Fight for the centre', text: 'Put pawns on e4/d4 (or e5/d5) and aim pieces at the central squares. Central pieces reach both wings quickly.' },
  { title: 'Develop knights and bishops', text: 'Bring out a new minor piece with almost every move. Knights usually before bishops; do not move the same piece twice without a reason.' },
  { title: 'Castle early', text: 'Castle within the first 10 moves to tuck your king away and connect your rooks.' },
  { title: 'Do not bring the queen out too early', text: 'An early queen gets chased by minor pieces, and you lose time while your opponent develops.' },
  { title: 'Connect your rooks', text: 'Once minor pieces are out and the king is castled, move the queen one square so the rooks see each other.' },
  { title: 'Do not grab pawns at the cost of development', text: 'A pawn is worth less than three lost tempi in the opening. Check what your opponent gets in return.' },
];

export const OPENING_GUIDES: OpeningGuide[] = [
  {
    id: 'italian',
    name: 'Italian Game (Giuoco Piano)',
    eco: 'C50',
    side: 'w',
    group: 'white',
    introducedIn: 1,
    mainLine: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'c3', 'Nf6', 'd3', 'd6', 'O-O', 'O-O'],
    summary: 'White develops quickly, aims the bishop at f7 and prepares d4 with c3. It follows every opening principle, which makes it ideal for learning.',
    ideas: ['The bishop on c4 eyes the weak f7 square.', 'c3 prepares d4 to build a big centre.', 'Castle quickly, then play Re1, Nbd2-f1-g3 in the slow lines.'],
    commonMistakes: [
      { moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'Ng5'], text: 'Attacking f7 with one piece (Ng5) before development is premature: Black simply plays ...Nh6 or ...d5 ideas and White has wasted time.' },
      { moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nd4', 'Nxe5'], text: 'Taking the pawn on e5 after ...Nd4 falls into a trap: ...Qg5 attacks the knight and g2 at the same time.' },
    ],
    tactics: ['Bxf7+ sacrifices when the black king is still in the centre.', 'The fork trick ...Nxe4 followed by ...d5 for Black.', 'Pins on the a2–g8 diagonal against f7.'],
    variations: [
      { name: 'Two Knights Defence', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Nf6'], note: 'Black counter-attacks e4. Beginners should answer with d3 to keep things calm.' },
      { name: 'Evans Gambit', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bc4', 'Bc5', 'b4'], note: 'A pawn sacrifice for fast development and a strong centre.' },
    ],
    modelPositions: [{ ply: -1, caption: 'Both sides have developed and castled — a typical calm Italian middlegame.' }],
  },
  {
    id: 'london',
    name: 'London System',
    eco: 'D02',
    side: 'w',
    group: 'white',
    introducedIn: 2,
    mainLine: ['d4', 'd5', 'Bf4', 'Nf6', 'e3', 'e6', 'Nf3', 'c5', 'c3', 'Nc6', 'Nbd2', 'Bd6', 'Bg3', 'O-O', 'Bd3'],
    summary: 'A solid system: pawns on d4/e3/c3, bishop outside the pawn chain on f4. Easy to learn and hard to beat quickly.',
    ideas: ['Develop the dark-squared bishop before playing e3.', 'Support e4 later with Nbd2 and Bd3.', 'Ne5 and a kingside attack are common plans.'],
    commonMistakes: [{ moves: ['d4', 'd5', 'Bf4', 'c5', 'e3', 'Qb6', 'Nc3'], text: 'Ignoring ...Qb6 pressure on b2. Answer with Nc3 or Qc1 with care — Bxb8? gives up the bishop pair, and leaving b2 hanging loses a pawn.' }],
    tactics: ['Ne5 with Qf3/Qh5 attacking ideas.', 'Watch for ...Qb6 hitting b2 and d4 together.'],
    variations: [{ name: 'Against ...g6 (King’s Indian setups)', moves: ['d4', 'Nf6', 'Bf4', 'g6', 'e3', 'Bg7', 'Nf3', 'O-O', 'Be2'], note: 'Keep the same setup; play h3 to keep the bishop.' }],
    modelPositions: [{ ply: -1, caption: 'The London structure: pawns on c3–d4–e3, bishops on d3 and g3.' }],
  },
  {
    id: 'qgd',
    name: "Queen's Gambit Declined",
    eco: 'D37',
    side: 'b',
    group: 'black-vs-d4',
    introducedIn: 2,
    mainLine: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Nf3', 'Be7', 'Bg5', 'O-O', 'e3', 'h6', 'Bh4', 'b6'],
    summary: 'Black keeps a strong pawn on d5 and develops calmly. One of the most respected defences in chess.',
    ideas: ['Hold the d5 point with ...e6.', 'Free your position later with ...c5 or ...dxc4 and ...c5.', 'The light-squared bishop is the problem piece; ...b6 and ...Bb7 is one solution.'],
    commonMistakes: [{ moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'Bg5', 'Nbd7', 'cxd5', 'exd5', 'Nxd5'], text: 'The Elephant Trap: after Nxd5?? Nxd5! Bxd8 Bb4+ Black wins a piece because Qd2 is forced.' }],
    tactics: ['The pin Bg5 against the f6 knight.', 'Elephant Trap for Black.'],
    variations: [{ name: 'Exchange Variation', moves: ['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6', 'cxd5', 'exd5'], note: 'White aims for a minority attack with b4–b5 on the queenside.' }],
    modelPositions: [{ ply: -1, caption: 'Classic QGD: solid centre on d5, both sides developing.' }],
  },
  {
    id: 'caro-kann',
    name: 'Caro-Kann Defence',
    eco: 'B18',
    side: 'b',
    group: 'black-vs-e4',
    introducedIn: 2,
    mainLine: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Bf5', 'Ng3', 'Bg6', 'h4', 'h6', 'Nf3', 'Nd7'],
    summary: 'Black supports ...d5 with ...c6, gets the light-squared bishop out before ...e6 and reaches a very solid position.',
    ideas: ['…c6 and …d5 challenge the centre immediately.', 'Develop the bishop to f5 before closing it in with …e6.', 'Simple development and a safe king.'],
    commonMistakes: [{ moves: ['e4', 'c6', 'd4', 'd5', 'Nc3', 'dxe4', 'Nxe4', 'Nd7', 'Qe2', 'Ngf6'], text: 'After Qe2, ...Ngf6?? allows Nd6# — a smothered mate! Watch the d6 square.' }],
    tactics: ['Nd6# smothered mate trap.', 'h4–h5 harassing the g6 bishop.'],
    variations: [{ name: 'Advance Variation', moves: ['e4', 'c6', 'd4', 'd5', 'e5', 'Bf5'], note: 'Black gets the bishop out first, then plays ...e6 and ...c5.' }],
    modelPositions: [{ ply: -1, caption: 'Solid Caro-Kann structure — Black has no weaknesses.' }],
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian Defence',
    eco: 'B01',
    side: 'b',
    group: 'black-vs-e4',
    introducedIn: 3,
    mainLine: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qa5', 'd4', 'Nf6', 'Nf3', 'c6', 'Bc4', 'Bf5'],
    summary: 'Black challenges e4 at once. The queen comes out early — an exception that works because it can retreat to a5 safely.',
    ideas: ['Queen to a5 keeps pressure on the e1–a5 diagonal.', '…c6 gives the queen an escape and supports …Bf5.'],
    commonMistakes: [{ moves: ['e4', 'd5', 'exd5', 'Qxd5', 'Nc3', 'Qe5+'], text: 'Checking for no reason with ...Qe5+ loses time after Be2 and the queen is exposed to d4/Nf3.' }],
    tactics: ['Watch for Bd2 + Nd5 discovering an attack on the queen on a5.'],
    variations: [{ name: 'Modern (2...Nf6)', moves: ['e4', 'd5', 'exd5', 'Nf6'], note: 'Black recaptures later with the knight, avoiding early queen moves.' }],
    modelPositions: [{ ply: -1, caption: 'Typical Scandinavian: queen on a5, bishop on f5, solid pawns.' }],
  },
  {
    id: 'ruy-lopez',
    name: 'Ruy Lopez (Spanish Game)',
    eco: 'C84',
    side: 'w',
    group: 'white',
    introducedIn: 3,
    mainLine: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Ba4', 'Nf6', 'O-O', 'Be7', 'Re1', 'b5', 'Bb3', 'd6', 'c3', 'O-O'],
    summary: 'White pressures the knight that defends e5. A deep strategic opening, best learned after the Italian.',
    ideas: ['Bb5 indirectly attacks e5.', 'c3 and d4 build the ideal centre.', 'The bishop retreats to b3/c2 when chased.'],
    commonMistakes: [{ moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'a6', 'Bxc6', 'dxc6', 'Nxe5', 'Qd4'], text: 'After the exchange, Nxe5? is met by ...Qd4 forking the knight and e4: the pawn is regained with a good game.' }],
    tactics: ['The Noah’s Ark trap: ...c5–c4 trapping the bishop on b3.', 'Nxe5 tricks once the c6 knight is exchanged.'],
    variations: [{ name: 'Berlin Defence', moves: ['e4', 'e5', 'Nf3', 'Nc6', 'Bb5', 'Nf6'], note: 'A solid defence leading to early simplification.' }],
    modelPositions: [{ ply: -1, caption: 'Closed Ruy Lopez: White prepares d4 and h3.' }],
  },
  {
    id: 'slav',
    name: 'Slav Defence',
    eco: 'D10',
    side: 'b',
    group: 'black-vs-d4',
    introducedIn: 3,
    mainLine: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'a4', 'Bf5', 'e3', 'e6', 'Bxc4', 'Bb4'],
    summary: 'Black supports d5 with ...c6 and keeps the light-squared bishop free to develop.',
    ideas: ['…c6 keeps the c8 bishop free.', 'Taking on c4 and developing the bishop to f5 or g4.'],
    commonMistakes: [{ moves: ['d4', 'd5', 'c4', 'c6', 'Nf3', 'Nf6', 'Nc3', 'dxc4', 'e4', 'b5'], text: 'Clinging to the c4 pawn with ...b5 can work, but beginners often over-extend; developing pieces is simpler.' }],
    tactics: ['Pins with ...Bb4 against the c3 knight.'],
    variations: [{ name: 'Exchange Slav', moves: ['d4', 'd5', 'c4', 'c6', 'cxd5', 'cxd5'], note: 'Symmetrical and quiet; develop naturally.' }],
    modelPositions: [{ ply: -1, caption: 'Main-line Slav: Black has developed actively.' }],
  },
  {
    id: 'french',
    name: 'French Defence',
    eco: 'C11',
    side: 'b',
    group: 'black-vs-e4',
    introducedIn: 3,
    mainLine: ['e4', 'e6', 'd4', 'd5', 'Nc3', 'Nf6', 'e5', 'Nfd7', 'f4', 'c5', 'Nf3', 'Nc6', 'Be3'],
    summary: 'Black builds a solid wall with ...e6 and ...d5, then attacks White’s centre with ...c5 and ...f6.',
    ideas: ['Strike the pawn chain at its base with ...c5.', 'The light-squared bishop is often passive — plan ...b6/...Ba6 or ...Bd7.'],
    commonMistakes: [{ moves: ['e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Qb6', 'Nf3', 'Bd7', 'Be2', 'Bb5'], text: 'Trading the "bad" bishop is fine, but neglecting development and king safety while doing it is not.' }],
    tactics: ['The Greek gift Bxh7+ is a recurring danger once Black castles short.'],
    variations: [{ name: 'Advance Variation', moves: ['e4', 'e6', 'd4', 'd5', 'e5', 'c5', 'c3', 'Nc6', 'Nf3', 'Qb6'], note: 'Black piles up on d4.' }],
    modelPositions: [{ ply: -1, caption: 'Steinitz Variation: tension in the centre.' }],
  },
];

export const COMMON_TRAPS = [
  { name: "Scholar's Mate", moves: ['e4', 'e5', 'Bc4', 'Nc6', 'Qh5', 'Nf6', 'Qxf7#'], lesson: 'Defend f7 with ...Qe7 or ...g6 (after ...Nc6) — and never ignore a queen + bishop aiming at f7.' },
  { name: "Fool's Mate", moves: ['f3', 'e5', 'g4', 'Qh4#'], lesson: 'Moving the f- and g-pawns early opens the diagonal to your king.' },
  { name: "Légal's Mate", moves: ['e4', 'e5', 'Nf3', 'd6', 'Bc4', 'Bg4', 'Nc3', 'g6', 'Nxe5', 'Bxd1', 'Bxf7+', 'Ke7', 'Nd5#'], lesson: 'A pin is not absolute if the pinned piece can make a bigger threat. Black should not grab the queen.' },
];

/** FEN after `ply` moves of a SAN line (-1 = whole line). Throws on illegal lines. */
export function fenAfter(moves: readonly string[], ply = -1): string {
  const c = new Chess();
  const n = ply < 0 ? moves.length : Math.min(ply, moves.length);
  for (let i = 0; i < n; i++) c.move(moves[i]!);
  return c.fen();
}

export interface BookMove {
  san: string;
  /** Named openings reached directly by this move (if any). */
  names: string[];
  /** Number of named lines in the bundled book that continue with this move. */
  lines: number;
}

let continuationIndex: Promise<Map<string, Map<string, { names: Set<string>; lines: number }>>> | null = null;

/**
 * Build (once) an index EPD → next SAN moves from the bundled opening names.
 * This is a catalogue of named lines — it carries NO popularity or results.
 */
function buildContinuations() {
  if (!continuationIndex) {
    continuationIndex = loadOpenings().then((list) => {
      const idx = new Map<string, Map<string, { names: Set<string>; lines: number }>>();
      for (const o of list) {
        const c = new Chess();
        const moves = o.moves.split(' ');
        for (let i = 0; i < moves.length; i++) {
          const epd = epdOf(c.fen());
          let san: string;
          try {
            san = c.move(moves[i]!).san;
          } catch {
            break;
          }
          const m = idx.get(epd) ?? new Map();
          const e = m.get(san) ?? { names: new Set<string>(), lines: 0 };
          e.lines++;
          if (i === moves.length - 1) e.names.add(o.name);
          m.set(san, e);
          idx.set(epd, m);
        }
      }
      return idx;
    });
  }
  return continuationIndex;
}

export async function bookContinuations(fen: string): Promise<BookMove[]> {
  const idx = await buildContinuations();
  const m = idx.get(epdOf(fen));
  if (!m) return [];
  return [...m.entries()].map(([san, e]) => ({ san, names: [...e.names], lines: e.lines })).sort((a, b) => b.lines - a.lines || a.san.localeCompare(b.san));
}

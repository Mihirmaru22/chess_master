import type { Puzzle } from '../types';

/**
 * The bundled puzzle set is loaded lazily (it is a separate JSON chunk that the
 * service worker precaches for offline use). See scripts/build-puzzles.mjs and
 * src/content/puzzles/README.md for source and licence.
 */
let cache: Promise<Puzzle[]> | null = null;

export function loadPuzzles(): Promise<Puzzle[]> {
  if (!cache) {
    cache = import('./puzzles.json').then((m) => (m.default as unknown as { puzzles: Puzzle[] }).puzzles).catch((e) => {
      cache = null;
      throw e;
    });
  }
  return cache;
}

export const PUZZLE_THEMES: { id: string; label: string; lichessTheme: string }[] = [
  { id: 'fork', label: 'Fork', lichessTheme: 'fork' },
  { id: 'pin', label: 'Pin', lichessTheme: 'pin' },
  { id: 'skewer', label: 'Skewer', lichessTheme: 'skewer' },
  { id: 'discoveredAttack', label: 'Discovered attack', lichessTheme: 'discoveredAttack' },
  { id: 'doubleCheck', label: 'Double check', lichessTheme: 'doubleCheck' },
  { id: 'deflection', label: 'Deflection', lichessTheme: 'deflection' },
  { id: 'attraction', label: 'Attraction', lichessTheme: 'attraction' },
  { id: 'capturingDefender', label: 'Removal of the defender', lichessTheme: 'capturingDefender' },
  { id: 'backRankMate', label: 'Back-rank mate', lichessTheme: 'backRankMate' },
  { id: 'mate', label: 'Mating patterns', lichessTheme: 'mate' },
  { id: 'hangingPiece', label: 'Hanging piece', lichessTheme: 'hangingPiece' },
  { id: 'defensiveMove', label: 'Defensive tactics', lichessTheme: 'defensiveMove' },
  { id: 'mateIn1', label: 'Mate in one', lichessTheme: 'mateIn1' },
  { id: 'mateIn2', label: 'Mate in two', lichessTheme: 'mateIn2' },
  { id: 'mateIn3', label: 'Mate in three', lichessTheme: 'mateIn3' },
];

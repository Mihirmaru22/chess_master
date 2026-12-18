import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { LESSONS, PHASES } from './curriculum';
import { ENDGAMES } from './endgames';
import { OPENING_GUIDES, COMMON_TRAPS, fenAfter } from './openings';
import { checkFen } from '../chess/validation';
import { sanToMove } from '../chess/game';
import { mainAnswer } from '../learning/exercise';
import type { Exercise } from './types';
import { DIAGNOSTIC } from './diagnostic';
import { SOCRATIC_TREES } from './socratic';
import { EXTERNAL_TASKS } from './external';

function checkExercise(ex: Exercise, where: string) {
  if ('fen' in ex && ex.fen) expect(checkFen(ex.fen).ok, `${where}: invalid FEN ${ex.fen}`).toBe(true);
  if (ex.kind === 'move') {
    if (ex.accept.kind !== 'mate') {
      for (const m of ex.accept.moves) expect(sanToMove(ex.fen, m), `${where}: illegal accepted move ${m}`).not.toBeNull();
    } else {
      expect(mainAnswer(ex), `${where}: no mate available`).not.toBeNull();
    }
    expect(ex.hints.length).toBeGreaterThan(0);
  }
  if (ex.kind === 'squares') {
    expect(ex.answer.length, `${where}: empty answer`).toBeGreaterThan(0);
    for (const s of ex.answer) expect(s).toMatch(/^[a-h][1-8]$/);
  }
  if (ex.kind === 'choice') expect(ex.options.filter((o) => o.correct).length, `${where}: needs exactly one correct option`).toBe(1);
}

describe('curriculum content', () => {
  it('has every phase and a fixed order with unique ids', () => {
    expect(PHASES.map((p) => p.phase)).toEqual([0, 1, 2, 3, 4]);
    expect(new Set(LESSONS.map((l) => l.id)).size).toBe(LESSONS.length);
    for (const p of PHASES) expect(LESSONS.filter((l) => l.phase === p.phase).length).toBeGreaterThanOrEqual(8);
  });

  it('every lesson has all ten structural parts', () => {
    for (const l of LESSONS) {
      expect(l.objective, l.id).toBeTruthy();
      expect(l.explanation.length, l.id).toBeGreaterThan(0);
      expect(checkFen(l.demo.fen).ok, `${l.id} demo`).toBe(true);
      expect(checkFen(l.explore.fen).ok, `${l.id} explore`).toBe(true);
      checkExercise(l.guided, `${l.id} guided`);
      checkExercise(l.challenge, `${l.id} challenge`);
      expect(l.solutionExplanation, l.id).toBeTruthy();
      expect(l.quiz.length, l.id).toBeGreaterThan(0);
      for (const q of l.quiz) {
        expect(q.options.filter((o) => o.correct).length, `${l.id} quiz ${q.id}`).toBe(1);
        if (q.fen) expect(checkFen(q.fen).ok).toBe(true);
      }
      expect(l.estimatedMinutes).toBeLessThanOrEqual(15);
    }
  });

  it('demo step moves are legal', () => {
    for (const l of LESSONS) {
      const c = new Chess(l.demo.fen);
      for (const s of l.demo.steps ?? []) expect(() => c.move(s.move), `${l.id}: ${s.move}`).not.toThrow();
    }
  });

  it('socratic trees referenced by lessons exist', () => {
    for (const l of LESSONS) if (l.socraticTree) expect(SOCRATIC_TREES[l.socraticTree], l.id).toBeDefined();
  });
});

describe('endgames, openings and other content', () => {
  it('endgame positions are valid', () => {
    expect(new Set(ENDGAMES.map((e) => e.id)).size).toBe(ENDGAMES.length);
    for (const e of ENDGAMES) {
      expect(checkFen(e.fen).ok, e.id).toBe(true);
      for (const a of e.answers ?? []) expect(sanToMove(e.fen, a), `${e.id} ${a}`).not.toBeNull();
      if (e.goal === 'move') expect(e.answers?.length).toBeGreaterThan(0);
    }
  });

  it('opening guides and traps are legal move sequences', () => {
    for (const g of OPENING_GUIDES) {
      expect(() => fenAfter(g.mainLine), g.id).not.toThrow();
      for (const m of g.commonMistakes) expect(() => fenAfter(m.moves), `${g.id} mistake`).not.toThrow();
      for (const v of g.variations) expect(() => fenAfter(v.moves), `${g.id} ${v.name}`).not.toThrow();
    }
    for (const t of COMMON_TRAPS) expect(() => fenAfter(t.moves), t.name).not.toThrow();
  });

  it('diagnostic questions are well formed', () => {
    const sections = new Set(DIAGNOSTIC.map((d) => d.section));
    expect(sections.size).toBe(6);
    for (const d of DIAGNOSTIC) checkExercise(d.exercise, d.id);
  });

  it('external tasks link only to official https domains', () => {
    const allowed = /^https:\/\/(lichess\.org|www\.chess\.com|chesstempo\.com|decodechess\.com)\//;
    for (const t of EXTERNAL_TASKS) {
      expect(t.url, t.id).toMatch(allowed);
      expect(t.reason.length).toBeGreaterThan(10);
    }
  });
});

describe('puzzle dataset (Lichess CC0 subset)', () => {
  it('every bundled puzzle is attributed and replays legally from its FEN', async () => {
    const data = (await import('./puzzles/puzzles.json')).default as {
      license?: string;
      puzzles: { id: string; fen: string; moves: string[]; rating: number; themes: string[]; url: string }[];
    };
    if (data.puzzles.length === 0) return; // not generated yet: nothing is fabricated in its place
    expect(data.license).toMatch(/CC0/);
    const ids = new Set<string>();
    for (const p of data.puzzles) {
      expect(ids.has(p.id), p.id).toBe(false);
      ids.add(p.id);
      expect(p.url, p.id).toBe(`https://lichess.org/training/${p.id}`);
      expect(p.moves.length, p.id).toBeGreaterThanOrEqual(2);
      const c = new Chess(p.fen);
      for (const uci of p.moves) {
        c.move({ from: uci.slice(0, 2), to: uci.slice(2, 4), promotion: uci[4] });
      }
      if (p.themes.some((t) => /^mateIn\d$/.test(t))) expect(c.isCheckmate(), p.id).toBe(true);
    }
  });
});

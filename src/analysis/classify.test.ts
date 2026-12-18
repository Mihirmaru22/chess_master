import { describe, expect, it } from 'vitest';
import { classifyMove, accuracyFromLosses, gamePhase, DEFAULT_THRESHOLDS } from './classify';
import { parseInfo, parseBestMove, formatScore, winPercent, toWhitePov } from '../engine/uci';

const base = { color: 'w' as const, playedUci: 'a2a3', bestUci: 'e2e4', legalMoveCount: 20, bestIsForcing: false, ply: 20, phase: 'middlegame' as const };

describe('move classification', () => {
  it('does not penalise small differences', () => {
    const r = classifyMove({ ...base, before: { type: 'cp', value: 30 }, after: { type: 'cp', value: 10 } });
    expect(r.classification).toBe('good');
  });
  it('classifies inaccuracy, mistake and blunder by win-% loss', () => {
    expect(classifyMove({ ...base, before: { type: 'cp', value: 0 }, after: { type: 'cp', value: -60 } }).classification).toBe('inaccuracy');
    expect(classifyMove({ ...base, before: { type: 'cp', value: 0 }, after: { type: 'cp', value: -120 } }).classification).toBe('mistake');
    expect(classifyMove({ ...base, before: { type: 'cp', value: 0 }, after: { type: 'cp', value: -300 } }).classification).toBe('blunder');
  });
  it('does not call a move a mistake when the position stays completely winning', () => {
    const r = classifyMove({ ...base, before: { type: 'cp', value: 900 }, after: { type: 'cp', value: 650 } });
    expect(r.classification).toBe('good');
  });
  it('handles Black’s perspective', () => {
    const r = classifyMove({ ...base, color: 'b', before: { type: 'cp', value: 0 }, after: { type: 'cp', value: 300 } });
    expect(r.classification).toBe('blunder');
  });
  it('tags missed and allowed mates', () => {
    const missed = classifyMove({ ...base, before: { type: 'mate', value: 2 }, after: { type: 'cp', value: 300 } });
    expect(missed.tags).toContain('missed-mate');
    const allowed = classifyMove({ ...base, before: { type: 'cp', value: 50 }, after: { type: 'mate', value: -3 } });
    expect(allowed.classification).toBe('blunder');
    expect(allowed.tags).toContain('allowed-mate');
  });
  it('tags missed tactics, missed defences, opening and endgame errors', () => {
    expect(classifyMove({ ...base, bestIsForcing: true, before: { type: 'cp', value: 250 }, after: { type: 'cp', value: 0 } }).tags).toContain('missed-tactic');
    expect(classifyMove({ ...base, before: { type: 'cp', value: -150 }, after: { type: 'cp', value: -500 } }).tags).toContain('missed-defense');
    expect(classifyMove({ ...base, phase: 'opening', before: { type: 'cp', value: 0 }, after: { type: 'cp', value: -300 } }).tags).toContain('opening');
    expect(classifyMove({ ...base, phase: 'endgame', before: { type: 'cp', value: 0 }, after: { type: 'cp', value: -300 } }).tags).toContain('endgame');
  });
  it('marks best and forced moves', () => {
    expect(classifyMove({ ...base, playedUci: 'e2e4', before: { type: 'cp', value: 0 }, after: { type: 'cp', value: 0 } }).classification).toBe('best');
    expect(classifyMove({ ...base, legalMoveCount: 1, before: { type: 'cp', value: 0 }, after: { type: 'cp', value: -900 } }).classification).toBe('forced');
  });
  it('thresholds are configurable', () => {
    const strict = { ...DEFAULT_THRESHOLDS, inaccuracy: 1 };
    expect(classifyMove({ ...base, before: { type: 'cp', value: 30 }, after: { type: 'cp', value: 10 } }, strict).classification).toBe('inaccuracy');
  });
  it('accuracy is 100 with no loss and drops with losses', () => {
    expect(accuracyFromLosses([0, 0])).toBe(100);
    expect(accuracyFromLosses([20, 30])).toBeLessThan(50);
  });
  it('detects game phases', () => {
    expect(gamePhase('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1')).toBe('opening');
    expect(gamePhase('8/5pk1/8/8/8/8/5PK1/3R4 w - - 0 40')).toBe('endgame');
  });
});

describe('UCI parsing', () => {
  it('parses info lines with cp, mate, bounds and pv', () => {
    const i = parseInfo('info depth 12 seldepth 18 multipv 2 score cp -34 nodes 1000 nps 50000 time 20 pv e7e5 g1f3')!;
    expect(i.depth).toBe(12);
    expect(i.multipv).toBe(2);
    expect(i.score).toEqual({ type: 'cp', value: -34 });
    expect(i.pv).toEqual(['e7e5', 'g1f3']);
    expect(parseInfo('info depth 5 score mate -3 upperbound pv a1a2')!.bound).toBe('upper');
    expect(parseInfo('info string NNUE enabled')).toBeNull();
    expect(parseInfo('info depth 10 currmove e2e4 currmovenumber 1')).toBeNull();
  });
  it('parses bestmove', () => {
    expect(parseBestMove('bestmove e2e4 ponder e7e5')).toEqual({ best: 'e2e4', ponder: 'e7e5' });
    expect(parseBestMove('bestmove (none)')).toEqual({ best: null });
  });
  it('formats scores and converts perspective', () => {
    expect(formatScore({ type: 'cp', value: 125 })).toBe('+1.25');
    expect(formatScore({ type: 'mate', value: -2 })).toBe('#-2');
    expect(toWhitePov({ type: 'cp', value: 50 }, 'b')).toEqual({ type: 'cp', value: -50 });
    expect(winPercent(0)).toBe(50);
    expect(winPercent(1000)).toBeGreaterThan(95);
  });
});

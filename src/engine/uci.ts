/** Parsing helpers for the UCI protocol (engine → GUI messages). */

export type Score = { type: 'cp'; value: number } | { type: 'mate'; value: number };

export interface InfoLine {
  depth: number;
  seldepth?: number;
  multipv: number;
  /** Score from the point of view of the side to move. */
  score?: Score;
  bound?: 'lower' | 'upper';
  nodes?: number;
  nps?: number;
  time?: number;
  pv: string[];
  wdl?: [number, number, number];
}

export function parseInfo(line: string): InfoLine | null {
  if (!line.startsWith('info ')) return null;
  const tokens = line.trim().split(/\s+/);
  if (!tokens.includes('depth') || tokens.includes('currmove')) return null;
  const info: InfoLine = { depth: 0, multipv: 1, pv: [] };
  for (let i = 1; i < tokens.length; i++) {
    const t = tokens[i];
    const next = tokens[i + 1];
    switch (t) {
      case 'depth':
        info.depth = Number(next);
        i++;
        break;
      case 'seldepth':
        info.seldepth = Number(next);
        i++;
        break;
      case 'multipv':
        info.multipv = Number(next);
        i++;
        break;
      case 'nodes':
        info.nodes = Number(next);
        i++;
        break;
      case 'nps':
        info.nps = Number(next);
        i++;
        break;
      case 'time':
        info.time = Number(next);
        i++;
        break;
      case 'score': {
        const kind = tokens[i + 1];
        const val = Number(tokens[i + 2]);
        if ((kind === 'cp' || kind === 'mate') && Number.isFinite(val)) info.score = { type: kind, value: val };
        i += 2;
        const b = tokens[i + 1];
        if (b === 'lowerbound' || b === 'upperbound') {
          info.bound = b === 'lowerbound' ? 'lower' : 'upper';
          i++;
        }
        break;
      }
      case 'wdl':
        info.wdl = [Number(tokens[i + 1]), Number(tokens[i + 2]), Number(tokens[i + 3])];
        i += 3;
        break;
      case 'pv':
        info.pv = tokens.slice(i + 1);
        i = tokens.length;
        break;
      default:
        break;
    }
  }
  if (!Number.isFinite(info.depth) || info.depth <= 0) return null;
  return info;
}

export function parseBestMove(line: string): { best: string | null; ponder?: string } | null {
  const m = /^bestmove\s+(\S+)(?:\s+ponder\s+(\S+))?/.exec(line.trim());
  if (!m) return null;
  const best = m[1] === '(none)' || m[1] === '0000' ? null : m[1]!;
  return m[2] ? { best, ponder: m[2] } : { best };
}

/** Convert a side-to-move score to White's point of view. */
export function toWhitePov(score: Score, sideToMove: 'w' | 'b'): Score {
  if (sideToMove === 'w') return score;
  return { type: score.type, value: -score.value };
}

/** Human readable score: "+1.25", "-0.40", "#3", "#-2". */
export function formatScore(score: Score | undefined): string {
  if (!score) return '…';
  if (score.type === 'mate') return score.value === 0 ? '#' : `#${score.value}`;
  if (Math.abs(score.value) >= 100000) return score.value > 0 ? '1-0' : '0-1';
  const v = score.value / 100;
  return `${v > 0 ? '+' : ''}${v.toFixed(2)}`;
}

/** Map a score to centipawns for arithmetic; mates map to ±(10000 - distance). */
export function scoreToCp(score: Score): number {
  if (score.type === 'cp') return score.value;
  if (score.value === 0) return -10000;
  return score.value > 0 ? 10000 - score.value * 10 : -10000 - score.value * 10;
}

/**
 * Expected score (win probability incl. half of draws) in percent for the side
 * whose POV the centipawn value is given in. Uses the logistic model published
 * by Lichess for its accuracy metric. It is a statistical model of practical
 * chances, not an exact truth.
 */
export function winPercent(cp: number): number {
  const c = Math.max(-1000, Math.min(1000, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * c)) - 1);
}

export function scoreWinPercent(score: Score): number {
  if (score.type === 'mate') return score.value > 0 ? 100 : 0;
  // ±100000 cp is used as the "checkmate on the board" sentinel.
  if (Math.abs(score.value) >= 100000) return score.value > 0 ? 100 : 0;
  return winPercent(score.value);
}

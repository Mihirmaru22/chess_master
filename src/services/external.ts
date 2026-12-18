/**
 * Clients for documented, public, read-only platform APIs.
 *
 *  - Lichess: https://lichess.org/api — public user data, public games export,
 *    opening explorer (explorer.lichess.ovh). An optional personal token from
 *    Settings is sent ONLY to Lichess hosts, never anywhere else.
 *  - Chess.com: Published-Data API https://api.chess.com/pub/… — public
 *    profile stats and public game archives only. No login, no private data.
 *
 * Nothing here scrapes pages or uses undocumented endpoints. Every call is
 * user-initiated, has a timeout and returns a clear error when offline.
 */
import { db } from '../db/schema';

export class ExternalError extends Error {
  constructor(
    message: string,
    readonly status?: number,
  ) {
    super(message);
  }
}

const USERNAME_RE = /^[A-Za-z0-9][A-Za-z0-9_-]{1,29}$/;
export function validUsername(u: string): boolean {
  return USERNAME_RE.test(u.trim());
}

async function getJson<T>(url: string, init: RequestInit = {}, timeoutMs = 12_000): Promise<T> {
  if (typeof navigator !== 'undefined' && navigator.onLine === false) throw new ExternalError('You are offline. This feature needs an internet connection.');
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...init, signal: ctrl.signal, credentials: 'omit', referrerPolicy: 'no-referrer' });
    if (res.status === 404) throw new ExternalError('Not found — check the username.', 404);
    if (res.status === 401 || res.status === 403) throw new ExternalError('The service requires authentication for this request.', res.status);
    if (res.status === 429) throw new ExternalError('Rate limited by the service. Please wait a minute and try again.', 429);
    if (!res.ok) throw new ExternalError(`The service responded with HTTP ${res.status}.`, res.status);
    return (await res.json()) as T;
  } catch (e) {
    if (e instanceof ExternalError) throw e;
    if (e instanceof DOMException && e.name === 'AbortError') throw new ExternalError('The request timed out.');
    throw new ExternalError('Could not reach the service (network error or blocked by the browser).');
  } finally {
    clearTimeout(t);
  }
}

export interface PlatformRating {
  source: string;
  label: string;
  rating: number;
  games?: number;
  provisional?: boolean;
}

interface LichessPerf {
  rating: number;
  games: number;
  prov?: boolean;
}

export async function fetchLichessRatings(username: string): Promise<PlatformRating[]> {
  if (!validUsername(username)) throw new ExternalError('That does not look like a valid Lichess username.');
  const data = await getJson<{ perfs?: Record<string, LichessPerf>; disabled?: boolean }>(`https://lichess.org/api/user/${encodeURIComponent(username.trim())}`);
  if (data.disabled) throw new ExternalError('This Lichess account is closed.');
  const out: PlatformRating[] = [];
  for (const key of ['rapid', 'classical', 'blitz', 'bullet', 'puzzle'] as const) {
    const p = data.perfs?.[key];
    if (p && p.games > 0) out.push({ source: `lichess-${key}`, label: `Lichess ${key}`, rating: p.rating, games: p.games, provisional: Boolean(p.prov) });
  }
  return out;
}

interface ChessComStat {
  last?: { rating: number };
  record?: { win: number; loss: number; draw: number };
}

export async function fetchChessComRatings(username: string): Promise<PlatformRating[]> {
  if (!validUsername(username)) throw new ExternalError('That does not look like a valid Chess.com username.');
  const data = await getJson<Record<string, ChessComStat & { highest?: { rating: number } }>>(`https://api.chess.com/pub/player/${encodeURIComponent(username.trim().toLowerCase())}/stats`);
  const out: PlatformRating[] = [];
  for (const [key, label] of [
    ['chess_rapid', 'Chess.com rapid'],
    ['chess_blitz', 'Chess.com blitz'],
    ['chess_bullet', 'Chess.com bullet'],
    ['chess_daily', 'Chess.com daily'],
  ] as const) {
    const s = data[key];
    if (s?.last?.rating) {
      const games = s.record ? s.record.win + s.record.loss + s.record.draw : undefined;
      out.push({ source: `chesscom-${key.replace('chess_', '')}`, label, rating: s.last.rating, ...(games !== undefined ? { games } : {}) });
    }
  }
  if (data.tactics?.highest?.rating) out.push({ source: 'chesscom-tactics', label: 'Chess.com puzzles (highest)', rating: data.tactics.highest.rating });
  return out;
}

/** Store fetched platform ratings as dated snapshots (kind = platform). */
export async function saveRatingSnapshots(ratings: PlatformRating[], now = Date.now()) {
  if (ratings.length === 0) return;
  await db.ratingSnapshots.bulkAdd(ratings.map((r) => ({ source: r.source, kind: 'platform' as const, date: now, rating: r.rating, note: r.label + (r.provisional ? ' (provisional)' : '') })));
}

/** Ratings that count for the strength estimate: rapid/classical/blitz with enough games. */
export function ratingsForEstimate(ratings: PlatformRating[]): { source: string; rating: number }[] {
  return ratings.filter((r) => /rapid|classical|blitz|daily/.test(r.source) && !r.provisional && (r.games ?? 0) >= 10).map((r) => ({ source: r.label, rating: r.rating }));
}

/* ------------------------------ Game import ------------------------------ */

export async function fetchLichessGames(username: string, max = 10, token?: string): Promise<string> {
  if (!validUsername(username)) throw new ExternalError('That does not look like a valid Lichess username.');
  if (navigator.onLine === false) throw new ExternalError('You are offline.');
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), 20_000);
  try {
    const res = await fetch(`https://lichess.org/api/games/user/${encodeURIComponent(username.trim())}?max=${Math.min(30, max)}&clocks=false&evals=false&opening=true`, {
      headers: { Accept: 'application/x-chess-pgn', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      signal: ctrl.signal,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    });
    if (res.status === 404) throw new ExternalError('Lichess user not found.', 404);
    if (res.status === 429) throw new ExternalError('Rate limited by Lichess. Please wait a minute.', 429);
    if (!res.ok) throw new ExternalError(`Lichess responded with HTTP ${res.status}.`, res.status);
    return await res.text();
  } catch (e) {
    if (e instanceof ExternalError) throw e;
    throw new ExternalError('Could not reach Lichess.');
  } finally {
    clearTimeout(t);
  }
}

export async function fetchChessComGames(username: string, max = 10): Promise<string[]> {
  if (!validUsername(username)) throw new ExternalError('That does not look like a valid Chess.com username.');
  const u = encodeURIComponent(username.trim().toLowerCase());
  const { archives } = await getJson<{ archives: string[] }>(`https://api.chess.com/pub/player/${u}/games/archives`);
  const pgns: string[] = [];
  for (const url of [...archives].reverse()) {
    if (!url.startsWith('https://api.chess.com/pub/player/')) continue; // only follow the documented API
    const { games } = await getJson<{ games: { pgn?: string; rules?: string }[] }>(url);
    for (const g of [...games].reverse()) {
      if (g.pgn && (g.rules ?? 'chess') === 'chess') pgns.push(g.pgn);
      if (pgns.length >= max) return pgns;
    }
    if (pgns.length >= max) break;
  }
  return pgns;
}

/* ---------------------------- Opening explorer --------------------------- */

export interface ExplorerMove {
  uci: string;
  san: string;
  white: number;
  draws: number;
  black: number;
  averageRating?: number;
}

export interface ExplorerResult {
  white: number;
  draws: number;
  black: number;
  moves: ExplorerMove[];
  opening: { eco: string; name: string } | null;
  source: string;
}

/**
 * Lichess opening explorer (live statistics from real games). Lichess may
 * require a personal token for the explorer; the token, if configured, is
 * sent only to explorer.lichess.ovh.
 */
export async function fetchExplorer(fen: string, db: 'lichess' | 'masters', token?: string): Promise<ExplorerResult> {
  const params = new URLSearchParams({ fen, moves: '12', topGames: '0', recentGames: '0' });
  if (db === 'lichess') {
    params.set('variant', 'standard');
    params.set('speeds', 'blitz,rapid,classical');
    params.set('ratings', '1200,1400,1600,1800');
  }
  const url = `https://explorer.lichess.ovh/${db}?${params.toString()}`;
  try {
    const r = await getJson<ExplorerResult>(url, token ? { headers: { Authorization: `Bearer ${token}` } } : {});
    return { ...r, source: db === 'masters' ? 'Lichess masters database' : 'Lichess games (1200–1800, blitz/rapid/classical)' };
  } catch (e) {
    if (e instanceof ExternalError && (e.status === 401 || e.status === 403)) {
      throw new ExternalError(
        token
          ? 'Lichess rejected the token. Check it in Settings (no special scopes are needed).'
          : 'The Lichess explorer currently requires a personal API token. Add one in Settings → Integrations, or use the offline opening book.',
        e.status,
      );
    }
    throw e;
  }
}

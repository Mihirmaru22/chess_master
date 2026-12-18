import { parseBestMove, parseInfo, type InfoLine } from './uci';
import { checkFen } from '../chess/validation';

/** Minimal Worker-like surface so tests can inject a real Node engine or a fake. */
export interface EngineTransport {
  postMessage(message: string): void;
  terminate(): void;
  onmessage: ((ev: { data: unknown }) => void) | null;
  onerror: ((ev: unknown) => void) | null;
}

export type EngineState = 'idle' | 'loading' | 'ready' | 'error' | 'terminated';

export interface SearchLimits {
  depth?: number;
  movetime?: number;
  nodes?: number;
  /** Clock parameters for time-controlled play. */
  wtime?: number;
  btime?: number;
  winc?: number;
  binc?: number;
}

export interface EngineOptions {
  /** Stockfish "Skill Level" (0–20). 20 = full strength. */
  skillLevel?: number;
  multiPv?: number;
  hashMb?: number;
  threads?: number;
}

export interface SearchRequest {
  fen: string;
  /** Optional moves (UCI) to apply after the FEN. */
  moves?: string[];
  limits: SearchLimits;
  options?: EngineOptions;
  onInfo?: (info: InfoLine) => void;
}

export interface SearchResult {
  bestMove: string | null;
  ponder?: string;
  /** Last complete info line per multipv index (1-based). */
  lines: InfoLine[];
  /** True if the search was stopped early by cancel(). */
  stopped: boolean;
  fen: string;
}

export interface SearchHandle {
  id: number;
  promise: Promise<SearchResult>;
  /** Stop the search. The promise resolves with whatever was found so far. */
  cancel(): void;
}

export class EngineError extends Error {}

interface Job {
  id: number;
  req: SearchRequest;
  resolve: (r: SearchResult) => void;
  reject: (e: Error) => void;
  lines: Map<number, InfoLine>;
  stopped: boolean;
  started: boolean;
}

/**
 * A UCI engine client. Searches run strictly one at a time through a queue, so
 * concurrent callers can never mix up each other's `info`/`bestmove` output.
 * Cancelling a queued job removes it; cancelling the running job sends `stop`
 * and the queue only advances after the engine's `bestmove` arrives.
 */
export class UciEngine {
  private transport: EngineTransport | null = null;
  private factory: () => EngineTransport;
  private stateValue: EngineState = 'idle';
  private listeners = new Set<(s: EngineState, error?: string) => void>();
  private initPromise: Promise<void> | null = null;
  private waiters: { match: (l: string) => boolean; resolve: () => void }[] = [];
  private queue: Job[] = [];
  private current: Job | null = null;
  private nextId = 1;
  private appliedOptions: Record<string, string> = {};
  private initTimeoutMs: number;
  lastError: string | undefined;
  engineName = 'Stockfish';

  constructor(factory: () => EngineTransport, opts: { initTimeoutMs?: number } = {}) {
    this.factory = factory;
    this.initTimeoutMs = opts.initTimeoutMs ?? 30_000;
  }

  get state(): EngineState {
    return this.stateValue;
  }

  subscribe(fn: (s: EngineState, error?: string) => void): () => void {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  private setState(s: EngineState, error?: string) {
    this.stateValue = s;
    if (error) this.lastError = error;
    for (const l of this.listeners) l(s, error);
  }

  /** Load the worker and complete the UCI handshake (uci → uciok → isready → readyok). */
  init(): Promise<void> {
    if (this.initPromise) return this.initPromise;
    this.setState('loading');
    this.initPromise = new Promise<void>((resolve, reject) => {
      let settled = false;
      const fail = (msg: string) => {
        if (settled) return;
        settled = true;
        this.setState('error', msg);
        this.failAll(new EngineError(msg));
        this.initPromise = null;
        try {
          this.transport?.terminate();
        } catch {
          /* ignore */
        }
        this.transport = null;
        reject(new EngineError(msg));
      };
      const timer = setTimeout(() => fail('The chess engine did not respond in time.'), this.initTimeoutMs);
      try {
        this.transport = this.factory();
      } catch (e) {
        clearTimeout(timer);
        fail(`Could not start the chess engine: ${e instanceof Error ? e.message : String(e)}`);
        return;
      }
      this.transport.onmessage = (ev) => this.handleLine(ev.data);
      this.transport.onerror = (ev) => {
        clearTimeout(timer);
        const msg =
          typeof ErrorEvent !== 'undefined' && ev instanceof ErrorEvent && ev.message
            ? `Engine error: ${ev.message}`
            : 'The chess engine crashed or could not be loaded.';
        if (!settled) fail(msg);
        else this.crash(msg);
      };
      this.waitFor((l) => l === 'uciok')
        .then(() => {
          const idLine = this.idName;
          if (idLine) this.engineName = idLine;
          this.send('setoption name UCI_ShowWDL value false');
          this.send('isready');
          return this.waitFor((l) => l === 'readyok');
        })
        .then(() => {
          clearTimeout(timer);
          if (settled) return;
          settled = true;
          this.setState('ready');
          resolve();
          this.pump();
        })
        .catch(() => undefined);
      this.send('uci');
    });
    return this.initPromise;
  }

  private idName: string | undefined;

  private send(cmd: string) {
    this.transport?.postMessage(cmd);
  }

  private waitFor(match: (l: string) => boolean): Promise<void> {
    return new Promise((resolve) => this.waiters.push({ match, resolve }));
  }

  private handleLine(data: unknown) {
    if (typeof data !== 'string') return; // download progress objects etc.
    for (const raw of data.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      if (line.startsWith('id name ')) this.idName = line.slice(8);
      for (let i = 0; i < this.waiters.length; i++) {
        const w = this.waiters[i]!;
        if (w.match(line)) {
          this.waiters.splice(i, 1);
          w.resolve();
          break;
        }
      }
      const job = this.current;
      if (!job) continue;
      if (line.startsWith('info ')) {
        const info = parseInfo(line);
        if (info && info.pv.length > 0 && info.score) {
          if (!info.bound) job.lines.set(info.multipv, info);
          if (!job.stopped) job.req.onInfo?.(info);
        }
      } else if (line.startsWith('bestmove')) {
        const bm = parseBestMove(line);
        this.current = null;
        const lines = [...job.lines.entries()].sort((a, b) => a[0] - b[0]).map(([, l]) => l);
        job.resolve({
          bestMove: bm?.best ?? null,
          ...(bm?.ponder ? { ponder: bm.ponder } : {}),
          lines,
          stopped: job.stopped,
          fen: job.req.fen,
        });
        this.pump();
      }
    }
  }

  /** Start a search. Searches are queued and run one at a time. */
  search(req: SearchRequest): SearchHandle {
    const id = this.nextId++;
    let job!: Job;
    const promise = new Promise<SearchResult>((resolve, reject) => {
      job = { id, req, resolve, reject, lines: new Map(), stopped: false, started: false };
    });
    const valid = checkFen(req.fen);
    const badMove = (req.moves ?? []).find((m) => !/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(m));
    if (!valid.ok || badMove) {
      // Never send an illegal position to Stockfish: it can crash the engine.
      job.reject(new EngineError(valid.ok ? `Invalid move ${badMove}` : `Invalid position: ${valid.error}`));
    } else if (this.stateValue === 'error' || this.stateValue === 'terminated') {
      job.reject(new EngineError(this.lastError ?? 'The chess engine is not available.'));
    } else {
      this.queue.push(job);
      this.init()
        .then(() => this.pump())
        .catch(() => undefined);
    }
    return {
      id,
      promise,
      cancel: () => this.cancel(id),
    };
  }

  /** Cancel a queued or running search by id. */
  cancel(id: number) {
    const idx = this.queue.findIndex((j) => j.id === id);
    if (idx >= 0) {
      const [job] = this.queue.splice(idx, 1);
      job!.resolve({ bestMove: null, lines: [], stopped: true, fen: job!.req.fen });
      return;
    }
    if (this.current && this.current.id === id && !this.current.stopped) {
      this.current.stopped = true;
      this.send('stop');
    }
  }

  /** Cancel everything: queued jobs and the running search. */
  cancelAll() {
    for (const j of this.queue.splice(0)) j.resolve({ bestMove: null, lines: [], stopped: true, fen: j.req.fen });
    if (this.current && !this.current.stopped) {
      this.current.stopped = true;
      this.send('stop');
    }
  }

  private pump() {
    if (this.stateValue !== 'ready' || this.current) return;
    const job = this.queue.shift();
    if (!job) return;
    this.current = job;
    job.started = true;
    const o = job.req.options ?? {};
    this.setOption('Skill Level', String(clamp(o.skillLevel ?? 20, 0, 20)));
    this.setOption('MultiPV', String(clamp(o.multiPv ?? 1, 1, 5)));
    this.setOption('Hash', String(clamp(o.hashMb ?? 16, 1, 256)));
    if (o.threads) this.setOption('Threads', String(clamp(o.threads, 1, 8)));
    const moves = job.req.moves?.length ? ` moves ${job.req.moves.join(' ')}` : '';
    this.send(`position fen ${job.req.fen}${moves}`);
    this.send(`go${limitsToString(job.req.limits)}`);
  }

  private setOption(name: string, value: string) {
    if (this.appliedOptions[name] === value) return;
    this.appliedOptions[name] = value;
    this.send(`setoption name ${name} value ${value}`);
  }

  /** Clear the hash and tell the engine a new game starts. */
  newGame() {
    if (this.stateValue === 'ready') this.send('ucinewgame');
  }

  private failAll(err: Error) {
    if (this.current) {
      this.current.reject(err);
      this.current = null;
    }
    for (const j of this.queue.splice(0)) j.reject(err);
  }

  private crash(msg: string) {
    this.setState('error', msg);
    this.failAll(new EngineError(msg));
    try {
      this.transport?.terminate();
    } catch {
      /* ignore */
    }
    this.transport = null;
    this.initPromise = null;
  }

  /** Terminate the worker and reject pending work. */
  terminate() {
    this.failAll(new EngineError('The engine was shut down.'));
    try {
      this.send('quit');
      this.transport?.terminate();
    } catch {
      /* ignore */
    }
    this.transport = null;
    this.initPromise = null;
    this.appliedOptions = {};
    this.setState('terminated');
  }

  /** Restart after an error or termination. */
  async restart(): Promise<void> {
    if (this.transport) this.terminate();
    this.stateValue = 'idle';
    return this.init();
  }
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

export function limitsToString(l: SearchLimits): string {
  let s = '';
  if (l.depth) s += ` depth ${Math.max(1, Math.round(l.depth))}`;
  if (l.movetime) s += ` movetime ${Math.max(10, Math.round(l.movetime))}`;
  if (l.nodes) s += ` nodes ${Math.max(1, Math.round(l.nodes))}`;
  if (l.wtime !== undefined) s += ` wtime ${Math.max(0, Math.round(l.wtime))}`;
  if (l.btime !== undefined) s += ` btime ${Math.max(0, Math.round(l.btime))}`;
  if (l.winc !== undefined) s += ` winc ${Math.round(l.winc)}`;
  if (l.binc !== undefined) s += ` binc ${Math.round(l.binc)}`;
  if (!s) s = ' depth 12';
  return s;
}

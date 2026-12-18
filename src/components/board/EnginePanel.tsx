import { Cpu, Play, RotateCcw, Square as StopIcon } from 'lucide-react';
import type { EngineAnalysis } from '../../hooks/useEngine';
import { useEngineState } from '../../hooks/useEngine';
import { formatScore } from '../../engine/uci';
import { Button } from '../ui/button';
import { Badge, Select } from '../ui/misc';
import { getAnalysisEngine } from '../../engine/service';
import { cn } from '../../lib/utils';

export function EngineStatusBadge() {
  const { state, error } = useEngineState(getAnalysisEngine());
  const map = {
    idle: { tone: 'neutral', text: 'Engine idle' },
    loading: { tone: 'info', text: 'Engine loading…' },
    ready: { tone: 'ok', text: 'Stockfish ready' },
    error: { tone: 'bad', text: 'Engine unavailable' },
    terminated: { tone: 'neutral', text: 'Engine stopped' },
  } as const;
  const m = map[state];
  return (
    <Badge tone={m.tone} title={state === 'error' ? error : undefined} data-testid="engine-status">
      <Cpu /> {m.text}
    </Badge>
  );
}

export function EnginePanel({
  analysis,
  enabled,
  onToggle,
  depth,
  onDepth,
  multiPv,
  onMultiPv,
  onPlayMove,
  className,
}: {
  analysis: EngineAnalysis & { restart: () => void };
  enabled: boolean;
  onToggle: (on: boolean) => void;
  depth: number;
  onDepth: (d: number) => void;
  multiPv: number;
  onMultiPv: (n: number) => void;
  onPlayMove?: (uci: string) => void;
  className?: string;
}) {
  const { state } = useEngineState(getAnalysisEngine());
  const restartEngine = async () => {
    await getAnalysisEngine().restart();
    analysis.restart();
  };
  return (
    <div className={cn('rounded-xl border border-line bg-surface', className)} data-testid="engine-panel">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-3 py-2">
        <EngineStatusBadge />
        <div className="ml-auto flex items-center gap-1.5">
          <label className="text-xs text-muted" htmlFor="engine-depth">
            Depth
          </label>
          <Select id="engine-depth" className="h-8 px-2 text-xs" value={depth} onChange={(e) => onDepth(Number(e.target.value))}>
            {[8, 12, 16, 20, 24].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </Select>
          <Select aria-label="Number of lines" className="h-8 px-2 text-xs" value={multiPv} onChange={(e) => onMultiPv(Number(e.target.value))}>
            {[1, 2, 3].map((n) => (
              <option key={n} value={n}>
                {n} line{n > 1 ? 's' : ''}
              </option>
            ))}
          </Select>
          {enabled ? (
            <Button size="sm" variant="secondary" onClick={() => onToggle(false)} aria-label="Stop engine">
              <StopIcon /> Stop
            </Button>
          ) : (
            <Button size="sm" variant="primary" onClick={() => onToggle(true)} aria-label="Start engine" data-testid="engine-start">
              <Play /> Analyse
            </Button>
          )}
          <Button size="icon" variant="ghost" onClick={restartEngine} aria-label="Restart engine" title="Restart engine">
            <RotateCcw />
          </Button>
        </div>
      </div>
      <div className="min-h-[5.5rem] px-3 py-2 text-sm" aria-live="polite">
        {!enabled && <p className="py-2 text-muted">Engine is off. Think first — then check your ideas with Stockfish.</p>}
        {enabled && analysis.error && (
          <p className="py-2 text-bad" role="alert">
            {analysis.error}
          </p>
        )}
        {enabled && !analysis.error && state === 'loading' && <p className="py-2 text-muted">Loading Stockfish (runs locally in your browser)…</p>}
        {enabled && !analysis.error && analysis.lines.length === 0 && state === 'ready' && !analysis.running && <p className="py-2 text-muted">No legal moves — the game is over.</p>}
        {enabled &&
          analysis.lines.map((l) => (
            <div key={l.multipv} className="flex items-baseline gap-2 py-1" data-testid={`engine-line-${l.multipv}`}>
              <span className={cn('w-14 shrink-0 rounded bg-surface-3 px-1.5 py-0.5 text-center font-mono text-xs', l.score && l.score.type === 'cp' && l.score.value < 0 && 'text-bad')}>{formatScore(l.score)}</span>
              <span className="min-w-0 truncate font-mono text-[13px] text-muted">
                {l.pvSan.map((m, i) => (
                  <button
                    key={i}
                    type="button"
                    disabled={i > 0 || !onPlayMove}
                    onClick={() => l.pvUci[0] && onPlayMove?.(l.pvUci[0])}
                    className={cn('mr-1.5', i === 0 ? 'font-semibold text-fg hover:text-gold' : 'cursor-default')}
                  >
                    {m}
                  </button>
                ))}
              </span>
            </div>
          ))}
        {enabled && (analysis.running || analysis.depth > 0) && (
          <p className="mt-1 text-xs text-faint">
            Depth {analysis.depth}/{depth}
            {analysis.running ? ' · searching…' : ' · done'}
          </p>
        )}
      </div>
    </div>
  );
}

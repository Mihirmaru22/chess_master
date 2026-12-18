import { useEffect, useRef } from 'react';
import { cn } from '../../lib/utils';

export interface MoveMark {
  symbol?: string;
  tone?: 'ok' | 'bad' | 'warn' | 'info' | 'gold';
}

/**
 * SAN move list in numbered pairs. `current` is the number of half-moves
 * played to reach the displayed position (0 = start).
 */
export function MoveList({
  sans,
  startMoveNumber = 1,
  startTurn = 'w',
  current,
  onSelect,
  marks,
  className,
}: {
  sans: readonly string[];
  startMoveNumber?: number;
  startTurn?: 'w' | 'b';
  current?: number;
  onSelect?: (ply: number) => void;
  marks?: Record<number, MoveMark>;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current?.querySelector('[data-current="true"]');
    el?.scrollIntoView?.({ block: 'nearest' });
  }, [current, sans.length]);

  if (sans.length === 0) return <div className={cn('px-3 py-4 text-sm text-faint', className)}>No moves yet.</div>;

  const rows: { num: number; w?: { san: string; ply: number }; b?: { san: string; ply: number } }[] = [];
  let num = startMoveNumber;
  let i = 0;
  if (startTurn === 'b') {
    rows.push({ num, b: { san: sans[0]!, ply: 1 } });
    i = 1;
    num++;
  }
  for (; i < sans.length; i += 2) {
    const row: (typeof rows)[number] = { num, w: { san: sans[i]!, ply: i + 1 } };
    if (i + 1 < sans.length) row.b = { san: sans[i + 1]!, ply: i + 2 };
    rows.push(row);
    num++;
  }
  const toneCls = { ok: 'text-ok', bad: 'text-bad', warn: 'text-warn', info: 'text-info', gold: 'text-gold' };

  const cell = (m: { san: string; ply: number } | undefined) => {
    if (!m) return <span />;
    const mark = marks?.[m.ply];
    const isCur = current === m.ply;
    return (
      <button
        type="button"
        data-current={isCur}
        onClick={() => onSelect?.(m.ply)}
        disabled={!onSelect}
        className={cn('rounded px-1.5 py-0.5 text-left font-mono text-[13px] transition-colors', isCur ? 'bg-gold text-on-gold' : 'text-fg hover:bg-surface-3', !onSelect && 'cursor-default')}
      >
        {m.san}
        {mark?.symbol && <span className={cn('ml-0.5 font-semibold', isCur ? '' : toneCls[mark.tone ?? 'gold'])}>{mark.symbol}</span>}
      </button>
    );
  };

  return (
    <div ref={ref} className={cn('scrollbar-thin overflow-y-auto', className)} aria-label="Moves">
      <div className="grid grid-cols-[2.5rem_1fr_1fr] gap-y-0.5 text-sm">
        {rows.map((r) => (
          <div key={r.num} className="contents">
            <span className="py-0.5 pr-2 text-right font-mono text-[12px] text-faint">{r.num}.</span>
            {r.w ? cell(r.w) : <span className="px-1.5 font-mono text-faint">…</span>}
            {cell(r.b)}
          </div>
        ))}
      </div>
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { Table2, LineChart as LineIcon } from 'lucide-react';
import { cn } from '../lib/utils';

/**
 * Shared chart chrome: every chart has a title, a short "what this shows"
 * subtitle, and a table view of exactly the plotted data (accessibility).
 */
export function ChartFrame<Row extends Record<string, unknown>>({
  title,
  subtitle,
  rows,
  columns,
  children,
  empty,
  className,
  height = 220,
}: {
  title: string;
  subtitle?: ReactNode;
  rows: Row[];
  columns: { key: keyof Row; label: string; format?: (v: Row[keyof Row], row: Row) => string }[];
  children: ReactNode;
  /** Shown instead of the chart when there is no data (never a fake chart). */
  empty?: ReactNode;
  className?: string;
  height?: number;
}) {
  const [table, setTable] = useState(false);
  return (
    <section className={cn('rounded-xl border border-line bg-surface', className)} aria-label={title}>
      <div className="flex items-start justify-between gap-3 px-5 pt-4">
        <div>
          <h2 className="text-sm font-semibold text-fg">{title}</h2>
          {subtitle && <p className="mt-0.5 text-xs text-muted">{subtitle}</p>}
        </div>
        {rows.length > 0 && (
          <button
            type="button"
            onClick={() => setTable((t) => !t)}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs text-muted hover:bg-surface-3 hover:text-fg"
            aria-pressed={table}
          >
            {table ? <LineIcon className="size-3.5" /> : <Table2 className="size-3.5" />}
            {table ? 'Chart' : 'Table'}
          </button>
        )}
      </div>
      <div className="px-3 pb-4 pt-2">
        {rows.length === 0 ? (
          <div className="flex items-center justify-center px-4 text-center text-sm text-muted" style={{ minHeight: Math.min(height, 160) }}>
            {empty ?? 'No data yet.'}
          </div>
        ) : table ? (
          <div className="scrollbar-thin max-h-72 overflow-auto px-2">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-surface text-xs text-faint">
                <tr>
                  {columns.map((c) => (
                    <th key={String(c.key)} className="py-1.5 pr-4 font-medium">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i} className="border-t border-line">
                    {columns.map((c) => (
                      <td key={String(c.key)} className="py-1.5 pr-4 tabular-nums text-fg">
                        {c.format ? c.format(r[c.key], r) : String(r[c.key] ?? '—')}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div style={{ height }}>{children}</div>
        )}
      </div>
    </section>
  );
}

/** Recharts styling tokens (recessive grid/axes, text tokens for labels). */
export const AXIS = { stroke: 'var(--cq-line)', tick: { fill: 'var(--cq-faint)', fontSize: 11 }, tickLine: false, axisLine: false } as const;
export const GRID = { stroke: 'var(--cq-line)', strokeDasharray: undefined, vertical: false } as const;
/** Categorical slots in fixed order (never cycled); max three series per chart. */
export const SERIES = ['var(--cq-series-1)', 'var(--cq-series-2)', 'var(--cq-series-3)'] as const;

export function ChartTooltip({ active, payload, label, format }: { active?: boolean; payload?: { name?: string; value?: number | string; color?: string }[]; label?: string | number; format?: (v: number | string, name?: string) => string }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line-strong bg-surface-2 px-3 py-2 text-xs shadow-xl">
      {label !== undefined && <div className="mb-1 text-muted">{label}</div>}
      {payload.map((p, i) => (
        <div key={i} className="flex items-center gap-2 text-fg">
          <span className="size-2 rounded-full" style={{ background: p.color }} />
          {p.name && <span className="text-muted">{p.name}</span>}
          <span className="ml-auto font-medium tabular-nums">{p.value !== undefined ? (format ? format(p.value, p.name) : p.value) : '—'}</span>
        </div>
      ))}
    </div>
  );
}

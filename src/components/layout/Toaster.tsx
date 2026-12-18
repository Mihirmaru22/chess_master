import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Info, Sparkles, Target, TriangleAlert, TrendingUp } from 'lucide-react';
import { onToast, type Toast } from '../../lib/events';
import { cn } from '../../lib/utils';

const ICON = { xp: Sparkles, achievement: Award, mission: Target, info: Info, error: TriangleAlert, success: CheckCircle2, level: TrendingUp };

export function Toaster() {
  const [toasts, setToasts] = useState<Toast[]>([]);
  useEffect(
    () =>
      onToast((t) => {
        setToasts((ts) => [...ts.slice(-3), t]);
        setTimeout(() => setToasts((ts) => ts.filter((x) => x.id !== t.id)), t.kind === 'error' ? 7000 : 3800);
      }),
    [],
  );
  return (
    <div className="pointer-events-none fixed bottom-4 right-4 z-[60] flex w-80 flex-col gap-2" aria-live="polite" role="status">
      {toasts.map((t) => {
        const Icon = ICON[t.kind];
        return (
          <div
            key={t.id}
            className={cn(
              'pointer-events-auto flex items-start gap-3 rounded-lg border bg-surface-2 px-3.5 py-3 shadow-xl animate-slide',
              t.kind === 'error' ? 'border-bad/50' : t.kind === 'level' || t.kind === 'achievement' ? 'border-gold/50' : 'border-line-strong',
            )}
          >
            <Icon className={cn('mt-0.5 size-4 shrink-0', t.kind === 'error' ? 'text-bad' : t.kind === 'success' ? 'text-ok' : 'text-gold')} />
            <div className="min-w-0">
              <div className="text-sm font-medium text-fg">{t.title}</div>
              {t.body && <div className="mt-0.5 text-xs text-muted">{t.body}</div>}
            </div>
          </div>
        );
      })}
    </div>
  );
}

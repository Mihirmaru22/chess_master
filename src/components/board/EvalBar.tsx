import { formatScore, scoreWinPercent, type Score } from '../../engine/uci';
import { cn } from '../../lib/utils';

/** Vertical evaluation bar (White's point of view). */
export function EvalBar({ score, orientation = 'white', className }: { score: Score | undefined; orientation?: 'white' | 'black'; className?: string }) {
  const white = score ? scoreWinPercent(score) : 50;
  const label = formatScore(score);
  const whiteOnBottom = orientation === 'white';
  return (
    <div
      className={cn('relative w-3.5 shrink-0 overflow-hidden rounded-md bg-[#2b2925] ring-1 ring-black/30', className)}
      role="meter"
      aria-label="Evaluation"
      aria-valuetext={label}
      aria-valuenow={Math.round(white)}
      aria-valuemin={0}
      aria-valuemax={100}
      title={`Evaluation ${label}`}
    >
      <div
        className="absolute inset-x-0 bg-[#ece5d4] transition-[height] duration-500 ease-out"
        style={{ height: `${white}%`, [whiteOnBottom ? 'bottom' : 'top']: 0 }}
      />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gold/60" />
    </div>
  );
}

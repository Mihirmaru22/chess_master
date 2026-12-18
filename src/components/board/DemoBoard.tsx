import { useEffect, useMemo, useState } from 'react';
import { Chess } from 'chess.js';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import type { BoardAnnotation, Demo } from '../../content/types';
import { ChessBoard } from './ChessBoard';
import { Button } from '../ui/button';

/** Steps through a scripted demonstration with captions and arrows. */
export function DemoBoard({ demo, orientation }: { demo: Demo; orientation?: 'white' | 'black' }) {
  const frames = useMemo(() => {
    const c = new Chess(demo.fen);
    const out: { fen: string; caption: string; lastMove: { from: string; to: string } | null; arrows: Demo['arrows'] }[] = [{ fen: demo.fen, caption: demo.caption, lastMove: null, arrows: demo.arrows }];
    for (const s of demo.steps ?? []) {
      try {
        const m = c.move(s.move);
        out.push({ fen: c.fen(), caption: s.caption, lastMove: { from: m.from, to: m.to }, arrows: s.arrows });
      } catch {
        break;
      }
    }
    return out;
  }, [demo]);
  const [i, setI] = useState(0);
  useEffect(() => setI(0), [demo]);
  const f = frames[i]!;
  const side = orientation ?? (new Chess(demo.fen).turn() === 'w' ? 'white' : 'black');
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,520px)_1fr]">
      <ChessBoard id="demo-board" fen={f.fen} orientation={side} lastMove={f.lastMove} annotation={{ ...(f.arrows ? { arrows: f.arrows } : {}), ...(i === 0 && demo.highlights ? { highlights: demo.highlights } : {}) }} />
      <div className="flex flex-col gap-4">
        <p className="text-base leading-relaxed text-fg" aria-live="polite">
          {f.caption}
        </p>
        {frames.length > 1 && (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="secondary" disabled={i === 0} onClick={() => setI(i - 1)} aria-label="Previous step">
              <ChevronLeft /> Back
            </Button>
            <Button size="sm" variant="primary" disabled={i >= frames.length - 1} onClick={() => setI(i + 1)} aria-label="Next step" data-testid="demo-next">
              Next <ChevronRight />
            </Button>
            <Button size="icon" variant="ghost" onClick={() => setI(0)} aria-label="Restart demonstration">
              <RotateCcw />
            </Button>
            <span className="text-xs text-muted">
              Step {i}/{frames.length - 1}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

/** A free board for exploring a position: both sides may move, legal moves only. */
export function ExploreBoard({ fen, prompt, annotation, orientation }: { fen: string; prompt: string; annotation?: BoardAnnotation; orientation?: 'white' | 'black' }) {
  const [history, setHistory] = useState<string[]>([fen]);
  const [last, setLast] = useState<{ from: string; to: string } | null>(null);
  useEffect(() => {
    setHistory([fen]);
    setLast(null);
  }, [fen]);
  const cur = history[history.length - 1]!;
  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,520px)_1fr]">
      <ChessBoard
        id="explore-board"
        fen={cur}
        orientation={orientation ?? 'white'}
        movable="both"
        lastMove={last}
        annotation={history.length === 1 ? annotation : undefined}
        onMove={(m) => {
          const c = new Chess(cur);
          try {
            const mv = c.move(m);
            setHistory([...history, c.fen()]);
            setLast({ from: mv.from, to: mv.to });
            return true;
          } catch {
            return false;
          }
        }}
      />
      <div className="space-y-4">
        <p className="text-base text-fg">{prompt}</p>
        <p className="text-sm text-muted">Move pieces for both sides. Only legal moves are allowed — try what happens.</p>
        <div className="flex gap-2">
          <Button size="sm" variant="secondary" disabled={history.length <= 1} onClick={() => setHistory(history.slice(0, -1))}>
            Undo
          </Button>
          <Button size="sm" variant="ghost" disabled={history.length <= 1} onClick={() => setHistory([fen])}>
            <RotateCcw /> Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

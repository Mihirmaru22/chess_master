import { useEffect, useMemo, useState } from 'react';
import { ChevronFirst, ChevronLast, ChevronLeft, ChevronRight } from 'lucide-react';
import { GameState, START_FEN } from '../../chess/game';
import { ChessBoard } from './ChessBoard';
import { MoveList } from './MoveList';
import { Button } from '../ui/button';

/** Step through a fixed SAN line (opening guides, traps, model games). */
export function LineViewer({ moves, startFen = START_FEN, initialPly, orientation = 'white', id = 'line-board' }: { moves: readonly string[]; startFen?: string; initialPly?: number; orientation?: 'white' | 'black'; id?: string }) {
  const full = useMemo(() => GameState.fromMoves(startFen, moves), [startFen, moves]);
  const [ply, setPly] = useState(initialPly ?? moves.length);
  useEffect(() => setPly(initialPly ?? moves.length), [moves, initialPly]);
  const fens = useMemo(() => full.fens(), [full]);
  const mv = ply > 0 ? full.moves[ply - 1] : undefined;
  return (
    <div>
      <ChessBoard id={id} fen={fens[ply] ?? fens[0]!} orientation={orientation} movable={false} lastMove={mv ? { from: mv.from, to: mv.to } : null} />
      <div className="mt-2 flex items-center justify-center gap-1">
        <Button size="icon" variant="ghost" aria-label="Start of line" onClick={() => setPly(0)}>
          <ChevronFirst />
        </Button>
        <Button size="icon" variant="ghost" aria-label="Previous move" onClick={() => setPly((p) => Math.max(0, p - 1))}>
          <ChevronLeft />
        </Button>
        <span className="w-16 text-center text-xs tabular-nums text-muted">
          {ply}/{moves.length}
        </span>
        <Button size="icon" variant="ghost" aria-label="Next move" onClick={() => setPly((p) => Math.min(moves.length, p + 1))}>
          <ChevronRight />
        </Button>
        <Button size="icon" variant="ghost" aria-label="End of line" onClick={() => setPly(moves.length)}>
          <ChevronLast />
        </Button>
      </div>
      <MoveList sans={full.history()} current={ply} onSelect={setPly} className="mt-2 max-h-32" />
    </div>
  );
}

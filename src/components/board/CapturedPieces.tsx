import type { PieceSymbol } from 'chess.js';

const GLYPH: Record<'w' | 'b', Record<string, string>> = {
  w: { p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔' },
  b: { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' },
};
const ORDER: PieceSymbol[] = ['q', 'r', 'b', 'n', 'p'];

/** Pieces captured by one side, plus the material lead if any. */
export function CapturedPieces({ pieces, capturedColor, lead }: { pieces: PieceSymbol[]; capturedColor: 'w' | 'b'; lead: number }) {
  const sorted = [...pieces].sort((a, b) => ORDER.indexOf(a) - ORDER.indexOf(b));
  return (
    <div className="flex min-h-6 items-center gap-0.5 text-lg leading-none text-muted" aria-label={`Captured ${capturedColor === 'w' ? 'white' : 'black'} pieces`}>
      {sorted.map((p, i) => (
        <span key={i} className="-ml-0.5 first:ml-0">
          {GLYPH[capturedColor][p]}
        </span>
      ))}
      {lead > 0 && <span className="ml-1.5 text-xs font-medium text-faint">+{lead}</span>}
    </div>
  );
}

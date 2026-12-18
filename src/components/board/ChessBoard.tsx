import { useMemo, useState, useCallback, useEffect } from 'react';
import { Chessboard, type Arrow } from 'react-chessboard';
import { Chess, type Square } from 'chess.js';
import type { BoardAnnotation } from '../../content/types';
import { useSettings } from '../../app/settings-context';
import { cn } from '../../lib/utils';

export interface BoardMove {
  from: string;
  to: string;
  promotion?: 'q' | 'r' | 'b' | 'n';
}

export interface ChessBoardProps {
  fen: string;
  orientation?: 'white' | 'black';
  /** Which side the user may move; false disables moving. */
  movable?: 'w' | 'b' | 'both' | false;
  /** Called with a legal move; return false to reject it (board snaps back). */
  onMove?: (move: BoardMove) => boolean | void;
  lastMove?: { from: string; to: string } | null;
  annotation?: BoardAnnotation;
  /** Extra arrows (e.g. engine best move). */
  arrows?: { from: string; to: string; color?: 'gold' | 'green' | 'red' | 'blue' }[];
  /** Square-selection mode (exercises that ask the user to click squares). */
  selectMode?: boolean;
  selectedSquares?: string[];
  onSquareSelect?: (square: string) => void;
  /** Flash a square red/green after an answer. */
  flash?: { square: string; tone: 'ok' | 'bad' } | null;
  className?: string;
  id?: string;
  label?: string;
}

const ARROW_COLORS = { gold: 'rgba(201,164,92,0.85)', green: 'rgba(110,170,100,0.85)', red: 'rgba(210,100,90,0.85)', blue: 'rgba(110,150,200,0.85)' } as const;
const TONE_BG = { gold: 'rgba(201,164,92,0.45)', green: 'rgba(110,170,100,0.45)', red: 'rgba(210,100,90,0.5)', blue: 'rgba(110,150,200,0.45)' } as const;

function safeChess(fen: string): Chess | null {
  try {
    return new Chess(fen);
  } catch {
    return null;
  }
}

const PROMO_PIECES: { p: 'q' | 'r' | 'b' | 'n'; label: string; glyph: [string, string] }[] = [
  { p: 'q', label: 'Queen', glyph: ['♕', '♛'] },
  { p: 'r', label: 'Rook', glyph: ['♖', '♜'] },
  { p: 'b', label: 'Bishop', glyph: ['♗', '♝'] },
  { p: 'n', label: 'Knight', glyph: ['♘', '♞'] },
];

export function ChessBoard({
  fen,
  orientation = 'white',
  movable = false,
  onMove,
  lastMove,
  annotation,
  arrows,
  selectMode,
  selectedSquares,
  onSquareSelect,
  flash,
  className,
  id = 'board',
  label = 'Chess board',
}: ChessBoardProps) {
  const settings = useSettings();
  const chess = useMemo(() => safeChess(fen), [fen]);
  const [selected, setSelected] = useState<string | null>(null);
  const [pendingPromo, setPendingPromo] = useState<{ from: string; to: string } | null>(null);

  // Reset local UI state whenever the position changes.
  useEffect(() => {
    setSelected(null);
    setPendingPromo(null);
  }, [fen]);

  const turn = chess?.turn() ?? 'w';
  const canMoveSide = movable === 'both' || movable === turn;
  const gameOver = chess?.isGameOver() ?? true;
  const interactive = Boolean(chess && movable && canMoveSide && !gameOver && !selectMode && onMove);

  const legalFrom = useCallback((sq: string) => (chess ? chess.moves({ square: sq as Square, verbose: true }) : []), [chess]);

  const tryMove = useCallback(
    (from: string, to: string): boolean => {
      if (!chess || !interactive) return false;
      const candidates = legalFrom(from).filter((m) => m.to === to);
      if (candidates.length === 0) return false;
      if (candidates.some((m) => m.promotion)) {
        setPendingPromo({ from, to });
        setSelected(null);
        return false; // snap back; the picker completes the move
      }
      setSelected(null);
      const ok = onMove?.({ from, to });
      return ok !== false;
    },
    [chess, interactive, legalFrom, onMove],
  );

  const finishPromotion = (p: 'q' | 'r' | 'b' | 'n') => {
    if (!pendingPromo) return;
    const { from, to } = pendingPromo;
    setPendingPromo(null);
    onMove?.({ from, to, promotion: p });
  };

  const onSquareClick = ({ square, piece }: { square: string; piece: { pieceType: string } | null }) => {
    if (selectMode) {
      onSquareSelect?.(square);
      return;
    }
    if (!interactive || !chess) return;
    if (selected && selected !== square) {
      const moved = legalFrom(selected).some((m) => m.to === square);
      if (moved) {
        tryMove(selected, square);
        return;
      }
    }
    if (piece && piece.pieceType[0] === turn && legalFrom(square).length > 0) {
      setSelected(selected === square ? null : square);
    } else {
      setSelected(null);
    }
  };

  const squareStyles = useMemo(() => {
    const s: Record<string, React.CSSProperties> = {};
    const add = (sq: string, style: React.CSSProperties) => {
      s[sq] = { ...s[sq], ...style };
    };
    if (lastMove) {
      add(lastMove.from, { backgroundColor: 'rgba(201,164,92,0.32)' });
      add(lastMove.to, { backgroundColor: 'rgba(201,164,92,0.42)' });
    }
    for (const h of annotation?.highlights ?? []) add(h.square, { backgroundColor: TONE_BG[h.tone ?? 'gold'] });
    if (chess?.inCheck()) {
      const king = chess.findPiece({ type: 'k', color: chess.turn() })[0];
      if (king) add(king, { background: 'radial-gradient(circle, rgba(215,70,60,0.9) 0%, rgba(215,70,60,0.45) 45%, transparent 75%)' });
    }
    if (selected) {
      add(selected, { backgroundColor: 'rgba(201,164,92,0.6)' });
      if (settings.showLegalMoves) {
        for (const m of legalFrom(selected)) {
          add(
            m.to,
            m.captured
              ? { background: 'radial-gradient(circle, transparent 58%, rgba(20,18,15,0.38) 60%)' }
              : { background: 'radial-gradient(circle, rgba(20,18,15,0.32) 22%, transparent 24%)' },
          );
        }
      }
    }
    for (const sq of selectedSquares ?? []) add(sq, { boxShadow: 'inset 0 0 0 4px rgba(201,164,92,0.95)', backgroundColor: 'rgba(201,164,92,0.28)' });
    if (flash) add(flash.square, { backgroundColor: flash.tone === 'ok' ? 'rgba(110,170,100,0.6)' : 'rgba(210,100,90,0.6)' });
    return s;
  }, [lastMove, annotation, chess, selected, settings.showLegalMoves, legalFrom, selectedSquares, flash]);

  const boardArrows: Arrow[] = useMemo(
    () =>
      [...(annotation?.arrows ?? []), ...(arrows ?? [])].map((a) => ({ startSquare: a.from, endSquare: a.to, color: ARROW_COLORS[a.color ?? 'gold'] })),
    [annotation, arrows],
  );

  const promoColor = turn === 'w' ? 0 : 1;

  return (
    <div className={cn('relative w-full select-none', className)} data-testid={`${id}-wrap`} data-fen={fen} aria-label={label} role="group">
      <div className="overflow-hidden rounded-lg shadow-[0_12px_40px_-12px_rgb(0_0_0/0.6)] ring-1 ring-black/30">
        <Chessboard
          options={{
            id,
            position: chess ? fen : '8/8/8/8/8/8/8/8 w - - 0 1',
            boardOrientation: orientation,
            allowDragging: interactive,
            canDragPiece: ({ piece }) => interactive && piece.pieceType[0] === turn,
            onPieceDrop: ({ sourceSquare, targetSquare }) => (targetSquare ? tryMove(sourceSquare, targetSquare) : false),
            // A click on a piece bubbles to its square, so onSquareClick alone handles both
            // (adding onPieceClick would fire twice and toggle selections back off).
            onSquareClick,
            squareStyles,
            arrows: boardArrows,
            allowDrawingArrows: true,
            showNotation: settings.showCoordinates,
            showAnimations: settings.animations,
            animationDurationInMs: 180,
            lightSquareStyle: { backgroundColor: 'var(--cq-sq-light)' },
            darkSquareStyle: { backgroundColor: 'var(--cq-sq-dark)' },
            lightSquareNotationStyle: { color: 'var(--cq-sq-dark)', fontWeight: 600 },
            darkSquareNotationStyle: { color: 'var(--cq-sq-light)', fontWeight: 600 },
            dropSquareStyle: { boxShadow: 'inset 0 0 0 3px rgba(201,164,92,0.9)' },
          }}
        />
      </div>
      {pendingPromo && (
        <div className="absolute inset-0 z-10 flex items-center justify-center rounded-lg bg-black/55 animate-fade" role="dialog" aria-label="Choose promotion piece">
          <div className="rounded-xl border border-line-strong bg-surface p-3 shadow-2xl">
            <p className="mb-2 text-center text-xs uppercase tracking-wider text-muted">Promote to</p>
            <div className="flex gap-2">
              {PROMO_PIECES.map((pp) => (
                <button
                  key={pp.p}
                  type="button"
                  onClick={() => finishPromotion(pp.p)}
                  className="flex size-16 items-center justify-center rounded-lg bg-surface-3 text-5xl leading-none text-fg hover:bg-gold hover:text-on-gold"
                  aria-label={`Promote to ${pp.label}`}
                  data-testid={`promote-${pp.p}`}
                >
                  {pp.glyph[promoColor]}
                </button>
              ))}
            </div>
            <button type="button" className="mt-2 w-full text-center text-xs text-muted hover:text-fg" onClick={() => setPendingPromo(null)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

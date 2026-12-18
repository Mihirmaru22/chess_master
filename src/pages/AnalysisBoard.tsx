import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, ChevronLeft, ChevronRight, Copy, Download, FlipVertical2, RotateCcw, Trash2, Upload } from 'lucide-react';
import { db } from '../db/schema';
import { GameState, START_FEN, describeStatus } from '../chess/game';
import { checkFen } from '../chess/validation';
import { saveBookmarkedPosition } from '../services/games';
import { useEngineAnalysis } from '../hooks/useEngine';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { ChessBoard, type BoardMove } from '../components/board/ChessBoard';
import { EvalBar } from '../components/board/EvalBar';
import { EnginePanel } from '../components/board/EnginePanel';
import { MoveList } from '../components/board/MoveList';
import { CapturedPieces } from '../components/board/CapturedPieces';
import { Button } from '../components/ui/button';
import { Card, CardHeader } from '../components/ui/card';
import { EmptyState, Input, PageHeader, Textarea } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { downloadText } from '../services/backup';
import { notify } from '../lib/events';
import { formatDate } from '../lib/dates';

function initialGame(fenParam: string | null): GameState {
  if (fenParam) {
    const r = GameState.tryFromFen(fenParam);
    if (r.ok) return r.value;
  }
  return GameState.fromFen(START_FEN);
}

export default function AnalysisBoard() {
  useTrainingTimer('analysis');
  const [params, setParams] = useSearchParams();
  const [game, setGame] = useState(() => initialGame(params.get('fen')));
  const [orientation, setOrientation] = useState<'white' | 'black'>(() => (game.turn() === 'b' && params.get('fen') ? 'black' : 'white'));
  const [engineOn, setEngineOn] = useState(true);
  const [depth, setDepth] = useState(18);
  const [multiPv, setMultiPv] = useState(2);
  const [fenText, setFenText] = useState(game.fen());
  const [pgnText, setPgnText] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fen = game.fen();
  const analysis = useEngineAnalysis(fen, { enabled: engineOn && !game.isOver(), depth, multiPv });
  const saved = useLiveQuery(() => db.savedPositions.orderBy('createdAt').reverse().toArray(), []);

  useEffect(() => setFenText(fen), [fen]);
  useEffect(() => {
    const f = params.get('fen');
    if (f && f !== game.startFen) {
      const r = GameState.tryFromFen(f);
      if (r.ok) setGame(r.value);
    }
    // Only react to URL changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea,select')) return;
      if (e.key === 'ArrowLeft') setGame((g) => g.undo());
      if (e.key === 'ArrowRight') setGame((g) => g.redo());
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const fullLine = useMemo(() => [...game.history(), ...[...game.redoStack].reverse().map((m) => m.san)], [game]);
  const best = analysis.fen === fen ? analysis.lines[0] : undefined;
  const arrows = best?.pvUci[0] ? [{ from: best.pvUci[0].slice(0, 2), to: best.pvUci[0].slice(2, 4), color: 'blue' as const }] : [];
  const cap = game.captured();
  const bal = game.materialBalance();
  const last = game.lastMove();

  const onMove = (m: BoardMove) => {
    const n = game.move(m);
    if (!n) return false;
    setGame(n);
    return true;
  };

  const loadFen = () => {
    const r = checkFen(fenText);
    if (!r.ok) return setError(r.error);
    setError(null);
    setGame(GameState.fromFen(r.value));
    setParams({ fen: r.value }, { replace: true });
  };
  const loadPgn = (text: string) => {
    const r = GameState.fromPgn(text);
    if (!r.ok) return setError(r.error);
    setError(null);
    setGame(r.value.goToPly(0));
    notify({ kind: 'success', title: `Loaded ${r.value.ply()} half-moves`, body: 'Use → to step through.' });
  };

  return (
    <div>
      <PageHeader eyebrow="Play & analyse" title="Analysis board" subtitle="Move pieces for both sides, load a FEN or PGN, and ask Stockfish (running in your browser)." />
      <div className="grid gap-6 xl:grid-cols-[auto_minmax(0,560px)_1fr]">
        <EvalBar score={best?.score} orientation={orientation} className="hidden xl:flex" />
        <div>
          <div className="mb-2 flex items-center justify-between">
            <CapturedPieces pieces={orientation === 'white' ? cap.byBlack : cap.byWhite} capturedColor={orientation === 'white' ? 'w' : 'b'} lead={orientation === 'white' ? -bal : bal} />
            <span className="text-xs text-muted" data-testid="analysis-status">
              {game.isOver() ? describeStatus(game.status()) : `${game.turn() === 'w' ? 'White' : 'Black'} to move`}
            </span>
          </div>
          <ChessBoard id="analysis-board" fen={fen} orientation={orientation} movable="both" onMove={onMove} lastMove={last ? { from: last.from, to: last.to } : null} arrows={arrows} label="Analysis board" />
          <div className="mt-2">
            <CapturedPieces pieces={orientation === 'white' ? cap.byWhite : cap.byBlack} capturedColor={orientation === 'white' ? 'b' : 'w'} lead={orientation === 'white' ? bal : -bal} />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1">
            <Button size="sm" variant="ghost" onClick={() => setGame((g) => g.undo())} disabled={!game.canUndo()} aria-label="Undo">
              <ChevronLeft /> Undo
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setGame((g) => g.redo())} disabled={!game.canRedo()} aria-label="Redo">
              Redo <ChevronRight />
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}>
              <FlipVertical2 /> Flip
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setGame((g) => g.restart())}>
              <RotateCcw /> Restart
            </Button>
            <Button size="sm" variant="ghost" onClick={() => setGame(GameState.fromFen(START_FEN))}>
              New board
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          <EnginePanel analysis={analysis} enabled={engineOn} onToggle={setEngineOn} depth={depth} onDepth={setDepth} multiPv={multiPv} onMultiPv={setMultiPv} onPlayMove={(uci) => onMove({ from: uci.slice(0, 2), to: uci.slice(2, 4), ...(uci[4] ? { promotion: uci[4] as 'q' } : {}) })} />
          <Card className="p-3">
            <MoveList sans={fullLine} startMoveNumber={game.startMoveNumber()} startTurn={game.startTurn()} current={game.ply()} onSelect={(p) => setGame((g) => g.goToPly(p))} className="max-h-48" />
          </Card>
          <Card>
            <Tabs defaultValue="fen" className="p-4">
              <TabsList>
                <TabsTrigger value="fen">FEN</TabsTrigger>
                <TabsTrigger value="pgn">PGN</TabsTrigger>
                <TabsTrigger value="save">Save</TabsTrigger>
              </TabsList>
              <TabsContent value="fen" className="space-y-2">
                <div className="flex gap-2">
                  <Input value={fenText} onChange={(e) => setFenText(e.target.value)} className="font-mono text-xs" aria-label="FEN" data-testid="analysis-fen" maxLength={100} />
                  <Button onClick={loadFen} data-testid="analysis-load-fen">
                    Load
                  </Button>
                  <Button size="icon" variant="ghost" aria-label="Copy FEN" onClick={() => navigator.clipboard?.writeText(fen).then(() => notify({ kind: 'success', title: 'FEN copied' }))}>
                    <Copy />
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="pgn" className="space-y-2">
                <Textarea rows={5} value={pgnText} onChange={(e) => setPgnText(e.target.value)} placeholder="Paste a PGN to load it" className="font-mono text-xs" />
                <div className="flex flex-wrap gap-2">
                  <Button onClick={() => loadPgn(pgnText)} disabled={!pgnText.trim()}>
                    <Upload /> Load PGN
                  </Button>
                  <Button variant="ghost" onClick={() => downloadText('analysis.pgn', game.goToPly(fullLine.length).pgn({ Event: 'Analysis' }), 'application/x-chess-pgn')}>
                    <Download /> Export PGN
                  </Button>
                  <Button variant="ghost" onClick={() => navigator.clipboard?.writeText(game.goToPly(fullLine.length).pgn({ Event: 'Analysis' })).then(() => notify({ kind: 'success', title: 'PGN copied' }))}>
                    <Copy /> Copy
                  </Button>
                </div>
              </TabsContent>
              <TabsContent value="save">
                <SaveForm fen={fen} />
              </TabsContent>
              {error && (
                <p className="mt-2 text-sm text-bad" role="alert">
                  {error}
                </p>
              )}
            </Tabs>
          </Card>
        </div>
      </div>
      <Card className="mt-6">
        <CardHeader title="Saved positions" subtitle="Bookmarked positions stay in this browser." icon={<Bookmark className="size-4" />} />
        {saved && saved.length === 0 ? (
          <EmptyState title="No saved positions" />
        ) : (
          <ul className="divide-y divide-line">
            {saved?.map((p) => (
              <li key={p.id} className="flex items-center gap-3 px-5 py-2.5">
                <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setGame(GameState.fromFen(p.fen))}>
                  <div className="truncate text-sm text-fg">{p.title}</div>
                  <div className="truncate text-xs text-faint">
                    {formatDate(p.createdAt)} {p.note && `· ${p.note}`}
                  </div>
                </button>
                <Button size="icon" variant="ghost" aria-label="Delete saved position" onClick={() => db.savedPositions.delete(p.id!)}>
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
}

function SaveForm({ fen }: { fen: string }) {
  const [title, setTitle] = useState('');
  const [note, setNote] = useState('');
  return (
    <form
      className="space-y-2"
      onSubmit={async (e) => {
        e.preventDefault();
        await saveBookmarkedPosition(fen, title.trim() || 'Saved position', note.trim(), 'analysis');
        setTitle('');
        setNote('');
        notify({ kind: 'success', title: 'Position saved' });
      }}
    >
      <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Title" maxLength={120} aria-label="Title" />
      <Textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} placeholder="Note (optional)" maxLength={2000} />
      <Button type="submit">
        <Bookmark /> Save this position
      </Button>
    </form>
  );
}

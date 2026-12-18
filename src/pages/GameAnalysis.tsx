import { useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link, useParams } from 'react-router-dom';
import { Area, AreaChart, CartesianGrid, ReferenceDot, ReferenceLine, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { Bookmark, BookmarkCheck, ChevronFirst, ChevronLast, ChevronLeft, ChevronRight, Download, FlipVertical2, Microscope, Repeat, Square } from 'lucide-react';
import { db } from '../db/schema';
import type { GameAnalysisRow, MoveClass } from '../db/types';
import { GameState } from '../chess/game';
import { analyzeGame, saveMistakeForReview } from '../services/games';
import { scoreWinPercent, formatScore } from '../engine/uci';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { useSettings } from '../app/settings-context';
import { ChessBoard } from '../components/board/ChessBoard';
import { EvalBar } from '../components/board/EvalBar';
import { MoveList, type MoveMark } from '../components/board/MoveList';
import { Button, LinkButton } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, EmptyState, PageHeader, Progress, Stat, Textarea } from '../components/ui/misc';
import { ChartFrame, AXIS, GRID, SERIES, ChartTooltip } from '../components/charts';
import { downloadText } from '../services/backup';
import { notify } from '../lib/events';
import { formatDate } from '../lib/dates';
import { ANALYSIS_PROFILES } from '../engine/levels';

const CLASS_MARK: Partial<Record<MoveClass, MoveMark>> = {
  blunder: { symbol: '??', tone: 'bad' },
  mistake: { symbol: '?', tone: 'warn' },
  inaccuracy: { symbol: '?!', tone: 'info' },
  best: { symbol: '', tone: 'ok' },
};
const TAG_LABEL: Record<string, string> = {
  'missed-mate': 'Missed a mate',
  'allowed-mate': 'Allowed a mate',
  'missed-tactic': 'Missed a tactic',
  'missed-defense': 'Missed a defence',
  'hung-material': 'Left material hanging',
  'major-swing': 'Major swing',
  opening: 'Opening',
  endgame: 'Endgame',
};
const CLASS_LABEL: Record<MoveClass, string> = { best: 'Best move', good: 'Good move', inaccuracy: 'Inaccuracy', mistake: 'Mistake', blunder: 'Blunder', forced: 'Only move', book: 'Book move' };
const CLASS_TONE: Record<MoveClass, 'ok' | 'bad' | 'warn' | 'info' | 'neutral' | 'gold'> = { best: 'ok', good: 'neutral', inaccuracy: 'info', mistake: 'warn', blunder: 'bad', forced: 'neutral', book: 'gold' };

export default function GameAnalysis() {
  useTrainingTimer('analysis');
  const { gameId } = useParams();
  const id = Number(gameId);
  const settings = useSettings();
  const game = useLiveQuery(() => (Number.isFinite(id) ? db.games.get(id) : undefined), [id]);
  const rows = useLiveQuery(() => db.gameAnalysis.where('gameId').equals(id).sortBy('ply'), [id]);
  const state = useMemo(() => (game ? GameState.fromMoves(game.startFen, game.moves) : null), [game]);
  const fens = useMemo(() => state?.fens() ?? [], [state]);
  const [ply, setPly] = useState(0);
  const [orientation, setOrientation] = useState<'white' | 'black'>('white');
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (game?.userColor === 'b') setOrientation('black');
  }, [game?.userColor]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest('input,textarea,select')) return;
      if (e.key === 'ArrowLeft') setPly((p) => Math.max(0, p - 1));
      if (e.key === 'ArrowRight') setPly((p) => Math.min(fens.length - 1, p + 1));
      if (e.key === 'Home') setPly(0);
      if (e.key === 'End') setPly(fens.length - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [fens.length]);

  useEffect(() => () => abortRef.current?.abort(), []);

  const byPly = useMemo(() => new Map((rows ?? []).map((r) => [r.ply, r])), [rows]);
  // The row describing the move that led to the displayed position.
  const lastRow = ply > 0 ? byPly.get(ply - 1) : undefined;
  // The row describing the position on the board (best move from here).
  const hereRow = byPly.get(ply);
  useEffect(() => setNote(lastRow?.note ?? ''), [lastRow?.id, lastRow?.note]);

  if (game === undefined && Number.isFinite(id)) return null;
  if (!game || !state) {
    return <EmptyState title="Game not found" action={<LinkButton to="/games">Back to game history</LinkButton>} />;
  }

  const run = async () => {
    abortRef.current = new AbortController();
    setProgress({ done: 0, total: fens.length });
    try {
      await analyzeGame(id, { onProgress: setProgress, signal: abortRef.current.signal });
      notify({ kind: 'success', title: 'Analysis complete' });
    } catch (e) {
      if ((e as Error).name !== 'AbortError') notify({ kind: 'error', title: 'Analysis failed', body: e instanceof Error ? e.message : String(e) });
    } finally {
      setProgress(null);
    }
  };

  const marks: Record<number, MoveMark> = {};
  for (const r of rows ?? []) {
    const m = CLASS_MARK[r.classification];
    if (m && r.classification !== 'best') marks[r.ply + 1] = m;
  }
  const evalRows = [{ ply: 0, move: 'Start', white: rows?.[0] ? Math.round(scoreWinPercent(rows[0].evalBefore)) : 50 }, ...(rows ?? []).map((r) => ({ ply: r.ply + 1, move: `${r.moveNumber}${r.color === 'w' ? '.' : '…'} ${r.playedMove}`, white: Math.round(scoreWinPercent(r.evalAfter)) }))];
  const isUser = (r: GameAnalysisRow) => game.userColor === null || r.color === game.userColor;
  const keyMoments = (rows ?? []).filter((r) => isUser(r) && (r.classification === 'blunder' || r.classification === 'mistake' || r.tags.includes('missed-mate')));
  const displayedScore = lastRow ? lastRow.evalAfter : hereRow?.evalBefore;
  const bestArrow = hereRow?.bestUci && ply < fens.length - 1 ? [{ from: hereRow.bestUci.slice(0, 2), to: hereRow.bestUci.slice(2, 4), color: 'green' as const }] : [];
  const lm = ply > 0 ? state.moves[ply - 1] : undefined;

  const saveCard = async (r: GameAnalysisRow) => {
    try {
      await saveMistakeForReview(r, r.note);
      notify({ kind: 'success', title: 'Added to your review queue' });
    } catch (e) {
      notify({ kind: 'error', title: 'Could not add the card', body: e instanceof Error ? e.message : String(e) });
    }
  };

  return (
    <div>
      <PageHeader
        eyebrow={<Link to="/games" className="hover:text-fg">Game history</Link>}
        title={game.userColor ? `${game.userColor === 'w' ? 'White' : 'Black'} vs ${game.opponent}` : game.opponent}
        subtitle={`${formatDate(game.completedAt)} · ${game.result} · ${game.termination}${game.opening ? ` · ${game.opening.eco} ${game.opening.name}` : ''}`}
        actions={
          <>
            <LinkButton to={`/analysis?fen=${encodeURIComponent(fens[ply]!)}`} size="sm">
              <Microscope /> Open in analysis board
            </LinkButton>
            <Button size="sm" onClick={() => downloadText(`game-${id}.pgn`, game.pgn, 'application/x-chess-pgn')}>
              <Download /> PGN
            </Button>
          </>
        }
      />
      <div className="grid gap-6 xl:grid-cols-[auto_minmax(0,560px)_1fr]">
        <EvalBar score={displayedScore} orientation={orientation} className="hidden xl:flex" />
        <div>
          <ChessBoard id="analysis-game-board" fen={fens[ply]!} orientation={orientation} movable={false} lastMove={lm ? { from: lm.from, to: lm.to } : null} arrows={bestArrow} label="Game position" />
          <div className="mt-3 flex items-center justify-center gap-1">
            <Button size="icon" variant="ghost" aria-label="First move" onClick={() => setPly(0)}>
              <ChevronFirst />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Previous move" onClick={() => setPly((p) => Math.max(0, p - 1))}>
              <ChevronLeft />
            </Button>
            <span className="w-20 text-center text-xs tabular-nums text-muted">
              {ply} / {fens.length - 1}
            </span>
            <Button size="icon" variant="ghost" aria-label="Next move" onClick={() => setPly((p) => Math.min(fens.length - 1, p + 1))} data-testid="next-move">
              <ChevronRight />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Last move" onClick={() => setPly(fens.length - 1)}>
              <ChevronLast />
            </Button>
            <Button size="icon" variant="ghost" aria-label="Flip board" onClick={() => setOrientation((o) => (o === 'white' ? 'black' : 'white'))}>
              <FlipVertical2 />
            </Button>
          </div>
        </div>
        <div className="space-y-4">
          {!game.analyzed && !progress && (
            <Card className="p-5">
              <p className="font-display text-xl">Not analysed yet</p>
              <p className="mt-1 text-sm text-muted">
                Stockfish evaluates every position locally (depth {ANALYSIS_PROFILES[settings.analysisProfile].gameDepth}, “{ANALYSIS_PROFILES[settings.analysisProfile].label}” profile). Mistakes are classified by the drop in winning chances, not by disagreement with the engine.
              </p>
              <Button variant="primary" className="mt-4" onClick={run} data-testid="analyse-start">
                <Microscope /> Analyse with Stockfish
              </Button>
            </Card>
          )}
          {progress && (
            <Card className="p-5" data-testid="analysis-progress">
              <p className="text-sm text-fg">
                Analysing position {progress.done} of {progress.total}…
              </p>
              <Progress className="mt-3" value={progress.done} max={progress.total} label="Analysis progress" />
              <Button size="sm" variant="ghost" className="mt-3" onClick={() => abortRef.current?.abort()}>
                <Square /> Cancel
              </Button>
            </Card>
          )}
          {game.summary && !progress && (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4" data-testid="analysis-summary">
              <Stat label="Accuracy" value={`${Math.round(game.summary.accuracy)}%`} sub={game.userColor ? 'your moves' : 'all moves'} />
              <Stat label="Blunders" value={game.summary.blunders} />
              <Stat label="Mistakes" value={game.summary.mistakes} />
              <Stat label="Inaccuracies" value={game.summary.inaccuracies} />
            </div>
          )}
          <Card>
            <CardBody className="space-y-2">
              {lastRow ? (
                <>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm text-fg">
                      {lastRow.moveNumber}
                      {lastRow.color === 'w' ? '.' : '…'} {lastRow.playedMove}
                    </span>
                    <Badge tone={CLASS_TONE[lastRow.classification]}>{CLASS_LABEL[lastRow.classification]}</Badge>
                    <span className="ml-auto font-mono text-xs text-muted">{formatScore(lastRow.evalAfter)}</span>
                  </div>
                  <p className="text-sm text-fg/90">{lastRow.explanation}</p>
                  {lastRow.bestMove && lastRow.bestMove !== lastRow.playedMove && (
                    <p className="text-sm text-muted">
                      Engine preferred <span className="font-mono text-fg">{lastRow.bestMove}</span>
                      {lastRow.bestLine.length > 1 && <span className="font-mono text-xs"> ({lastRow.bestLine.join(' ')})</span>}
                    </p>
                  )}
                  {lastRow.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {lastRow.tags.map((t) => (
                        <Badge key={t}>{TAG_LABEL[t] ?? t}</Badge>
                      ))}
                    </div>
                  )}
                  <div className="flex flex-wrap gap-2 pt-2">
                    <Button size="sm" variant="ghost" onClick={() => db.gameAnalysis.update(lastRow.id!, { bookmarked: !lastRow.bookmarked })} aria-pressed={!!lastRow.bookmarked}>
                      {lastRow.bookmarked ? <BookmarkCheck /> : <Bookmark />} {lastRow.bookmarked ? 'Bookmarked' : 'Bookmark'}
                    </Button>
                    {lastRow.bestMove && lastRow.classification !== 'best' && (
                      <Button size="sm" variant="ghost" onClick={() => saveCard(lastRow)} data-testid="save-review">
                        <Repeat /> Save to review
                      </Button>
                    )}
                  </div>
                  <Textarea rows={2} placeholder="Your note on this move (what were you thinking?)" value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => note !== (lastRow.note ?? '') && db.gameAnalysis.update(lastRow.id!, { note: note.slice(0, 2000) })} maxLength={2000} />
                </>
              ) : (
                <p className="text-sm text-muted">{rows?.length ? 'Step through the game with the arrows or ← → keys.' : 'Starting position. Use ← → to step through the moves.'}</p>
              )}
            </CardBody>
          </Card>
          <Card className="p-3">
            <MoveList sans={state.history()} startMoveNumber={state.startMoveNumber()} startTurn={state.startTurn()} current={ply} onSelect={setPly} marks={marks} className="max-h-56" />
          </Card>
        </div>
      </div>

      {rows && rows.length > 0 && (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1.4fr_1fr]">
          <ChartFrame
            title="Winning chances"
            subtitle="White's expected score after each move, from the engine evaluation. Click a point to jump there."
            rows={evalRows}
            columns={[
              { key: 'ply', label: 'Ply' },
              { key: 'move', label: 'Move' },
              { key: 'white', label: 'White %', format: (v) => `${v}%` },
            ]}
          >
            <ResponsiveContainer>
              <AreaChart data={evalRows} margin={{ top: 8, right: 8, bottom: 0, left: -18 }} onClick={(e) => typeof e?.activeLabel === 'number' && setPly(e.activeLabel)}>
                <CartesianGrid {...GRID} />
                <XAxis dataKey="ply" {...AXIS} />
                <YAxis {...AXIS} domain={[0, 100]} ticks={[0, 50, 100]} unit="%" />
                <Tooltip content={<ChartTooltip format={(v) => `${v}%`} />} labelFormatter={(l) => evalRows[Number(l)]?.move ?? String(l)} />
                <ReferenceLine y={50} stroke="var(--cq-muted)" strokeDasharray="6 4" strokeWidth={1.5} />
                <Area type="monotone" dataKey="white" name="White" stroke={SERIES[0]} strokeWidth={2} fill={SERIES[0]} fillOpacity={0.12} isAnimationActive={false} />
                {ply > 0 && <ReferenceDot x={ply} y={evalRows[ply]?.white ?? 50} r={5} fill="var(--cq-fg)" stroke="var(--cq-surface)" strokeWidth={2} />}
              </AreaChart>
            </ResponsiveContainer>
          </ChartFrame>
          <Card>
            <CardHeader title="Key moments" subtitle={`Mistakes and blunders${game.userColor ? ' in your moves' : ''}. Thresholds: inaccuracy ≥ ${settings.thresholds.inaccuracy}%, mistake ≥ ${settings.thresholds.mistake}%, blunder ≥ ${settings.thresholds.blunder}% drop in winning chances.`} />
            {keyMoments.length === 0 ? (
              <p className="px-5 pb-5 text-sm text-muted">No mistakes or blunders above the thresholds. Look at inaccuracies in the move list for finer points.</p>
            ) : (
              <ul className="divide-y divide-line" data-testid="key-moments">
                {keyMoments.map((r) => (
                  <li key={r.id} className="flex items-center gap-3 px-5 py-2.5">
                    <button type="button" className="flex min-w-0 flex-1 items-center gap-2 text-left" onClick={() => setPly(r.ply + 1)}>
                      <Badge tone={CLASS_TONE[r.classification]}>{CLASS_LABEL[r.classification]}</Badge>
                      <span className="truncate font-mono text-sm text-fg">
                        {r.moveNumber}
                        {r.color === 'w' ? '.' : '…'} {r.playedMove}
                      </span>
                      {r.bestMove && <span className="truncate text-xs text-faint">best {r.bestMove}</span>}
                    </button>
                    {r.bookmarked && <BookmarkCheck className="size-4 text-gold" aria-label="Bookmarked" />}
                    <Button size="sm" variant="ghost" onClick={() => saveCard(r)}>
                      <Repeat /> Review
                    </Button>
                  </li>
                ))}
              </ul>
            )}
            {game.analyzed && (
              <div className="border-t border-line px-5 py-3">
                <Button size="sm" variant="ghost" onClick={run} disabled={!!progress}>
                  Re-analyse (depth {ANALYSIS_PROFILES[settings.analysisProfile].gameDepth})
                </Button>
              </div>
            )}
          </Card>
        </div>
      )}
    </div>
  );
}

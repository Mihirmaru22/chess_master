import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Dumbbell, Pencil, Plus, Trash2, XCircle } from 'lucide-react';
import { db } from '../db/schema';
import type { OpeningRepertoireEntry } from '../db/types';
import { GameState, START_FEN } from '../chess/game';
import { OPENING_GUIDES, identifyOpening } from '../content/openings';
import { addReviewCard } from '../services/reviews';
import { recordActivity } from '../services/activity';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { ChessBoard, type BoardMove } from '../components/board/ChessBoard';
import { LineViewer } from '../components/board/LineViewer';
import { MoveList } from '../components/board/MoveList';
import { Button } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, EmptyState, Input, PageHeader, Select, Textarea } from '../components/ui/misc';
import { Dialog } from '../components/ui/dialog';
import { notify } from '../lib/events';
import { formatDate } from '../lib/dates';

const GROUPS: { id: OpeningRepertoireEntry['group']; label: string }[] = [
  { id: 'white', label: 'White' },
  { id: 'black-vs-e4', label: 'Black vs 1.e4' },
  { id: 'black-vs-d4', label: 'Black vs 1.d4' },
  { id: 'black-other', label: 'Black vs other' },
];

function groupFor(color: 'w' | 'b', moves: readonly string[]): OpeningRepertoireEntry['group'] {
  if (color === 'w') return 'white';
  if (moves[0] === 'e4') return 'black-vs-e4';
  if (moves[0] === 'd4') return 'black-vs-d4';
  return 'black-other';
}

async function addRepertoireLine(color: 'w' | 'b', moves: readonly string[], name: string, notes = '') {
  const g = GameState.fromMoves(START_FEN, moves);
  const op = await identifyOpening(START_FEN, moves).catch(() => null);
  const now = Date.now();
  return db.openingRepertoire.add({
    color,
    group: groupFor(color, moves),
    openingName: (name || op?.name || 'My line').slice(0, 120),
    eco: op?.eco ?? '',
    pgn: g.pgn({ Event: 'Repertoire' }),
    moves: g.history(),
    notes: notes.slice(0, 4000),
    createdAt: now,
    updatedAt: now,
    trainedCount: 0,
  });
}

function Editor({ initial, onClose }: { initial: OpeningRepertoireEntry | null; onClose: () => void }) {
  const [color, setColor] = useState<'w' | 'b'>(initial?.color ?? 'w');
  const [game, setGame] = useState(() => GameState.fromMoves(START_FEN, initial?.moves ?? []));
  const [name, setName] = useState(initial?.openingName ?? '');
  const [notes, setNotes] = useState(initial?.notes ?? '');
  const last = game.lastMove();
  const onMove = (m: BoardMove) => {
    const n = game.move(m);
    if (!n) return false;
    setGame(n);
    return true;
  };
  const save = async () => {
    if (game.ply() < 2) return notify({ kind: 'error', title: 'Play at least two moves' });
    if (initial?.id) {
      await db.openingRepertoire.update(initial.id, {
        color,
        group: groupFor(color, game.history()),
        openingName: (name || initial.openingName).slice(0, 120),
        moves: game.history(),
        pgn: game.pgn({ Event: 'Repertoire' }),
        notes: notes.slice(0, 4000),
        updatedAt: Date.now(),
      });
    } else await addRepertoireLine(color, game.history(), name, notes);
    onClose();
  };
  return (
    <div className="grid gap-4 sm:grid-cols-[minmax(0,320px)_1fr]">
      <div>
        <ChessBoard id="rep-editor" fen={game.fen()} orientation={color === 'w' ? 'white' : 'black'} movable="both" onMove={onMove} lastMove={last ? { from: last.from, to: last.to } : null} />
        <div className="mt-2 flex gap-2">
          <Button size="sm" variant="ghost" onClick={() => setGame((g) => g.undo())} disabled={!game.canUndo()}>
            Undo
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setGame(GameState.fromFen(START_FEN))}>
            Clear
          </Button>
        </div>
      </div>
      <div className="space-y-3">
        <p className="text-sm text-muted">Play the line on the board (both sides).</p>
        <MoveList sans={game.history()} current={game.ply()} className="max-h-28" />
        <Select value={color} onChange={(e) => setColor(e.target.value as 'w' | 'b')} aria-label="I play">
          <option value="w">I play White in this line</option>
          <option value="b">I play Black in this line</option>
        </Select>
        <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Name (auto-detected if empty)" maxLength={120} aria-label="Name" />
        <Textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Notes: plans, reminders, typical mistakes" maxLength={4000} aria-label="Notes" />
        <Button variant="primary" onClick={save}>
          Save line
        </Button>
      </div>
    </div>
  );
}

function Trainer({ entry, onDone }: { entry: OpeningRepertoireEntry; onDone: () => void }) {
  const [game, setGame] = useState(() => GameState.fromFen(START_FEN));
  const [errors, setErrors] = useState(0);
  const [feedback, setFeedback] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null);
  const [finished, setFinished] = useState(false);
  const target = entry.moves;
  const userColor = entry.color;

  // The opponent's moves are played automatically from the stored line.
  useEffect(() => {
    if (finished) return;
    if (game.ply() >= target.length) {
      setFinished(true);
      void (async () => {
        await db.openingRepertoire.update(entry.id!, { trainedCount: entry.trainedCount + 1, lastTrainedAt: Date.now() });
        if (errors === 0) {
          await recordActivity({ xp: { source: 'opening', refId: `rep:${entry.id}:${new Date().toDateString()}`, amount: 10, reason: 'Repertoire line played without errors' }, mission: { type: 'opening' } });
        }
      })();
      return;
    }
    if (game.turn() !== userColor) {
      const t = setTimeout(() => setGame((g) => g.move(target[g.ply()]!) ?? g), 450);
      return () => clearTimeout(t);
    }
  }, [game, target, userColor, finished, entry, errors]);

  const onMove = (m: BoardMove) => {
    if (finished || game.turn() !== userColor) return false;
    const expected = target[game.ply()]!;
    const n = game.move(m);
    if (!n) return false;
    const played = n.history()[n.ply() - 1]!;
    if (played === expected) {
      setFeedback({ tone: 'ok', text: `${played} — correct.` });
      setGame(n);
      return true;
    }
    setErrors((e) => e + 1);
    setFeedback({ tone: 'bad', text: `${played} is not your repertoire move. Expected ${expected}.` });
    void addReviewCard({
      sourceType: 'opening',
      sourceId: `rep:${entry.id}:${game.ply()}`,
      fen: game.fen(),
      solution: [expected],
      category: 'opening-mistake',
      originalMove: played,
      explanation: `In your repertoire (${entry.openingName}) the move here is ${expected}.`,
      themes: ['opening'],
    }).catch(() => undefined);
    return false;
  };

  const restart = () => {
    setGame(GameState.fromFen(START_FEN));
    setErrors(0);
    setFeedback(null);
    setFinished(false);
  };

  const last = game.lastMove();
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,480px)_1fr]">
      <ChessBoard id="rep-trainer" fen={game.fen()} orientation={userColor === 'w' ? 'white' : 'black'} movable={finished ? false : userColor} onMove={onMove} lastMove={last ? { from: last.from, to: last.to } : null} />
      <div className="space-y-4">
        <Card className="p-5">
          <p className="font-display text-xl">{entry.openingName}</p>
          <p className="mt-1 text-sm text-muted">
            Play your moves as {userColor === 'w' ? 'White' : 'Black'}. The trainer answers with the moves stored in this line. Wrong moves are added to your review queue.
          </p>
          <p className="mt-3 text-sm tabular-nums text-muted">
            Move {Math.min(game.ply(), target.length)} of {target.length} · errors {errors}
          </p>
          {feedback && (
            <p className={feedback.tone === 'ok' ? 'mt-2 flex items-center gap-2 text-sm text-ok' : 'mt-2 flex items-center gap-2 text-sm text-bad'} aria-live="polite">
              {feedback.tone === 'ok' ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />} {feedback.text}
            </p>
          )}
          {finished && (
            <div className="mt-4 space-y-3" data-testid="rep-finished">
              <p className="text-sm text-fg">{errors === 0 ? 'Line complete without errors.' : `Line complete with ${errors} error${errors > 1 ? 's' : ''}. Try again to lock it in.`}</p>
              <div className="flex gap-2">
                <Button variant="primary" onClick={restart}>
                  Again
                </Button>
                <Button onClick={onDone}>Back to repertoire</Button>
              </div>
            </div>
          )}
        </Card>
        <MoveList sans={game.history()} current={game.ply()} className="max-h-40" />
      </div>
    </div>
  );
}

export default function Repertoire() {
  useTrainingTimer('opening');
  const entries = useLiveQuery(() => db.openingRepertoire.toArray().then((xs) => xs.sort((a, b) => a.createdAt - b.createdAt)), []);
  const [params, setParams] = useSearchParams();
  const [editing, setEditing] = useState<OpeningRepertoireEntry | null | 'new'>(null);
  const [training, setTraining] = useState<OpeningRepertoireEntry | null>(null);
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selected = entries?.find((e) => e.id === selectedId) ?? null;

  // ?add=<guide id> from the opening guides.
  useEffect(() => {
    const id = params.get('add');
    if (!id || !entries) return;
    const guide = OPENING_GUIDES.find((g) => g.id === id);
    setParams({}, { replace: true });
    if (!guide) return;
    if (entries.some((e) => e.moves.join(' ') === guide.mainLine.join(' '))) {
      notify({ kind: 'info', title: 'Already in your repertoire' });
      return;
    }
    void addRepertoireLine(guide.side, guide.mainLine, guide.name, guide.summary).then(() => notify({ kind: 'success', title: `${guide.name} added` }));
  }, [params, entries, setParams]);

  const grouped = useMemo(() => GROUPS.map((g) => ({ ...g, items: (entries ?? []).filter((e) => e.group === g.id) })), [entries]);

  if (training) {
    return (
      <div>
        <PageHeader eyebrow="Opening practice" title="Repertoire trainer" />
        <Trainer entry={training} onDone={() => setTraining(null)} />
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        eyebrow="Openings"
        title="My repertoire"
        subtitle="A small, sound repertoire you understand beats a long list of memorised moves. Add lines from the guides or build your own."
        actions={
          <Button variant="primary" onClick={() => setEditing('new')}>
            <Plus /> New line
          </Button>
        }
      />
      {entries && entries.length === 0 ? (
        <Card>
          <EmptyState title="Your repertoire is empty">Open a guide in the Opening explorer and choose “Add to my repertoire”, or create a line yourself.</EmptyState>
        </Card>
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1fr_minmax(0,420px)]">
          <div className="space-y-6">
            {grouped
              .filter((g) => g.items.length)
              .map((g) => (
                <Card key={g.id}>
                  <CardHeader title={g.label} />
                  <ul className="divide-y divide-line">
                    {g.items.map((e) => (
                      <li key={e.id} className={selected?.id === e.id ? 'bg-surface-2' : ''}>
                        <div className="flex items-center gap-3 px-5 py-3">
                          <button type="button" className="min-w-0 flex-1 text-left" onClick={() => setSelectedId(e.id!)}>
                            <div className="flex items-center gap-2">
                              {e.eco && <Badge tone="gold">{e.eco}</Badge>}
                              <span className="truncate text-sm text-fg">{e.openingName}</span>
                            </div>
                            <div className="mt-0.5 truncate font-mono text-xs text-faint">{e.moves.join(' ')}</div>
                            <div className="text-xs text-faint">
                              Trained {e.trainedCount}× {e.lastTrainedAt ? `· last ${formatDate(e.lastTrainedAt)}` : ''}
                            </div>
                          </button>
                          <Button size="sm" variant="primary" onClick={() => setTraining(e)} data-testid={`train-${e.id}`}>
                            <Dumbbell /> Train
                          </Button>
                          <Button size="icon" variant="ghost" aria-label="Edit line" onClick={() => setEditing(e)}>
                            <Pencil />
                          </Button>
                          <Button size="icon" variant="ghost" aria-label="Delete line" onClick={() => db.openingRepertoire.delete(e.id!)}>
                            <Trash2 />
                          </Button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
          </div>
          <div>
            {selected ? (
              <Card>
                <CardHeader title={selected.openingName} />
                <CardBody>
                  <LineViewer moves={selected.moves} orientation={selected.color === 'w' ? 'white' : 'black'} id="rep-view" />
                  {selected.notes && <p className="mt-3 whitespace-pre-wrap text-sm text-muted">{selected.notes}</p>}
                </CardBody>
              </Card>
            ) : (
              <Card className="p-5 text-sm text-muted">Select a line to view it.</Card>
            )}
          </div>
        </div>
      )}
      <Dialog open={editing !== null} onOpenChange={(o) => !o && setEditing(null)} title={editing === 'new' ? 'New repertoire line' : 'Edit line'} className="max-w-3xl">
        {editing !== null && <Editor initial={editing === 'new' ? null : editing} onClose={() => setEditing(null)} />}
      </Dialog>
    </div>
  );
}

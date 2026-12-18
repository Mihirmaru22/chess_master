import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Chess } from 'chess.js';
import { CheckCircle2, Eye, Lightbulb, PauseCircle, PlayCircle, Repeat, XCircle } from 'lucide-react';
import { db } from '../db/schema';
import type { ReviewCard, ReviewRating } from '../db/types';
import { allowedRatings, formatInterval, previewIntervals, sortDueCards } from '../learning/srs';
import { answerReview, isCorrectAnswer, setCardSuspended } from '../services/reviews';
import { useSettings } from '../app/settings-context';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { ChessBoard, type BoardMove } from '../components/board/ChessBoard';
import { Button, LinkButton } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge, EmptyState, PageHeader } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { formatDate } from '../lib/dates';
import { cn } from '../lib/utils';

const CATEGORY_LABEL: Record<string, string> = {
  'repeated-blunder': 'Repeated blunder',
  'failed-puzzle': 'Failed puzzle',
  'missed-mate': 'Missed mate',
  'opening-mistake': 'Opening mistake',
  'endgame-mistake': 'Endgame mistake',
  blunder: 'Blunder',
  mistake: 'Mistake',
  lesson: 'Lesson position',
  position: 'Saved position',
};
const RATING_LABEL: Record<ReviewRating, string> = { again: 'Again', hard: 'Hard', good: 'Good', easy: 'Easy' };

function ReviewSession({ queue }: { queue: ReviewCard[] }) {
  const settings = useSettings();
  const [idx, setIdx] = useState(0);
  const card = queue[idx];
  const [answered, setAnswered] = useState<{ correct: boolean; played?: string } | null>(null);
  const [usedHint, setUsedHint] = useState(false);
  const [fen, setFen] = useState(card?.fen ?? '');
  const [last, setLast] = useState<{ from: string; to: string } | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!card) return;
    setAnswered(null);
    setUsedHint(false);
    setFen(card.fen);
    setLast(null);
  }, [card]);

  const preview = useMemo(() => (card ? previewIntervals(card, Date.now(), settings.srs) : null), [card, settings.srs]);
  if (!card) {
    return (
      <EmptyState icon={<CheckCircle2 />} title="Session complete" action={<LinkButton to="/" variant="primary">Back to the dashboard</LinkButton>}>
        Every due card has been reviewed. New cards come from your games, failed puzzles and lessons.
      </EmptyState>
    );
  }
  const orientation = new Chess(card.fen).turn() === 'w' ? 'white' : 'black';

  const onMove = (m: BoardMove) => {
    if (answered) return false;
    const c = new Chess(card.fen);
    let san: string;
    try {
      san = c.move(m).san;
    } catch {
      return false;
    }
    const correct = isCorrectAnswer(card, san);
    setFen(c.fen());
    setLast({ from: m.from, to: m.to });
    setAnswered({ correct, played: san });
    return true;
  };

  const rate = async (r: ReviewRating) => {
    if (!answered || busy) return;
    setBusy(true);
    await answerReview(card.id!, r, answered.correct, answered.played);
    setBusy(false);
    setIdx(idx + 1);
  };

  const ratings = answered ? allowedRatings(answered.correct, usedHint) : [];
  const solutionSquare = (() => {
    try {
      return new Chess(card.fen).move(card.solution[0]!).from;
    } catch {
      return null;
    }
  })();

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,560px)_1fr]">
      <ChessBoard
        id="review-board"
        fen={fen}
        orientation={orientation}
        movable={answered ? false : new Chess(card.fen).turn()}
        onMove={onMove}
        lastMove={last}
        annotation={usedHint && solutionSquare && !answered ? { highlights: [{ square: solutionSquare, tone: 'blue' }] } : undefined}
      />
      <div className="space-y-4">
        <div className="flex items-center justify-between text-xs text-muted">
          <span>
            Card {idx + 1} of {queue.length}
          </span>
          <Badge tone={card.priority >= 60 ? 'bad' : 'gold'}>{CATEGORY_LABEL[card.category] ?? card.category}</Badge>
        </div>
        <Card className="p-5">
          <p className="font-display text-xl">{orientation === 'white' ? 'White' : 'Black'} to move — find the best move.</p>
          {card.note && <p className="mt-1 text-sm text-muted">{card.note}</p>}
          {card.originalMove && !answered && <p className="mt-2 text-sm text-muted">In the original position, {card.originalMove} was played.</p>}

          {answered && (
            <div className="mt-4 space-y-3 animate-fade" data-testid="review-result">
              <p className={cn('flex items-center gap-2 text-sm font-medium', answered.correct ? 'text-ok' : 'text-bad')}>
                {answered.correct ? <CheckCircle2 className="size-4" /> : <XCircle className="size-4" />}
                {answered.correct ? `${answered.played ?? ''} — correct.` : answered.played ? `${answered.played} is not the answer. Best: ${card.solution[0]}.` : `Answer: ${card.solution[0]}.`}
              </p>
              <p className="text-sm text-fg/90">{card.explanation}</p>
              {card.whyOriginalFailed && <p className="text-sm text-muted">Why {card.originalMove ?? 'the original move'} failed: {card.whyOriginalFailed}</p>}
              {card.line && card.line.length > 0 && <p className="font-mono text-xs text-muted">Line: {card.line.join(' ')}</p>}
            </div>
          )}

          <div className="mt-5 flex flex-wrap gap-2">
            {!answered && (
              <>
                <Button size="sm" variant="outline" disabled={usedHint} onClick={() => setUsedHint(true)}>
                  <Lightbulb /> Hint
                </Button>
                <Button size="sm" variant="ghost" onClick={() => setAnswered({ correct: false })}>
                  <Eye /> Show answer
                </Button>
              </>
            )}
            {answered &&
              (['again', 'hard', 'good', 'easy'] as ReviewRating[]).map((r) => {
                const allowed = ratings.includes(r);
                return (
                  <Button key={r} size="sm" variant={r === 'good' && allowed ? 'primary' : 'secondary'} disabled={!allowed || busy} onClick={() => rate(r)} data-testid={`rate-${r}`} title={allowed ? undefined : 'Not available: a wrong answer or a hint limits the rating'}>
                    {RATING_LABEL[r]}
                    {preview && <span className="ml-1 text-xs opacity-70">{formatInterval(answered.correct || r === 'again' ? preview[r] : preview.again)}</span>}
                  </Button>
                );
              })}
          </div>
          {answered && !answered.correct && <p className="mt-2 text-xs text-faint">A wrong answer is always scheduled as “Again” so the card returns soon.</p>}
        </Card>
        {card.themes.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {card.themes.slice(0, 5).map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function Review() {
  useTrainingTimer('review');
  const [now] = useState(() => Date.now());
  const due = useLiveQuery(async () => sortDueCards(await db.reviewCards.where('nextReviewAt').belowOrEqual(now).filter((c) => c.status !== 'suspended').toArray(), now), [now]);
  const all = useLiveQuery(() => db.reviewCards.orderBy('nextReviewAt').toArray(), []);
  const [session, setSession] = useState<ReviewCard[] | null>(null);

  return (
    <div>
      <PageHeader eyebrow="Spaced repetition" title="Review" subtitle="Positions from your own games, failed puzzles and lessons return at growing intervals. Priority: repeated blunders, failed puzzles, missed mates, opening and endgame mistakes." />
      <Tabs defaultValue="due">
        <TabsList>
          <TabsTrigger value="due">Due now {due ? `(${due.length})` : ''}</TabsTrigger>
          <TabsTrigger value="all">All cards {all ? `(${all.length})` : ''}</TabsTrigger>
        </TabsList>
        <TabsContent value="due">
          {session ? (
            <ReviewSession queue={session} />
          ) : due && due.length > 0 ? (
            <Card className="p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-display text-2xl">{due.length} card{due.length > 1 ? 's' : ''} due</p>
                  <p className="mt-1 text-sm text-muted">Highest priority first: {[...new Set(due.slice(0, 4).map((c) => CATEGORY_LABEL[c.category] ?? c.category))].join(', ')}.</p>
                </div>
                <Button variant="primary" size="lg" onClick={() => setSession(due)} data-testid="start-review">
                  <PlayCircle /> Start review
                </Button>
              </div>
            </Card>
          ) : (
            <Card>
              <EmptyState icon={<Repeat />} title="Nothing due right now" action={<LinkButton to="/puzzles">Solve puzzles</LinkButton>}>
                {all && all.length > 0 ? `Next card due ${formatDate(Math.min(...all.filter((c) => c.status !== 'suspended').map((c) => c.nextReviewAt)))}.` : 'Cards are created automatically from failed puzzles, analysed game mistakes and completed lessons.'}
              </EmptyState>
            </Card>
          )}
        </TabsContent>
        <TabsContent value="all">
          <Card className="overflow-hidden">
            {all && all.length === 0 && <EmptyState title="No review cards yet" />}
            {all && all.length > 0 && (
              <div className="scrollbar-thin overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-2 text-xs text-faint">
                    <tr>
                      <th className="px-4 py-2 font-medium">Card</th>
                      <th className="px-4 py-2 font-medium">Category</th>
                      <th className="px-4 py-2 font-medium">Next review</th>
                      <th className="px-4 py-2 font-medium">Interval</th>
                      <th className="px-4 py-2 font-medium">Record</th>
                      <th className="px-4 py-2" />
                    </tr>
                  </thead>
                  <tbody>
                    {all.map((c) => (
                      <tr key={c.id} className={cn('border-t border-line', c.status === 'suspended' && 'opacity-50')}>
                        <td className="max-w-xs truncate px-4 py-2 text-fg">{c.note ?? `Best move ${c.solution[0]}`}</td>
                        <td className="px-4 py-2 text-muted">{CATEGORY_LABEL[c.category] ?? c.category}</td>
                        <td className="px-4 py-2 tabular-nums text-muted">{c.status === 'suspended' ? 'suspended' : formatDate(c.nextReviewAt)}</td>
                        <td className="px-4 py-2 tabular-nums text-muted">{formatInterval(c.interval)}</td>
                        <td className="px-4 py-2 tabular-nums text-muted">
                          {c.correctCount}/{c.reviewCount}
                        </td>
                        <td className="px-4 py-2 text-right">
                          <Button size="sm" variant="ghost" onClick={() => setCardSuspended(c.id!, c.status !== 'suspended')} aria-label={c.status === 'suspended' ? 'Resume card' : 'Suspend card'}>
                            {c.status === 'suspended' ? <PlayCircle /> : <PauseCircle />}
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

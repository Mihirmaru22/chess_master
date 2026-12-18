import { useEffect, useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { BookOpen, ChevronLeft, Globe, Lock, Plus, RotateCcw } from 'lucide-react';
import { GameState, START_FEN } from '../chess/game';
import { COMMON_TRAPS, OPENING_GUIDES, OPENING_PRINCIPLES, bookContinuations, loadOpenings, openingForFen, type BookMove, type OpeningGuide } from '../content/openings';
import { currentPhase } from '../services/curriculum';
import { lessonProgressMap } from '../services/stats';
import { ExternalError, fetchExplorer, type ExplorerResult } from '../services/external';
import { getSettings } from '../services/settings';
import { useOnline } from '../hooks/useOnline';
import { useTrainingTimer } from '../hooks/useTrainingTimer';
import { ChessBoard, type BoardMove } from '../components/board/ChessBoard';
import { LineViewer } from '../components/board/LineViewer';
import { MoveList } from '../components/board/MoveList';
import { Button, LinkButton } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, ExternalLink, PageHeader, Select, Switch } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { cn } from '../lib/utils';

const GROUP_LABEL = { white: 'With White', 'black-vs-e4': 'With Black against 1.e4', 'black-vs-d4': 'With Black against 1.d4' } as const;

function GuideView({ guide, onBack }: { guide: OpeningGuide; onBack: () => void }) {
  const [line, setLine] = useState<{ moves: string[]; ply?: number; title: string }>({ moves: guide.mainLine, title: 'Main line' });
  return (
    <div>
      <Button size="sm" variant="ghost" onClick={onBack} className="mb-3">
        <ChevronLeft /> All openings
      </Button>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,480px)_1fr]">
        <div>
          <p className="mb-2 text-sm text-muted">{line.title}</p>
          <LineViewer moves={line.moves} {...(line.ply !== undefined ? { initialPly: line.ply } : {})} orientation={guide.side === 'w' ? 'white' : 'black'} id="guide-board" />
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex items-center gap-2">
              <Badge tone="gold">{guide.eco}</Badge>
              <Badge>{GROUP_LABEL[guide.group]}</Badge>
            </div>
            <h2 className="mt-2 font-display text-2xl">{guide.name}</h2>
            <p className="mt-2 text-sm text-fg/90">{guide.summary}</p>
          </div>
          <Card>
            <CardHeader title="Key ideas" />
            <CardBody>
              <ul className="list-disc space-y-1.5 pl-5 text-sm text-fg/90">
                {guide.ideas.map((i) => (
                  <li key={i}>{i}</li>
                ))}
              </ul>
            </CardBody>
          </Card>
          <Card>
            <CardHeader title="Lines to study" />
            <ul className="divide-y divide-line">
              <li>
                <button type="button" className="w-full px-5 py-2.5 text-left hover:bg-surface-2" onClick={() => setLine({ moves: guide.mainLine, title: 'Main line' })}>
                  <div className="text-sm text-fg">Main line</div>
                  <div className="font-mono text-xs text-faint">{guide.mainLine.join(' ')}</div>
                </button>
              </li>
              {guide.variations.map((v) => (
                <li key={v.name}>
                  <button type="button" className="w-full px-5 py-2.5 text-left hover:bg-surface-2" onClick={() => setLine({ moves: v.moves, title: v.name })}>
                    <div className="text-sm text-fg">{v.name}</div>
                    <div className="text-xs text-muted">{v.note}</div>
                  </button>
                </li>
              ))}
              {guide.modelPositions.map((m, i) => (
                <li key={`m${i}`}>
                  <button type="button" className="w-full px-5 py-2.5 text-left hover:bg-surface-2" onClick={() => setLine({ moves: guide.mainLine, ply: m.ply < 0 ? guide.mainLine.length : m.ply, title: 'Model position' })}>
                    <div className="text-sm text-fg">Model position</div>
                    <div className="text-xs text-muted">{m.caption}</div>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <CardHeader title="Common mistakes" />
            <ul className="divide-y divide-line">
              {guide.commonMistakes.map((m, i) => (
                <li key={i}>
                  <button type="button" className="w-full px-5 py-2.5 text-left hover:bg-surface-2" onClick={() => setLine({ moves: m.moves, title: 'Common mistake' })}>
                    <div className="text-sm text-fg/90">{m.text}</div>
                    <div className="font-mono text-xs text-faint">{m.moves.join(' ')}</div>
                  </button>
                </li>
              ))}
            </ul>
          </Card>
          {guide.tactics.length > 0 && (
            <Card>
              <CardHeader title="Typical tactics" />
              <CardBody>
                <ul className="list-disc space-y-1.5 pl-5 text-sm text-fg/90">
                  {guide.tactics.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </CardBody>
            </Card>
          )}
          <LinkButton to={`/repertoire?add=${guide.id}`} variant="primary">
            <Plus /> Add to my repertoire
          </LinkButton>
        </div>
      </div>
    </div>
  );
}

function Explorer() {
  const online = useOnline();
  const [game, setGame] = useState(() => GameState.fromFen(START_FEN));
  const [book, setBook] = useState<BookMove[] | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [live, setLive] = useState(false);
  const [source, setSource] = useState<'lichess' | 'masters'>('lichess');
  const [stats, setStats] = useState<{ fen: string; data: ExplorerResult } | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const fen = game.fen();

  useEffect(() => {
    let alive = true;
    void bookContinuations(fen).then((b) => alive && setBook(b));
    void loadOpenings().then(() => {
      if (!alive) return;
      // Walk back to the most specific named position on the current line.
      let g = game;
      let found = openingForFen(g.fen());
      while (!found && g.canUndo()) {
        g = g.undo();
        found = openingForFen(g.fen());
      }
      setName(found ? `${found.eco} ${found.name}` : null);
    });
    return () => {
      alive = false;
    };
  }, [fen, game]);

  useEffect(() => {
    if (!live || !online) return;
    let alive = true;
    setLoading(true);
    setStatsError(null);
    const t = setTimeout(async () => {
      try {
        const token = (await getSettings()).lichessToken || undefined;
        const data = await fetchExplorer(fen, source, token);
        if (alive) setStats({ fen, data });
      } catch (e) {
        if (alive) setStatsError(e instanceof ExternalError ? e.message : 'Could not load statistics.');
      } finally {
        if (alive) setLoading(false);
      }
    }, 400);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [fen, live, online, source]);

  const play = (m: BoardMove | string) => {
    const n = game.move(m);
    if (!n) return false;
    setGame(n);
    return true;
  };
  const last = game.lastMove();
  const s = stats?.fen === fen ? stats.data : null;
  const total = s ? s.white + s.draws + s.black : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,480px)_1fr]">
      <div>
        <ChessBoard id="explorer-board" fen={fen} movable="both" onMove={play} lastMove={last ? { from: last.from, to: last.to } : null} />
        <div className="mt-2 flex justify-center gap-1">
          <Button size="sm" variant="ghost" onClick={() => setGame((g) => g.undo())} disabled={!game.canUndo()}>
            <ChevronLeft /> Back
          </Button>
          <Button size="sm" variant="ghost" onClick={() => setGame(GameState.fromFen(START_FEN))}>
            <RotateCcw /> Start
          </Button>
        </div>
        <MoveList sans={game.history()} current={game.ply()} onSelect={(p) => setGame((g) => g.goToPly(p))} className="mt-2 max-h-28" />
      </div>
      <div className="space-y-4">
        <Card className="p-5">
          <p className="text-xs uppercase tracking-wide text-faint">Position</p>
          <p className="mt-1 font-display text-xl" data-testid="explorer-name">
            {name ?? (game.ply() === 0 ? 'Starting position' : 'Not a named opening position')}
          </p>
        </Card>
        <Card>
          <CardHeader title="Offline book" subtitle="Named continuations from the bundled Lichess opening catalogue (CC0). This lists names only — no popularity or results." icon={<BookOpen className="size-4" />} />
          {book && book.length === 0 ? (
            <p className="px-5 pb-4 text-sm text-muted">No named continuations from here — you are out of the catalogue.</p>
          ) : (
            <ul className="divide-y divide-line" data-testid="book-moves">
              {book?.slice(0, 12).map((b) => (
                <li key={b.san}>
                  <button type="button" onClick={() => play(b.san)} className="flex w-full items-center gap-3 px-5 py-2 text-left hover:bg-surface-2">
                    <span className="w-14 font-mono text-sm text-fg">{b.san}</span>
                    <span className="min-w-0 flex-1 truncate text-xs text-muted">{b.names[0] ?? `${b.lines} named line${b.lines > 1 ? 's' : ''} continue`}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card>
          <CardHeader
            title="Live statistics"
            subtitle={
              <>
                Real game statistics from the Lichess opening explorer. When enabled, the current position (FEN) is sent to explorer.lichess.ovh.
              </>
            }
            icon={<Globe className="size-4" />}
            action={<Switch checked={live} onChange={setLive} label="Load live statistics" id="explorer-live" />}
          />
          {live && (
            <CardBody className="space-y-3">
              <Select value={source} onChange={(e) => setSource(e.target.value as 'lichess' | 'masters')} className="max-w-60">
                <option value="lichess">Lichess players 1200–1800</option>
                <option value="masters">Masters games</option>
              </Select>
              {!online && <p className="text-sm text-bad">Offline — use the offline book above.</p>}
              {statsError && <p className="text-sm text-bad">{statsError}</p>}
              {loading && <p className="text-sm text-muted">Loading…</p>}
              {s && (
                <>
                  <p className="text-xs text-muted">
                    {total.toLocaleString()} games · {s.source}
                  </p>
                  <table className="w-full text-sm">
                    <thead className="text-xs text-faint">
                      <tr>
                        <th className="py-1 text-left font-medium">Move</th>
                        <th className="py-1 text-right font-medium">Games</th>
                        <th className="py-1 pl-4 text-left font-medium">White / Draw / Black</th>
                      </tr>
                    </thead>
                    <tbody>
                      {s.moves.map((m) => {
                        const n = m.white + m.draws + m.black;
                        const pct = (x: number) => (n ? Math.round((x / n) * 100) : 0);
                        return (
                          <tr key={m.uci} className="cursor-pointer border-t border-line hover:bg-surface-2" onClick={() => play(m.san)}>
                            <td className="py-1.5 font-mono text-fg">{m.san}</td>
                            <td className="py-1.5 text-right tabular-nums text-muted">{n.toLocaleString()}</td>
                            <td className="py-1.5 pl-4">
                              <div className="flex h-4 w-full max-w-56 overflow-hidden rounded text-[10px] leading-4" aria-label={`White ${pct(m.white)}%, draws ${pct(m.draws)}%, Black ${pct(m.black)}%`}>
                                <span className="bg-[#ece5d4] px-1 text-[#1b1a18]" style={{ width: `${pct(m.white)}%` }}>
                                  {pct(m.white) >= 15 ? `${pct(m.white)}%` : ''}
                                </span>
                                <span className="bg-[#8a857b] px-1 text-[#1b1a18]" style={{ width: `${pct(m.draws)}%` }}>
                                  {pct(m.draws) >= 15 ? `${pct(m.draws)}%` : ''}
                                </span>
                                <span className="bg-[#2b2925] px-1 text-[#ece5d4]" style={{ width: `${pct(m.black)}%` }}>
                                  {pct(m.black) >= 15 ? `${pct(m.black)}%` : ''}
                                </span>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                  <p className="text-xs text-faint">
                    Data: <ExternalLink href="https://lichess.org/analysis#explorer">Lichess opening explorer</ExternalLink>
                  </p>
                </>
              )}
            </CardBody>
          )}
        </Card>
      </div>
    </div>
  );
}

export default function Openings() {
  useTrainingTimer('opening');
  const progress = useLiveQuery(() => lessonProgressMap(), []);
  const phase = progress ? currentPhase(progress) : 0;
  const [open, setOpen] = useState<OpeningGuide | null>(null);
  const [trap, setTrap] = useState(0);
  const groups = useMemo(() => (['white', 'black-vs-e4', 'black-vs-d4'] as const).map((g) => ({ g, guides: OPENING_GUIDES.filter((x) => x.group === g) })), []);
  return (
    <div>
      <PageHeader eyebrow="Openings" title="Opening explorer" subtitle="Principles first, then a small set of sound openings introduced as you progress through the curriculum." />
      <Tabs defaultValue="guides">
        <TabsList>
          <TabsTrigger value="guides">Guides</TabsTrigger>
          <TabsTrigger value="principles">Principles</TabsTrigger>
          <TabsTrigger value="traps">Traps</TabsTrigger>
          <TabsTrigger value="explorer">Explorer</TabsTrigger>
        </TabsList>
        <TabsContent value="guides">
          {open ? (
            <GuideView guide={open} onBack={() => setOpen(null)} />
          ) : (
            <div className="space-y-6">
              {groups.map(({ g, guides }) => (
                <section key={g}>
                  <h2 className="mb-2 text-sm font-semibold text-muted">{GROUP_LABEL[g]}</h2>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {guides.map((x) => {
                      const locked = x.introducedIn > phase;
                      return (
                        <button
                          key={x.id}
                          type="button"
                          onClick={() => setOpen(x)}
                          data-testid={`guide-${x.id}`}
                          className={cn('rounded-xl border border-line bg-surface p-4 text-left transition-colors hover:border-line-strong', locked && 'opacity-70')}
                        >
                          <div className="flex items-center justify-between">
                            <Badge tone="gold">{x.eco}</Badge>
                            {locked ? (
                              <span className="flex items-center gap-1 text-xs text-faint">
                                <Lock className="size-3" /> Phase {x.introducedIn}
                              </span>
                            ) : (
                              <span className="text-xs text-ok">Recommended now</span>
                            )}
                          </div>
                          <div className="mt-2 font-display text-lg text-fg">{x.name}</div>
                          <div className="mt-1 line-clamp-2 text-sm text-muted">{x.summary}</div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              ))}
              <p className="text-xs text-faint">Locked guides can still be read; they are recommended once you reach that phase so you learn principles before memorising lines.</p>
            </div>
          )}
        </TabsContent>
        <TabsContent value="principles">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {OPENING_PRINCIPLES.map((p, i) => (
              <Card key={p.title} className="p-5">
                <div className="font-mono text-xs text-gold">{String(i + 1).padStart(2, '0')}</div>
                <div className="mt-1 font-display text-lg text-fg">{p.title}</div>
                <p className="mt-1 text-sm text-muted">{p.text}</p>
              </Card>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="traps">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,480px)_1fr]">
            <LineViewer moves={COMMON_TRAPS[trap]!.moves} id="trap-board" />
            <div className="space-y-2">
              {COMMON_TRAPS.map((t, i) => (
                <button key={t.name} type="button" onClick={() => setTrap(i)} className={cn('w-full rounded-xl border p-4 text-left', i === trap ? 'border-gold bg-gold-soft' : 'border-line bg-surface hover:border-line-strong')}>
                  <div className="font-display text-lg text-fg">{t.name}</div>
                  <div className="font-mono text-xs text-faint">{t.moves.join(' ')}</div>
                  <p className="mt-1 text-sm text-muted">{t.lesson}</p>
                </button>
              ))}
            </div>
          </div>
        </TabsContent>
        <TabsContent value="explorer">
          <Explorer />
        </TabsContent>
      </Tabs>
    </div>
  );
}

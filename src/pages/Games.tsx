import { useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link, useNavigate } from 'react-router-dom';
import { Download, FileUp, Search, Trash2 } from 'lucide-react';
import { db } from '../db/schema';
import type { GameRecord } from '../db/types';
import { deleteGame, importPgnGames } from '../services/games';
import { ExternalError, fetchChessComGames, fetchLichessGames, validUsername } from '../services/external';
import { getSettings } from '../services/settings';
import { checkFen, MAX_PGN_LENGTH } from '../chess/validation';
import { downloadText } from '../services/backup';
import { useOnline } from '../hooks/useOnline';
import { Button } from '../components/ui/button';
import { Card, CardBody, CardHeader } from '../components/ui/card';
import { Badge, EmptyState, Input, PageHeader, Select, Textarea } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Dialog } from '../components/ui/dialog';
import { notify } from '../lib/events';
import { formatDate } from '../lib/dates';

const OUTCOME_TONE = { win: 'ok', loss: 'bad', draw: 'neutral', unfinished: 'neutral', 'n/a': 'neutral' } as const;

function ImportPanel({ onDone }: { onDone: () => void }) {
  const online = useOnline();
  const profile = useLiveQuery(() => db.profile.get('me'), []);
  const [pgn, setPgn] = useState('');
  const [user, setUser] = useState('');
  const [platform, setPlatform] = useState<'lichess' | 'chesscom'>('lichess');
  const [count, setCount] = useState(10);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ tone: 'ok' | 'bad'; text: string } | null>(null);
  const [fen, setFen] = useState('');
  const [onlineUser, setOnlineUser] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const runImport = async (text: string, username?: string, plat?: string) => {
    setBusy(true);
    setMsg(null);
    try {
      const r = await importPgnGames(text, { ...(username ? { username } : {}), ...(plat ? { platform: plat } : {}) });
      const parts = [`Imported ${r.imported.length} game${r.imported.length === 1 ? '' : 's'}`];
      if (r.duplicates) parts.push(`${r.duplicates} already in your history`);
      if (r.errors.length) parts.push(`${r.errors.length} rejected (${r.errors.slice(0, 2).join('; ')})`);
      setMsg({ tone: r.imported.length ? 'ok' : 'bad', text: parts.join(' · ') + '.' });
      if (r.imported.length) onDone();
    } catch (e) {
      setMsg({ tone: 'bad', text: e instanceof Error ? e.message : String(e) });
    } finally {
      setBusy(false);
    }
  };

  const defaultUser = (platform === 'lichess' ? profile?.preferences.lichessUsername : profile?.preferences.chessComUsername) ?? '';
  const fetchPlatform = async () => {
    const user = (onlineUser ?? defaultUser).trim();
    if (!validUsername(user)) return setMsg({ tone: 'bad', text: 'Enter a valid username.' });
    setBusy(true);
    setMsg(null);
    try {
      const text = platform === 'lichess' ? await fetchLichessGames(user, count, (await getSettings()).lichessToken || undefined) : (await fetchChessComGames(user, count)).join('\n\n');
      if (!text.trim()) {
        setMsg({ tone: 'bad', text: 'No public games found for that account.' });
        setBusy(false);
        return;
      }
      await runImport(text, user, platform === 'lichess' ? 'Lichess' : 'Chess.com');
    } catch (e) {
      setMsg({ tone: 'bad', text: e instanceof ExternalError ? e.message : 'The request failed.' });
      setBusy(false);
    }
  };

  return (
    <Tabs defaultValue="paste">
      <TabsList>
        <TabsTrigger value="paste">Paste PGN</TabsTrigger>
        <TabsTrigger value="file">PGN file</TabsTrigger>
        <TabsTrigger value="online">From Lichess / Chess.com</TabsTrigger>
        <TabsTrigger value="fen">Position (FEN)</TabsTrigger>
      </TabsList>
      <TabsContent value="paste" className="space-y-3">
        <Textarea rows={8} value={pgn} onChange={(e) => setPgn(e.target.value)} placeholder={'[Event "Casual game"]\n[White "You"]\n...\n\n1. e4 e5 2. Nf3 ...'} className="font-mono text-xs" data-testid="pgn-input" maxLength={MAX_PGN_LENGTH} />
        <div className="flex flex-wrap items-center gap-2">
          <Input className="max-w-52" placeholder="Your name in the PGN (optional)" value={user} onChange={(e) => setUser(e.target.value)} />
          <Button variant="primary" disabled={busy || !pgn.trim()} onClick={() => runImport(pgn, user || undefined)} data-testid="pgn-import">
            Import
          </Button>
        </div>
      </TabsContent>
      <TabsContent value="file" className="space-y-3">
        <p className="text-sm text-muted">Choose a .pgn file (up to {Math.round(MAX_PGN_LENGTH / 1000)} KB, 200 games). Every move is validated before it is stored.</p>
        <input
          ref={fileRef}
          type="file"
          accept=".pgn,application/x-chess-pgn,text/plain"
          className="hidden"
          onChange={async (e) => {
            const f = e.target.files?.[0];
            e.target.value = '';
            if (!f) return;
            if (f.size > MAX_PGN_LENGTH) return setMsg({ tone: 'bad', text: 'The file is too large.' });
            await runImport(await f.text(), user || undefined);
          }}
        />
        <div className="flex flex-wrap items-center gap-2">
          <Input className="max-w-52" placeholder="Your name in the PGN (optional)" value={user} onChange={(e) => setUser(e.target.value)} />
          <Button onClick={() => fileRef.current?.click()} disabled={busy}>
            <FileUp /> Choose file
          </Button>
        </div>
      </TabsContent>
      <TabsContent value="online" className="space-y-3">
        <p className="text-sm text-muted">
          Downloads your most recent <strong className="text-fg">public</strong> games through the official public APIs (lichess.org, api.chess.com). No password is needed or stored; only the username is sent.
        </p>
        <div className="flex flex-wrap items-center gap-2">
          <Select value={platform} onChange={(e) => setPlatform(e.target.value as 'lichess' | 'chesscom')} className="max-w-40">
            <option value="lichess">Lichess</option>
            <option value="chesscom">Chess.com</option>
          </Select>
          <Input className="max-w-52" placeholder="Username" value={onlineUser ?? defaultUser} onChange={(e) => setOnlineUser(e.target.value)} aria-label="Username" />
          <Select value={count} onChange={(e) => setCount(+e.target.value)} className="max-w-28">
            {[5, 10, 20, 30].map((n) => (
              <option key={n} value={n}>
                {n} games
              </option>
            ))}
          </Select>
          <Button
            variant="primary"
            disabled={busy || !online}
            onClick={() => void fetchPlatform()}
          >
            {busy ? 'Fetching…' : 'Fetch games'}
          </Button>
        </div>
        {!online && <p className="text-sm text-bad">You are offline.</p>}
      </TabsContent>
      <TabsContent value="fen" className="space-y-3">
        <p className="text-sm text-muted">Open any legal position on the analysis board.</p>
        <div className="flex flex-wrap gap-2">
          <Input className="flex-1 font-mono text-xs" placeholder="rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq - 0 1" value={fen} onChange={(e) => setFen(e.target.value)} data-testid="fen-input" />
          <Button
            variant="primary"
            onClick={() => {
              const r = checkFen(fen);
              if (!r.ok) return setMsg({ tone: 'bad', text: r.error });
              navigate(`/analysis?fen=${encodeURIComponent(r.value)}`);
            }}
          >
            <Search /> Analyse
          </Button>
        </div>
      </TabsContent>
      {msg && (
        <p className={msg.tone === 'ok' ? 'mt-3 text-sm text-ok' : 'mt-3 text-sm text-bad'} role="status" data-testid="import-message">
          {msg.text}
        </p>
      )}
    </Tabs>
  );
}

export default function Games() {
  const [source, setSource] = useState<'all' | GameRecord['source']>('all');
  const [outcome, setOutcome] = useState<'all' | GameRecord['outcome']>('all');
  const [confirm, setConfirm] = useState<GameRecord | null>(null);
  const [showImport, setShowImport] = useState(false);
  const games = useLiveQuery(() => db.games.orderBy('completedAt').reverse().toArray(), []);
  const filtered = (games ?? []).filter((g) => (source === 'all' || g.source === source) && (outcome === 'all' || g.outcome === outcome));

  return (
    <div>
      <PageHeader
        eyebrow="Play & analyse"
        title="Game history"
        subtitle="Your games against the computer and imported games. Analyse them to turn mistakes into review cards."
        actions={
          <>
            <Button onClick={() => setShowImport((s) => !s)} variant={showImport ? 'secondary' : 'primary'} data-testid="toggle-import">
              <FileUp /> Import
            </Button>
            <Button
              disabled={!filtered.length}
              onClick={() => downloadText(`chess-quest-games-${new Date().toISOString().slice(0, 10)}.pgn`, filtered.map((g) => g.pgn).join('\n\n'), 'application/x-chess-pgn')}
            >
              <Download /> Export PGN
            </Button>
          </>
        }
      />
      {showImport && (
        <Card className="mb-6">
          <CardHeader title="Import games" />
          <CardBody>
            <ImportPanel onDone={() => notify({ kind: 'success', title: 'Games imported' })} />
          </CardBody>
        </Card>
      )}
      <div className="mb-4 flex flex-wrap gap-2">
        <Select value={source} onChange={(e) => setSource(e.target.value as typeof source)} className="max-w-44" aria-label="Source">
          <option value="all">All sources</option>
          <option value="engine">vs computer</option>
          <option value="import">Imported</option>
        </Select>
        <Select value={outcome} onChange={(e) => setOutcome(e.target.value as typeof outcome)} className="max-w-44" aria-label="Result">
          <option value="all">All results</option>
          <option value="win">Wins</option>
          <option value="loss">Losses</option>
          <option value="draw">Draws</option>
        </Select>
      </div>
      <Card className="overflow-hidden">
        {games && filtered.length === 0 ? (
          <EmptyState title={games.length ? 'No games match the filter' : 'No games yet'} action={<Link className="text-sm text-gold underline" to="/play">Play a game</Link>}>
            {games.length ? undefined : 'Play against the computer or import games from PGN, Lichess or Chess.com.'}
          </EmptyState>
        ) : (
          <ul className="divide-y divide-line" data-testid="games-list">
            {filtered.map((g) => (
              <li key={g.id} className="flex items-center gap-4 px-5 py-3 hover:bg-surface-2">
                <Link to={`/games/${g.id}`} className="flex min-w-0 flex-1 items-center gap-4">
                  <Badge tone={OUTCOME_TONE[g.outcome]} className="w-14 justify-center">
                    {g.outcome === 'n/a' ? g.result : g.outcome}
                  </Badge>
                  <div className="min-w-0">
                    <div className="truncate text-sm text-fg">
                      {g.userColor ? `${g.userColor === 'w' ? 'White' : 'Black'} vs ${g.opponent}` : g.opponent}
                    </div>
                    <div className="truncate text-xs text-faint">
                      {formatDate(g.completedAt)} · {g.opening ? `${g.opening.eco} ${g.opening.name}` : 'Opening not identified'} · {Math.ceil(g.moves.length / 2)} moves · {g.termination}
                    </div>
                  </div>
                </Link>
                {g.summary ? <span className="hidden text-xs text-muted sm:inline">Accuracy {Math.round(g.summary.accuracy)}% · {g.summary.blunders} blunders</span> : <span className="hidden text-xs text-faint sm:inline">Not analysed</span>}
                <Button size="icon" variant="ghost" aria-label="Delete game" onClick={() => setConfirm(g)}>
                  <Trash2 />
                </Button>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)} title="Delete this game?" description="The game and its analysis are removed from this browser. Review cards created from it are kept.">
        <div className="mt-4 flex justify-end gap-2">
          <Button onClick={() => setConfirm(null)}>Cancel</Button>
          <Button
            variant="danger"
            onClick={async () => {
              if (confirm?.id) await deleteGame(confirm.id);
              setConfirm(null);
            }}
          >
            Delete
          </Button>
        </div>
      </Dialog>
    </div>
  );
}

# Chess Quest — Personal Chess Training Academy

Chess Quest is a local-first chess training app for one person. It takes a beginner whose rating is unknown and works toward a long-term target of about 1500. It is a structured, gamified academy: lessons, puzzles, spaced-repetition review, games against Stockfish, game analysis, openings, endgames and progress analytics.

Everything runs in the browser. There is no account, backend, runtime AI or API key. Your data lives in IndexedDB on your device, and the app works offline once it has loaded.

## Quick start

```bash
npm install
```

```bash
npm run dev
```

Open http://localhost:5173. For a production build with the offline service worker:

```bash
npm run build
```

```bash
npm run preview
```

Requires Node 20 or later. `npm run dev` and `npm run build` copy the Stockfish engine files into `public/stockfish/` automatically.

### Scripts

| Script | What it does |
|---|---|
| `npm run dev` / `build` / `preview` | Vite dev server, production build (typecheck first), and preview of the build |
| `npm run typecheck` | `tsc --noEmit` |
| `npm test` | Unit, storage and component tests (Vitest, React Testing Library, the real Stockfish WASM under Node) |
| `npm run test:e2e` | Playwright end-to-end tests. Builds the app and serves it on port 4173 |
| `npm run data:verify` | Runs the real engine over every lesson and endgame position to check the content (slow) |
| `npm run engine:ladder` | Engine-vs-engine matches between adjacent opponent presets (slow, see below) |
| `npm run data:puzzles` | Rebuilds the bundled puzzle subset from the Lichess puzzle database |
| `npm run data:openings` | Rebuilds the opening-name book from `lichess-org/chess-openings` |

## What is in the app

| Page | Route | Purpose |
|---|---|---|
| Onboarding | `/welcome` | Name, daily minutes, preferences, then a 6-section diagnostic (rules, values, mates, tactics, evaluation, practical). The result is a provisional skill profile with a confidence level, never an exact Elo. |
| Dashboard | `/` | One clear next action, the 45-minute daily plan, daily missions, streak, recent games |
| Learning Path | `/learn` | Five fixed, sequential phases (0–4) with 61 lessons. Lessons unlock in order. |
| Lesson | `/learn/:id` | Ten parts per lesson: objective, short explanation, board demonstration, interactive position, guided exercise (hints), independent challenge (with thinking questions), solution explanation, knowledge check, completion record, and review cards created from the lesson's exercises |
| Puzzles | `/puzzles` | Real Lichess puzzles with learning and timed modes, theme filter, per-theme accuracy and history |
| Review | `/review` | SM-2 spaced repetition of your own mistakes (missed puzzles, game blunders, opening and endgame errors) |
| Endgame Academy | `/endgames` | 20 endgame exercises. Play against Stockfish, which verifies whether you kept the win or held the draw. |
| Play Computer | `/play` | Games against Stockfish presets with clocks, takeback (unlimited time only) and resign. Games are saved for analysis. |
| Game History | `/games` | Your games, plus import (PGN paste or file, a Lichess or Chess.com username, FEN) and PGN export |
| Game Analysis | `/games/:id` | Full-game Stockfish analysis: move classification, best line, winning-chances graph, key moments, save to review |
| Analysis Board | `/analysis` | Free analysis with live engine (MultiPV 2), FEN/PGN load and export, saved positions |
| Openings | `/openings` | Opening guides, principles, traps, and an explorer with the offline name book and opt-in live Lichess statistics |
| Repertoire | `/repertoire` | Your own lines, with a trainer that turns errors into review cards |
| External Hub | `/external` | Assignments on Lichess, Chess.com and others, public rating import, and an honest list of what is and isn't automated |
| Analytics | `/analytics` | Six-month default range: time trained, puzzle accuracy and rating, platform ratings, results, mistakes, thinking errors. Charts show empty states, never sample data. |
| Training Calendar | `/calendar` | Month view of training minutes, XP and missions, plus streaks |
| Achievements | `/achievements` | Achievements, the piece-named level ladder (Pawn I … Master), XP rules |
| Settings | `/settings` | Theme (dark/light), board colours, training and review settings, analysis thresholds, integrations, backup/restore/reset, licences |

## Directory structure

```
├── e2e/                      Playwright end-to-end tests
├── public/                   Static assets (icons); public/stockfish is generated, not committed
├── scripts/
│   ├── build-openings.mjs    Builds the opening-name book (CC0 lichess-org/chess-openings)
│   ├── build-puzzles.mjs     Builds the puzzle subset (CC0 Lichess puzzle database)
│   ├── copy-engine.mjs       Copies Stockfish WASM from node_modules into public/stockfish
│   ├── content.verify.test.ts        Engine verification of lessons and endgames (npm run data:verify)
│   ├── difficulty-ladder.ladder.test.ts  Preset strength ladder (npm run engine:ladder)
│   └── data-src/             Downloaded source data (large files are git-ignored)
└── src/
    ├── analysis/             Move classification (win-% based, configurable thresholds)
    ├── app/                  Settings context (theme, board, preferences)
    ├── chess/                chess.js wrapper: game state, PGN/FEN validation, pawn structure
    ├── components/           UI kit (shadcn-style), board, exercise runners, charts, layout
    ├── content/              Curriculum (phases 0–4), diagnostic, endgames, openings, Socratic trees,
    │                         external tasks, puzzles.json (generated)
    ├── db/                   Dexie schema (versioned migrations) and record types
    ├── engine/               UCI engine client, Web Worker transport, opponent presets
    ├── hooks/                Data, engine, online-status and training-timer hooks
    ├── learning/             Pure logic: SM-2, XP and levels, missions, daily plan, streaks, puzzle rating, achievements
    ├── lib/                  Dates, events/toasts, seeded RNG, utilities
    ├── pages/                One file per page (16 pages plus onboarding and the lesson player)
    └── services/             Persistence and orchestration: lessons, reviews, games, analytics, backup, external APIs
```

## How the important parts work

### Engine

- The engine is Stockfish 19 (lite, single-threaded WASM) from the `stockfish` npm package. It runs in a Web Worker, so it never blocks the UI.
- Analysis and play use separate workers, so analysing a game never disturbs a running game.
- All scores are converted to White's point of view before display.
- The WASM is precached by the service worker, so the engine works offline.

### Move classification

- Moves are classified by the drop in the mover's expected score (win %), not by raw centipawns.
- The win-% curve is the one Lichess documents: `50 + 50·(2/(1+e^(−0.00368208·cp)) − 1)`.
- Default thresholds: inaccuracy ≥ 5, mistake ≥ 10, blunder ≥ 15 percentage points. A drop of ≥ 30 points is tagged a "major swing". All of these can be changed in Settings.
- Because of this, a move that is not the engine's first choice is not automatically a mistake. Going from +9 to +6 in a won position is "good". Going from +0.5 to −1.5 is a mistake.
- Missing a forced mate is handled separately.

### Opponent presets

- Presets combine Stockfish's real "Skill Level" with depth and time limits. Moves are always legal engine moves, never random.
- Presets are labelled Very easy, Easy, Beginner, Intermediate and Advanced. **They are not Elo ratings** and the UI never presents them as such.
- `npm run engine:ladder` plays engine-vs-engine matches between adjacent presets to check that each one is stronger than the one below. The results are in "Test results" below.

### Ratings

The app keeps three kinds of rating apart and labels them everywhere:

1. **Platform ratings.** Fetched from public APIs for a username you enter, or typed in by you.
2. **Provisional estimate.** Built from the diagnostic, engine games (≥ 20 plies, with difficulty), puzzle rating and platform ratings. It is shown as a range with a confidence level.
3. **Internal puzzle rating.** A training indicator, not an Elo.

Nothing is plotted that you did not produce. An empty period shows an empty state.

### Learning systems

- **Spaced repetition:** SM-2 (ease 1.3–2.5+, Again/Hard/Good/Easy). A revealed answer can only be rated "Again". Repeated identical blunders get a higher priority.
- **Daily plan (45 min default):** review 8 · lesson 10 · tactics 12 · game or position 10 · reflection 5. It scales with your chosen minutes. From Phase 2 on, part of the time goes to endgames and analysis.
- **XP and anti-farming:**
  - Every XP source has a daily cap.
  - Repeats earn much less than first completions.
  - Games only earn XP with at least 10 of your own moves.
  - Endgame repeats earn a small amount once per day.
  - The rules are listed on the Achievements page.

## Data sources and attribution

| Data | Source | Licence |
|---|---|---|
| Chess engine | [Stockfish](https://stockfishchess.org) 19 via the [`stockfish`](https://github.com/nmrugg/stockfish.js) npm package (WASM build by Nathan Rugg and contributors) | GPL-3.0 |
| Puzzles | [Lichess puzzle database](https://database.lichess.org/#puzzles). 2,318 puzzles selected by `scripts/build-puzzles.mjs`: popularity ≥ 85, ≥ 1000 plays, rating deviation ≤ 80, rating 400–2200, ≤ 8 moves, bucketed by theme and rating band. Each one is replayed with chess.js, and mate themes must end in mate. Each puzzle links to its source on lichess.org. | CC0 |
| Opening names | [lichess-org/chess-openings](https://github.com/lichess-org/chess-openings) (3,865 named lines) | CC0 |
| Live opening statistics | [Lichess opening explorer](https://lichess.org/api#tag/Opening-Explorer). Opt-in, fetched only when you ask, and shown with attribution. | Lichess API terms |
| Lessons, endgames, opening guides, diagnostic, thinking questions | Written for this project. Every position and move sequence is validated by tests, and engine-checked by `npm run data:verify`. | Project licence |

The app never fabricates puzzle positions, solutions, opening popularity or win rates. Puzzle explanations are short theme-based hints ("look at every check first") generated from the puzzle's Lichess theme tags, not invented analysis.

Stockfish is GPL-3.0. If you redistribute a build of this app, the engine files in `public/stockfish/` are covered by the GPL, and its source is available from the links above.

## External platforms and APIs

Every call is started by you, has a timeout, sends no cookies (`credentials: 'omit'`) and no referrer, and shows a clear message when you are offline. In production, a Content-Security-Policy allows network connections only to the hosts below.

| Service | Endpoint | Used for |
|---|---|---|
| Lichess | `GET https://lichess.org/api/user/{username}` | Public ratings |
| Lichess | `GET https://lichess.org/api/games/user/{username}?max=…` | Import your recent public games (PGN) |
| Lichess | `GET https://explorer.lichess.ovh/{lichess|masters}?fen=…` | Live opening statistics. Lichess may require a personal API token for the explorer. If you add one in Settings, it is sent only to Lichess. |
| Chess.com | `GET https://api.chess.com/pub/player/{username}/stats` | Public ratings ([Published-Data API](https://www.chess.com/news/view/published-data-api)) |
| Chess.com | `GET https://api.chess.com/pub/player/{username}/games/archives` and the monthly archive URLs | Import public games |

**Automated:** reading public ratings and public games for a username you enter.

**Manual:** everything else. Examples:
- Puzzle and lesson completion on other sites
- Results of games you play elsewhere (unless you import them)
- Sites without a public API (ChessTempo, ChessBase, Chessable, etc.)

For these, the External Hub links you to the official page and you record the result yourself. The app never asks for a platform password, never scrapes pages and never reads private account data.

## Privacy and security

- No telemetry, no third-party analytics, no hidden uploads. The only network requests are the user-initiated API calls above and loading the app itself.
- No API keys in the code. The optional Lichess token stays in this browser only and is **never** included in backups.
- Imported PGN, FEN and backup JSON are validated before use:
  - size limits (PGN up to 200 games, backup up to 50 MB)
  - legal-move replay of every game
  - FEN sanity checks (piece counts, kings, side to move, castling and en passant)
  - schema and type checks on every backup row
- Imported text is rendered as text, never as HTML.
- External links are marked with an icon and open in a new tab with `rel="noopener noreferrer"`.

## Backup and restore

All progress lives in IndexedDB in your browser. On first run, the app asks the browser to make this storage persistent.

- **Back up:** Settings → Your data → *Export backup*. This downloads `chess-quest-backup-YYYY-MM-DD.json` with every table except the Lichess token.
- **Restore:** Settings → Your data → *Restore from backup*. Choose the file. The app validates it and shows what it contains. After you confirm, it **replaces** the current data.
- **Export games:** *Export games (PGN)* downloads all your games as one PGN file.
- **Reset:** *Reset all data* deletes everything after you type `RESET`.

Clearing your browser's site data also deletes your progress. Export a backup regularly, especially before clearing data or switching browsers or devices.

## Test results

These results come from runs on 2026-12-18 in a Linux container (Node 22, Chromium from Playwright 1.63). All of them were actually executed.

| Suite | Command | Result |
|---|---|---|
| Typecheck | `npm run typecheck` | clean |
| Unit, storage and component tests | `npm test` | **115 passed** in 7 files |
| Content verification with the real engine | `npm run data:verify` | **2 passed**: every lesson exercise and endgame position checked by Stockfish |
| End-to-end (Playwright, production build) | `npm run test:e2e` | **9 passed**, covering all 11 required flows |
| Preset ladder | `npm run engine:ladder` | **passed**: each preset scored ≥ 50% against the one below |
| Offline check (manual Playwright script) | — | passed (details below) |

Unit test breakdown:

| File | Tests | Covers |
|---|---|---|
| `src/learning/learning.test.ts` | 34 | SM-2 scheduling, XP caps and levels, streaks, missions, daily plan, achievements, puzzle rating and provisional estimate |
| `src/chess/game.test.ts` | 21 | Rules (castling, en passant, promotion, check/mate/stalemate/draws), PGN and FEN round trips, validation of malformed and illegal FEN/PGN |
| `src/analysis/classify.test.ts` | 13 | Win-% classification (a move that keeps a won position is not a mistake), mate tags, configurable thresholds, UCI parsing |
| `src/db/storage.test.ts` | 13 | Schema migration v1→v2, persistence across reopen, backup round trip without the token, 9 malformed-backup cases, review dedupe, XP daily cap, PGN import (valid, duplicate, illegal) |
| `src/components/components.test.tsx` | 13 | UI components, exercise runner, board with malformed FEN, charts' empty and table views |
| `src/engine/engine.integration.test.ts` | 12 | The real Stockfish WASM: handshake, mate and cp scores, MultiPV, cancel and queueing, illegal-position rejection, weak-skill play, worker failure and timeout handling |
| `src/content/content.test.ts` | 9 | Curriculum structure, legality of every lesson, opening and trap line, diagnostic, external links, and every bundled puzzle replayed with chess.js |

End-to-end flows (`e2e/app.spec.ts`):
1. Onboarding with the full diagnostic
2. Dashboard
3. Completing a lesson
4. Solving a real puzzle
5–6. Starting and finishing a game against the computer
7–8. Analysing an imported game and saving its blunder for review
9. Completing a review
10. Analytics showing empty states and no invented data
11. Refreshing keeps progress and settings

Preset ladder: 8 games per adjacent pair, alternating colours from 4 openings, at most 120 plies. Unfinished games were adjudicated at ±300 cp by a depth-12 search.

| Pair | Stronger preset's score |
|---|---|
| Easy vs Very easy | 6 / 8 |
| Beginner vs Easy | 6.5 / 8 |
| Intermediate vs Beginner | 7.5 / 8 |
| Advanced vs Intermediate | 7 / 8 |

These are small samples. They show the presets are in the right order, not how far apart they are.

Offline check: a Playwright script loaded the production build, waited for the service worker to precache, then switched the browser offline and reloaded. Without a network, the dashboard, analysis board and puzzles all loaded, and the Stockfish opponent replied to 1.e4.

## Known limitations

- **Presets are not calibrated to Elo.** The ladder only checks their relative order. The provisional rating estimate is a range with a confidence level and becomes more reliable as you play engine games and import platform ratings.
- **Engine strength and speed.** The engine is the lite single-threaded Stockfish build, chosen for size and offline use. It is much weaker than full multi-threaded Stockfish but far stronger than the target audience. Full-game analysis takes a few seconds per move on slower devices.
- **Lichess explorer may need a token.** Lichess has restricted anonymous access to the opening explorer. Without a token, the Explorer tab shows the offline name book (names only, no statistics).
- **The puzzle set is a fixed subset of 2,318 puzzles.** 41 of the 270 theme × rating buckets could not be filled under the quality filters (rare theme and rating combinations). Run `npm run data:puzzles` (or `PER_BUCKET=20 npm run data:puzzles`) to rebuild or enlarge it. This downloads about 300 MB from database.lichess.org.
- **Single device.** There is no sync. Move data between devices with backup and restore.
- **Manual results.** Activities on other sites without a public API must be recorded by hand.
- **Explanations are rule-based.** Move explanations come from the engine evaluation and simple tactical checks (hanging pieces, missed mates, and so on). They are not natural-language coaching.

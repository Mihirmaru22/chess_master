import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Crown, Loader2, ShieldCheck, SkipForward } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge, Input, Label, Progress, Select, Switch } from '../components/ui/misc';
import { ExerciseRunner, type ExerciseResult } from '../components/exercise/ExerciseRunner';
import { DIAGNOSTIC, DIAGNOSTIC_SECTIONS, type DiagnosticProfile } from '../content/diagnostic';
import { defaultProfile, saveProfile } from '../services/profile';
import { finishDiagnostic, markFoundationsReviewed, type DiagnosticAnswer } from '../services/diagnostic';
import { fetchChessComRatings, fetchLichessRatings, ratingsForEstimate, saveRatingSnapshots, validUsername, type PlatformRating } from '../services/external';
import type { UserProfile } from '../db/types';
import { useOnline } from '../hooks/useOnline';
import { cn } from '../lib/utils';

type Step = 'welcome' | 'prefs' | 'diagnostic' | 'result';

const CONFIDENCE_TEXT = {
  'very-low': 'very low confidence — a starting guess from a short quiz',
  low: 'low confidence',
  medium: 'medium confidence',
  high: 'high confidence — based on your platform rating',
} as const;

export default function Onboarding() {
  const navigate = useNavigate();
  const online = useOnline();
  const [step, setStep] = useState<Step>('welcome');
  const [name, setName] = useState('');
  const [minutes, setMinutes] = useState(45);
  const [timeControl, setTimeControl] = useState<UserProfile['preferences']['timeControl']>('10+0');
  const [color, setColor] = useState<UserProfile['preferences']['color']>('white');
  const [hasChessCom, setHasChessCom] = useState(false);
  const [hasLichess, setHasLichess] = useState(false);
  const [ccUser, setCcUser] = useState('');
  const [liUser, setLiUser] = useState('');
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState<DiagnosticAnswer[]>([]);
  const [current, setCurrent] = useState<ExerciseResult | null>(null);
  const [ratings, setRatings] = useState<PlatformRating[]>([]);
  const [ratingMsg, setRatingMsg] = useState<string | null>(null);
  const [result, setResult] = useState<{ result: DiagnosticProfile; estimate: UserProfile['estimatedRating'] } | null>(null);
  const [skipFoundations, setSkipFoundations] = useState(false);
  const [busy, setBusy] = useState(false);

  const item = DIAGNOSTIC[qIndex];
  const section = useMemo(() => DIAGNOSTIC_SECTIONS.find((s) => s.id === item?.section), [item]);

  const savePrefs = async () => {
    const p = defaultProfile(name);
    p.preferredTrainingMinutes = minutes;
    p.preferences = {
      timeControl,
      color,
      hasChessCom,
      hasLichess,
      ...(hasChessCom && ccUser.trim() ? { chessComUsername: ccUser.trim() } : {}),
      ...(hasLichess && liUser.trim() ? { lichessUsername: liUser.trim() } : {}),
    };
    await saveProfile(p);
    setProfile(p);
    // Fetch public ratings (only if the user gave usernames and is online).
    const fetched: PlatformRating[] = [];
    const msgs: string[] = [];
    if (online) {
      if (p.preferences.lichessUsername)
        await fetchLichessRatings(p.preferences.lichessUsername)
          .then((r) => fetched.push(...r))
          .catch((e: Error) => msgs.push(`Lichess: ${e.message}`));
      if (p.preferences.chessComUsername)
        await fetchChessComRatings(p.preferences.chessComUsername)
          .then((r) => fetched.push(...r))
          .catch((e: Error) => msgs.push(`Chess.com: ${e.message}`));
    } else if (p.preferences.lichessUsername || p.preferences.chessComUsername) msgs.push('Offline — platform ratings can be fetched later from the External Hub.');
    if (fetched.length) await saveRatingSnapshots(fetched);
    setRatings(fetched);
    setRatingMsg(msgs.join(' ') || null);
    setStep('diagnostic');
  };

  const nextQuestion = async (res: ExerciseResult | null) => {
    if (!item) return;
    const all = [...answers, { questionId: item.id, correct: Boolean(res?.firstTry) }];
    setAnswers(all);
    setCurrent(null);
    if (qIndex + 1 < DIAGNOSTIC.length) setQIndex(qIndex + 1);
    else {
      setBusy(true);
      const r = await finishDiagnostic(profile!, all, { platformRatings: ratingsForEstimate(ratings), skipFoundations: false });
      setResult(r);
      setBusy(false);
      setStep('result');
    }
  };

  const skipDiagnostic = async () => {
    if (!profile) return;
    await saveProfile({ ...profile, onboardingComplete: true });
    navigate('/', { replace: true });
  };

  const finish = async () => {
    if (skipFoundations && result?.result.recommendation.canSkipFoundations) await markFoundationsReviewed();
    navigate('/', { replace: true });
  };

  return (
    <div className="min-h-full bg-bg">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
        <div className="mb-8 flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-lg bg-gold-soft text-gold">
            <Crown className="size-5" />
          </div>
          <div>
            <div className="font-display text-xl">Chess Quest</div>
            <div className="text-xs uppercase tracking-[0.18em] text-faint">Personal training academy</div>
          </div>
        </div>

        {step === 'welcome' && (
          <Card className="p-8 animate-slide">
            <h1 className="font-display text-4xl font-medium tracking-tight">Welcome to your chess academy.</h1>
            <p className="mt-4 max-w-2xl text-muted">
              A structured path from your first moves towards a long-term goal of 1500: lessons, puzzles from a real database, spaced repetition of your own mistakes, endgames, and games against
              Stockfish — all running on this device.
            </p>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-3">
              {[
                ['Local-first', 'Your data stays in this browser. No account, no tracking.'],
                ['Works offline', 'Lessons, puzzles, engine and reviews work without internet.'],
                ['Honest progress', 'Provisional ranges, never invented ratings.'],
              ].map(([t, d]) => (
                <li key={t} className="rounded-lg border border-line bg-surface-2 p-4">
                  <ShieldCheck className="mb-2 size-4 text-gold" />
                  <div className="font-medium text-fg">{t}</div>
                  <div className="mt-1 text-muted">{d}</div>
                </li>
              ))}
            </ul>
            <div className="mt-8 max-w-sm">
              <Label htmlFor="name">What should we call you?</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" maxLength={40} autoFocus />
            </div>
            <Button variant="primary" size="lg" className="mt-6" onClick={() => setStep('prefs')} data-testid="onboarding-start">
              Get started <ArrowRight />
            </Button>
          </Card>
        )}

        {step === 'prefs' && (
          <Card className="p-8 animate-slide">
            <h1 className="font-display text-3xl">Your training setup</h1>
            <p className="mt-2 text-sm text-muted">These can be changed later in Settings.</p>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <div>
                <Label htmlFor="tc">Preferred time control</Label>
                <Select id="tc" className="w-full" value={timeControl} onChange={(e) => setTimeControl(e.target.value as typeof timeControl)}>
                  <option value="unlimited">Unlimited (no clock)</option>
                  <option value="5+0">5 minutes</option>
                  <option value="10+0">10 minutes</option>
                  <option value="15+10">15 minutes + 10 seconds</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="color">Colour preference</Label>
                <Select id="color" className="w-full" value={color} onChange={(e) => setColor(e.target.value as typeof color)}>
                  <option value="white">White</option>
                  <option value="black">Black</option>
                  <option value="random">Random</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="minutes" hint="(the plan is built for 45)">
                  Daily training time
                </Label>
                <Select id="minutes" className="w-full" value={minutes} onChange={(e) => setMinutes(Number(e.target.value))}>
                  {[20, 30, 45, 60, 90].map((m) => (
                    <option key={m} value={m}>
                      {m} minutes
                    </option>
                  ))}
                </Select>
              </div>
            </div>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                { key: 'li', label: 'I have a Lichess account', on: hasLichess, set: setHasLichess, user: liUser, setUser: setLiUser },
                { key: 'cc', label: 'I have a Chess.com account', on: hasChessCom, set: setHasChessCom, user: ccUser, setUser: setCcUser },
              ].map((a) => (
                <div key={a.key} className="rounded-lg border border-line bg-surface-2 p-4">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm text-fg">{a.label}</span>
                    <Switch checked={a.on} onChange={a.set} label={a.label} />
                  </div>
                  {a.on && (
                    <div className="mt-3">
                      <Input value={a.user} onChange={(e) => a.setUser(e.target.value)} placeholder="Username (optional)" aria-label={`${a.label} — username`} />
                      {a.user && !validUsername(a.user) && <p className="mt-1 text-xs text-bad">Usernames contain letters, digits, - and _.</p>}
                      <p className="mt-2 text-xs text-faint">Only your public rating is read through the official public API. No password is ever asked for or stored.</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-8 flex gap-3">
              <Button variant="ghost" onClick={() => setStep('welcome')}>
                Back
              </Button>
              <Button variant="primary" onClick={savePrefs} disabled={(liUser !== '' && !validUsername(liUser)) || (ccUser !== '' && !validUsername(ccUser))} data-testid="prefs-continue">
                Continue to the diagnostic <ArrowRight />
              </Button>
            </div>
          </Card>
        )}

        {step === 'diagnostic' && item && (
          <div className="animate-slide">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <div className="text-xs font-medium uppercase tracking-[0.18em] text-gold">
                  Diagnostic · section {DIAGNOSTIC_SECTIONS.findIndex((s) => s.id === item.section) + 1} of 6
                </div>
                <h1 className="mt-1 font-display text-3xl">{section?.title}</h1>
                <p className="mt-1 text-sm text-muted">{section?.description} No hints here — answer what you know; skipping is fine.</p>
              </div>
              <Button variant="ghost" size="sm" onClick={skipDiagnostic}>
                <SkipForward /> Skip the diagnostic
              </Button>
            </div>
            <Progress value={qIndex} max={DIAGNOSTIC.length} className="mb-6" label="Diagnostic progress" />
            {ratingMsg && <p className="mb-4 text-xs text-muted">{ratingMsg}</p>}
            <Card className="p-5">
              <ExerciseRunner key={item.id} exercise={item.exercise} allowHints={false} onDone={setCurrent} />
            </Card>
            <div className="mt-4 flex justify-end gap-2">
              {!current && (
                <Button variant="ghost" onClick={() => nextQuestion(null)} data-testid="diag-skip">
                  I don't know
                </Button>
              )}
              {current && (
                <Button variant="primary" onClick={() => nextQuestion(current)} disabled={busy} data-testid="diag-next">
                  {busy && <Loader2 className="animate-spin" />}
                  {qIndex + 1 < DIAGNOSTIC.length ? 'Next question' : 'See my profile'} <ArrowRight />
                </Button>
              )}
            </div>
          </div>
        )}

        {step === 'result' && result && (
          <Card className="p-8 animate-slide" data-testid="diagnostic-result">
            <div className="text-xs font-medium uppercase tracking-[0.18em] text-gold">Provisional skill profile</div>
            <h1 className="mt-1 font-display text-3xl">Here is where you start{profile?.name ? `, ${profile.name}` : ''}.</h1>
            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_320px]">
              <div className="space-y-3">
                {DIAGNOSTIC_SECTIONS.map((s) => {
                  const v = result.result.sectionScores[s.id];
                  return (
                    <div key={s.id}>
                      <div className="flex justify-between text-sm">
                        <span className="text-fg">{s.title}</span>
                        <span className="text-muted">{Math.round(v * 100)}%</span>
                      </div>
                      <Progress value={v * 100} tone={v >= 0.75 ? 'ok' : v < 0.5 ? 'bad' : 'gold'} className="mt-1.5" label={s.title} />
                    </div>
                  );
                })}
              </div>
              <div className="rounded-lg border border-line bg-surface-2 p-5">
                <div className="text-xs uppercase tracking-wider text-faint">Estimated playing strength</div>
                {result.estimate ? (
                  <>
                    <div className="mt-2 font-display text-3xl">
                      {result.estimate.low}–{result.estimate.high}
                    </div>
                    <Badge tone="info" className="mt-2">
                      Provisional · {CONFIDENCE_TEXT[result.estimate.confidence]}
                    </Badge>
                  </>
                ) : (
                  <div className="mt-2 text-muted">Not enough evidence yet.</div>
                )}
                <p className="mt-3 text-xs text-muted">This is a wide range, not a rating. It narrows automatically as you play games against the computer and solve puzzles.</p>
                {ratings.length > 0 && (
                  <div className="mt-3 border-t border-line pt-3 text-xs text-muted">
                    {ratings.map((r) => (
                      <div key={r.source}>
                        {r.label}: <span className="text-fg">{r.rating}</span>
                        {r.provisional ? ' (provisional)' : ''}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
            <p className="mt-6 text-sm text-fg">{result.result.recommendation.text}</p>
            {result.result.recommendation.canSkipFoundations && (
              <div className="mt-4 flex items-center gap-3 rounded-lg border border-line bg-surface-2 p-4">
                <Switch checked={skipFoundations} onChange={setSkipFoundations} label="Mark Phase 0 as reviewed" />
                <span className="text-sm text-muted">Mark Phase 0 (foundations) as reviewed and start with Phase 1 tactics.</span>
              </div>
            )}
            <Button variant="primary" size="lg" className={cn('mt-8')} onClick={finish} data-testid="onboarding-finish">
              Go to my dashboard <ArrowRight />
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}

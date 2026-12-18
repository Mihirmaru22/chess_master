import { useLiveQuery } from 'dexie-react-hooks';
import { BookOpen, Brain, Compass, Crown, Flame, Globe, Lock, Puzzle, Repeat, Search, Swords, Target, Trophy } from 'lucide-react';
import { db } from '../db/schema';
import { ACHIEVEMENTS, type AchievementDef } from '../learning/achievements';
import { LEVELS, XP_RULES, levelForXp, type XpSource } from '../learning/xp';
import { achievementStats } from '../services/stats';
import { useXp } from '../hooks/useAppData';
import { Card, CardHeader } from '../components/ui/card';
import { PageHeader, Progress } from '../components/ui/misc';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { formatDate } from '../lib/dates';
import { cn } from '../lib/utils';

const ICONS: Record<AchievementDef['icon'], typeof Trophy> = { book: BookOpen, puzzle: Puzzle, flame: Flame, crown: Crown, swords: Swords, search: Search, repeat: Repeat, target: Target, trophy: Trophy, compass: Compass, brain: Brain, globe: Globe };

export default function Achievements() {
  const stats = useLiveQuery(() => achievementStats(), []);
  const unlocked = useLiveQuery(() => db.achievements.toArray(), []);
  const recent = useLiveQuery(() => db.xpEvents.orderBy('id').reverse().limit(40).toArray(), []);
  const xp = useXp()?.xp ?? 0;
  const lv = levelForXp(xp);
  const unlockedMap = new Map((unlocked ?? []).map((a) => [a.id, a.unlockedAt]));

  return (
    <div>
      <PageHeader eyebrow="Progress" title="Achievements & levels" subtitle="Levels come from XP earned by real training. XP has daily caps per activity so repeating easy tasks cannot farm it." />
      <Card className="mb-6 p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-wide text-faint">Current level</p>
            <p className="font-display text-3xl text-fg">{lv.level.name}</p>
            <p className="mt-1 text-sm text-muted">{lv.level.milestone}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-semibold tabular-nums text-fg">{xp.toLocaleString()} XP</p>
            {lv.next && (
              <p className="text-xs text-muted">
                {(lv.next.minXp - xp).toLocaleString()} XP to {lv.next.name}
              </p>
            )}
          </div>
        </div>
        <Progress className="mt-4" value={lv.xpIntoLevel} max={Math.max(1, lv.xpForNext)} label="Progress to next level" />
      </Card>
      <Tabs defaultValue="achievements">
        <TabsList>
          <TabsTrigger value="achievements">
            Achievements ({unlockedMap.size}/{ACHIEVEMENTS.length})
          </TabsTrigger>
          <TabsTrigger value="levels">Levels</TabsTrigger>
          <TabsTrigger value="xp">How XP works</TabsTrigger>
        </TabsList>
        <TabsContent value="achievements">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((a) => {
              const Icon = ICONS[a.icon];
              const at = unlockedMap.get(a.id);
              const [cur, max] = stats ? a.progress(stats) : [0, 1];
              return (
                <div key={a.id} className={cn('rounded-xl border p-4', at ? 'border-gold/50 bg-gold-soft' : 'border-line bg-surface')} data-testid={`achievement-${a.id}`}>
                  <div className="flex items-start gap-3">
                    <div className={cn('flex size-10 shrink-0 items-center justify-center rounded-lg', at ? 'bg-gold text-on-gold' : 'bg-surface-3 text-faint')}>{at ? <Icon className="size-5" /> : <Lock className="size-4" />}</div>
                    <div className="min-w-0">
                      <p className="font-medium text-fg">{a.name}</p>
                      <p className="text-sm text-muted">{a.description}</p>
                    </div>
                  </div>
                  {at ? (
                    <p className="mt-3 text-xs text-gold">Unlocked {formatDate(at)}</p>
                  ) : (
                    <div className="mt-3">
                      <Progress value={cur} max={max} label={`${a.name} progress`} />
                      <p className="mt-1 text-xs tabular-nums text-faint">
                        {cur} / {max}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>
        <TabsContent value="levels">
          <Card>
            <ul className="divide-y divide-line">
              {LEVELS.map((l) => (
                <li key={l.index} className={cn('flex items-center gap-4 px-5 py-2.5', l.index === lv.level.index && 'bg-gold-soft')}>
                  <span className="w-24 font-medium text-fg">{l.name}</span>
                  <span className="w-28 tabular-nums text-sm text-muted">{l.minXp.toLocaleString()} XP</span>
                  <span className="text-sm text-faint">{l.milestone}</span>
                  {l.index === lv.level.index && <span className="ml-auto text-xs text-gold">You are here</span>}
                </li>
              ))}
            </ul>
          </Card>
        </TabsContent>
        <TabsContent value="xp">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader title="XP rules" subtitle="Base XP per action and the daily cap per source." />
              <table className="w-full text-sm">
                <thead className="text-xs text-faint">
                  <tr>
                    <th className="px-5 py-2 text-left font-medium">Activity</th>
                    <th className="px-5 py-2 text-right font-medium">Base</th>
                    <th className="px-5 py-2 text-right font-medium">Daily cap</th>
                  </tr>
                </thead>
                <tbody>
                  {(Object.keys(XP_RULES) as XpSource[]).map((k) => (
                    <tr key={k} className="border-t border-line">
                      <td className="px-5 py-2 text-fg/90">{XP_RULES[k].description}</td>
                      <td className="px-5 py-2 text-right tabular-nums text-muted">{XP_RULES[k].base || 'varies'}</td>
                      <td className="px-5 py-2 text-right tabular-nums text-muted">{XP_RULES[k].dailyCap}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </Card>
            <Card>
              <CardHeader title="Recent XP" />
              {recent && recent.length === 0 ? (
                <p className="px-5 pb-5 text-sm text-muted">No XP yet.</p>
              ) : (
                <ul className="scrollbar-thin max-h-[28rem] divide-y divide-line overflow-auto">
                  {recent?.map((e) => (
                    <li key={e.id} className="flex items-center gap-3 px-5 py-2 text-sm">
                      <span className="w-24 shrink-0 text-xs text-faint">{formatDate(e.createdAt)}</span>
                      <span className="min-w-0 flex-1 truncate text-fg/90">{e.reason}</span>
                      <span className="tabular-nums text-gold">+{e.amount}</span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { useState, type ReactNode } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Award,
  BarChart3,
  BookOpen,
  CalendarDays,
  Castle,
  Crown,
  ExternalLink as ExtIcon,
  Flame,
  GraduationCap,
  History,
  LayoutDashboard,
  Library,
  Menu,
  Microscope,
  Puzzle,
  Repeat,
  Settings as SettingsIcon,
  Swords,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { useOnline } from '../../hooks/useOnline';
import { useDueCount, useStreak, useXp } from '../../hooks/useAppData';
import { Progress } from '../ui/misc';
import { EngineStatusBadge } from '../board/EnginePanel';
import { cn } from '../../lib/utils';

type NavItem = { to: string; label: string; icon: typeof Crown; badge?: ReactNode; end?: boolean };

export function AppShell() {
  const online = useOnline();
  const { level, next, progress, xp } = useXp();
  const streak = useStreak();
  const due = useDueCount();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: 'Train',
      items: [
        { to: '/', label: 'Dashboard', icon: LayoutDashboard, end: true },
        { to: '/learn', label: 'Learning Path', icon: GraduationCap },
        { to: '/puzzles', label: 'Puzzles', icon: Puzzle },
        { to: '/review', label: 'Review', icon: Repeat, badge: due > 0 ? due : undefined },
        { to: '/endgames', label: 'Endgame Academy', icon: Castle },
      ],
    },
    {
      title: 'Play & analyse',
      items: [
        { to: '/play', label: 'Play Computer', icon: Swords },
        { to: '/games', label: 'Game History', icon: History },
        { to: '/analysis', label: 'Analysis Board', icon: Microscope },
      ],
    },
    {
      title: 'Openings',
      items: [
        { to: '/openings', label: 'Opening Explorer', icon: BookOpen },
        { to: '/repertoire', label: 'Repertoire', icon: Library },
      ],
    },
    {
      title: 'Progress',
      items: [
        { to: '/analytics', label: 'Analytics', icon: BarChart3 },
        { to: '/calendar', label: 'Training Calendar', icon: CalendarDays },
        { to: '/achievements', label: 'Achievements', icon: Award },
        { to: '/external', label: 'External Hub', icon: ExtIcon },
        { to: '/settings', label: 'Settings', icon: SettingsIcon },
      ],
    },
  ];

  const nav = (
    <nav aria-label="Main" className="flex flex-col gap-5">
      {groups.map((g) => (
        <div key={g.title}>
          <div className="mb-1.5 px-3 text-[11px] font-medium uppercase tracking-[0.16em] text-faint">{g.title}</div>
          <ul className="flex flex-col gap-0.5">
            {g.items.map((it) => (
              <li key={it.to}>
                <NavLink
                  to={it.to}
                  end={it.end}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-2.5 rounded-lg px-3 py-1.5 text-sm transition-colors',
                      isActive ? 'bg-surface-3 text-fg shadow-[inset_2px_0_0_var(--cq-gold)]' : 'text-muted hover:bg-surface-2 hover:text-fg',
                    )
                  }
                >
                  <it.icon className="size-4 shrink-0" />
                  <span className="truncate">{it.label}</span>
                  {it.badge !== undefined && <span className="ml-auto rounded-full bg-gold px-1.5 text-[11px] font-semibold text-on-gold">{it.badge}</span>}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  const side = (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2.5 px-3 pb-5 pt-1">
        <div className="flex size-9 items-center justify-center rounded-lg bg-gold-soft text-gold">
          <Crown className="size-5" />
        </div>
        <div>
          <div className="font-display text-lg leading-none text-fg">Chess Quest</div>
          <div className="mt-1 text-[11px] uppercase tracking-[0.18em] text-faint">Training academy</div>
        </div>
      </div>
      <div className="mx-1 mb-5 rounded-lg border border-line bg-surface-2 p-3" data-testid="shell-level">
        <div className="flex items-baseline justify-between">
          <span className="font-display text-base text-fg">{level.name}</span>
          <span className="text-xs text-muted">{xp.toLocaleString()} XP</span>
        </div>
        <Progress value={progress * 100} className="mt-2" label="Level progress" />
        <div className="mt-2 flex items-center justify-between text-xs text-muted">
          <span>{next ? `${(next.minXp - xp).toLocaleString()} XP to ${next.name}` : 'Top level reached'}</span>
          <span className="inline-flex items-center gap-1" title="Training streak">
            <Flame className={cn('size-3.5', streak?.current ? 'text-gold' : 'text-faint')} />
            {streak?.current ?? 0}d
          </span>
        </div>
      </div>
      <div className="scrollbar-thin -mr-2 flex-1 overflow-y-auto pr-2">{nav}</div>
      <div className="mt-4 flex flex-wrap gap-1.5 px-1">
        <span className={cn('inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs', online ? 'bg-ok-soft text-ok' : 'bg-surface-3 text-muted')} data-testid="online-status">
          {online ? <Wifi className="size-3" /> : <WifiOff className="size-3" />}
          {online ? 'Online' : 'Offline — core training works'}
        </span>
        <EngineStatusBadge />
      </div>
    </div>
  );

  return (
    <div className="flex min-h-full">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r border-line bg-surface px-3 py-5 lg:block">{side}</aside>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 border-r border-line bg-surface px-3 py-5 animate-slide">
            <button type="button" className="absolute right-3 top-3 rounded p-1 text-muted" onClick={() => setOpen(false)} aria-label="Close menu">
              <X className="size-5" />
            </button>
            {side}
          </aside>
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center gap-3 border-b border-line bg-surface/95 px-4 py-2.5 backdrop-blur lg:hidden">
          <button type="button" onClick={() => setOpen(true)} className="rounded p-1 text-muted hover:text-fg" aria-label="Open menu">
            <Menu className="size-5" />
          </button>
          <span className="font-display text-lg">Chess Quest</span>
          <span className="ml-auto text-xs text-muted">{level.name}</span>
        </header>
        <main key={location.pathname} className="mx-auto w-full max-w-[1320px] flex-1 px-4 py-6 animate-fade sm:px-6 lg:px-8 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

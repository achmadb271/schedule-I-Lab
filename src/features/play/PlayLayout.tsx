import { Link, NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  CalendarCheck2,
  ChevronRight,
  Factory,
  FlaskConical,
  Handshake,
  Map as MapIcon,
  UserCheck,
} from 'lucide-react';
import { RANK_TIERS } from '../../data/systems';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

const PLAY_NAV = [
  { to: '/play/lab', label: 'Mix Lab', shortLabel: 'Mix Lab', icon: FlaskConical },
  { to: '/play/deals', label: 'Deals & Resep', shortLabel: 'Deals', icon: Handshake },
  { to: '/play/map', label: 'Peta Hyland', shortLabel: 'Map', icon: MapIcon },
  { to: '/play/daily', label: 'Rutinitas Harian', shortLabel: 'Daily', icon: CalendarCheck2 },
  { to: '/play/ops', label: 'Operasi & Staf', shortLabel: 'Ops', icon: Factory },
] as const;

export function PlayLayout() {
  const profile = useActiveProfile();
  const openSettings = useAppStore((s) => s.openSettings);
  const currentRank = RANK_TIERS.find((r) => r.id === profile.currentRankId) || RANK_TIERS[RANK_TIERS.length - 1];

  return (
    <div className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] atlas-canvas">
      <div className="max-w-7xl mx-auto lg:flex lg:items-start">
        {/* Desktop Compact Left Rail */}
        <aside className="hidden lg:flex lg:flex-col w-56 shrink-0 sticky top-16 h-[calc(100vh-4rem)] border-r border-[var(--border-hairline)] bg-[var(--bg-surface)]/50 px-3 py-4 justify-between">
          <div className="space-y-4">
            {/* Active Save Profile + Rank + Day block */}
            <button
              type="button"
              onClick={() => openSettings('profiles')}
              className="w-full text-left p-3 rounded-xl atlas-surface hover:border-[var(--accent-border)] transition group"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider atlas-muted">
                  <UserCheck className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.75} />
                  Save Aktif
                </span>
                <ChevronRight
                  className="w-3.5 h-3.5 atlas-muted group-hover:text-[var(--accent)] transition"
                  strokeWidth={1.75}
                />
              </div>
              <p className="font-display font-bold text-sm atlas-text truncate mt-1">
                {profile.name}
              </p>
              <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-[var(--border-hairline)] text-xs">
                <span className="font-semibold text-[var(--accent)] truncate">
                  {currentRank.name}
                </span>
                <span className="font-mono tabular-nums atlas-text-2 shrink-0">
                  Hari {profile.dailyRoutine.dayNumber}
                </span>
              </div>
            </button>

            {/* 5 PLAY Navigation Tabs */}
            <nav aria-label="Navigasi Play Mode" className="space-y-1">
              {PLAY_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition min-h-[42px] ${
                        isActive
                          ? 'atlas-pill-accent font-semibold'
                          : 'atlas-text-2 hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>

          <div className="pt-3 border-t border-[var(--border-hairline)]">
            <Link
              to="/atlas"
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-medium atlas-text-2 hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition min-h-[42px]"
            >
              <span className="inline-flex items-center gap-2">
                <BookOpen className="w-4 h-4" strokeWidth={1.75} />
                Buka Ensiklopedia Atlas
              </span>
              <ChevronRight className="w-3.5 h-3.5 atlas-muted" strokeWidth={1.75} />
            </Link>
          </div>
        </aside>

        {/* Main Content Area (No overflow-hidden so Mobile Sticky Top Dock works smoothly) */}
        <main className="flex-1 min-w-0 px-3.5 sm:px-6 pt-3 sm:pt-6 pb-24 lg:pb-12">
          <Outlet />
        </main>
      </div>

      {/* Mobile Fixed 5-Tab Bottom Navigation Bar */}
      <nav
        aria-label="Navigasi Bawah Play Mode"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[var(--bg-surface)]/95 backdrop-blur-md border-t border-[var(--border-hairline)] pb-safe"
      >
        <div className="grid grid-cols-5 max-w-lg mx-auto px-1 pt-1">
          {PLAY_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex flex-col items-center justify-center gap-1 py-1.5 rounded-lg min-h-[52px] transition ${
                    isActive
                      ? 'text-[var(--accent)] font-semibold'
                      : 'atlas-muted hover:text-[var(--text-primary)]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span
                      className={`w-9 h-6 rounded-full flex items-center justify-center transition ${
                        isActive ? 'bg-[var(--accent-soft)]' : ''
                      }`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={isActive ? 2.1 : 1.75} />
                    </span>
                    <span className="text-[11px] leading-none tracking-tight">
                      {item.shortLabel}
                    </span>
                  </>
                )}
              </NavLink>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

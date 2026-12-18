import { useEffect } from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import {
  BookOpen,
  Compass,
  FlaskConical,
  Gamepad2,
  Layers,
  MapPin,
  Search,
  Users,
  Wrench,
} from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface AtlasNavItem {
  id: string;
  label: string;
  shortLabel: string;
  to: string;
  icon: typeof Compass;
}

const ATLAS_NAV: AtlasNavItem[] = [
  {
    id: 'home',
    label: 'Beranda Atlas',
    shortLabel: 'Beranda',
    to: '/atlas',
    icon: Compass,
  },
  {
    id: 'overview',
    label: 'Overview & Patch',
    shortLabel: 'Overview',
    to: '/atlas/section/overview',
    icon: Layers,
  },
  {
    id: 'substances',
    label: 'Produk & Mixing',
    shortLabel: 'Produk & Mix',
    to: '/atlas/section/substances',
    icon: FlaskConical,
  },
  {
    id: 'equipment',
    label: 'Alat, Kendaraan & Senjata',
    shortLabel: 'Alat & Gear',
    to: '/atlas/section/equipment',
    icon: Wrench,
  },
  {
    id: 'world',
    label: 'Hyland Point & Toko',
    shortLabel: 'Dunia & Toko',
    to: '/atlas/section/world',
    icon: MapPin,
  },
  {
    id: 'people',
    label: 'Faksi & Karakter',
    shortLabel: 'Karakter',
    to: '/atlas/section/people',
    icon: Users,
  },
  {
    id: 'guides',
    label: 'Panduan Mekanik',
    shortLabel: 'Panduan',
    to: '/atlas/section/guides',
    icon: BookOpen,
  },
];

function getActiveNavId(pathname: string): string {
  const clean = pathname.replace(/\/+$/, '');
  if (clean === '/atlas' || clean === '') return 'home';
  if (clean.startsWith('/atlas/section/')) {
    return clean.replace('/atlas/section/', '');
  }
  if (
    clean.startsWith('/atlas/products/') ||
    clean.startsWith('/atlas/ingredients/') ||
    clean.startsWith('/atlas/effects/')
  ) {
    return 'substances';
  }
  if (
    clean.startsWith('/atlas/equipment/') ||
    clean.startsWith('/atlas/vehicles/') ||
    clean.startsWith('/atlas/weapons/')
  ) {
    return 'equipment';
  }
  if (
    clean.startsWith('/atlas/districts/') ||
    clean.startsWith('/atlas/properties/') ||
    clean.startsWith('/atlas/businesses/') ||
    clean.startsWith('/atlas/shops/')
  ) {
    return 'world';
  }
  if (
    clean.startsWith('/atlas/suppliers/') ||
    clean.startsWith('/atlas/dealers/') ||
    clean.startsWith('/atlas/employees/') ||
    clean.startsWith('/atlas/special-customers/')
  ) {
    return 'people';
  }
  if (clean.startsWith('/atlas/guides/')) {
    return 'guides';
  }
  return 'home';
}

export function AtlasLayout() {
  const location = useLocation();
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const activeId = getActiveNavId(location.pathname);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <div className="min-h-[calc(100vh-3.5rem)] sm:min-h-[calc(100vh-4rem)] atlas-canvas">
      {/* Mobile Horizontal Section Strip */}
      <nav
        aria-label="Navigasi Seksi Atlas"
        className="lg:hidden sticky top-14 sm:top-16 z-30 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]"
      >
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-4 sm:px-6 py-2.5">
          {ATLAS_NAV.map((item) => {
            const Icon = item.icon;
            const isActive = activeId === item.id;
            return (
              <Link
                key={item.id}
                to={item.to}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition border ${
                  isActive
                    ? 'atlas-pill-accent'
                    : 'bg-transparent border-transparent atlas-text-2 hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
                <span>{item.shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Main Editorial Container */}
      <div className="max-w-7xl mx-auto lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
        {/* Desktop Sticky Left Sidebar */}
        <aside className="hidden lg:block border-r border-[var(--border-hairline)]">
          <div className="sticky top-16 max-h-[calc(100vh-4rem)] overflow-y-auto px-4 py-6 flex flex-col justify-between gap-6">
            <div>
              <div className="px-2.5 mb-2 text-[11px] font-mono font-semibold uppercase tracking-wider atlas-muted">
                Ensiklopedia Atlas
              </div>
              <nav aria-label="Seksi Atlas" className="space-y-1">
                {ATLAS_NAV.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeId === item.id;
                  return (
                    <Link
                      key={item.id}
                      to={item.to}
                      className={`flex items-center gap-2.5 px-2.5 py-2 min-h-[42px] rounded-lg text-sm font-medium transition border ${
                        isActive
                          ? 'atlas-pill-accent font-semibold'
                          : 'border-transparent atlas-text-2 hover:bg-[var(--bg-subtle)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                      <span className="leading-snug">{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Sidebar Utility Footer */}
            <div className="pt-4 border-t border-[var(--border-hairline)] space-y-2">
              <button
                type="button"
                onClick={() => setCommandPaletteOpen(true)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 min-h-[42px] rounded-lg atlas-subtle hover:border-[var(--border-strong)] transition text-xs font-medium atlas-text-2 hover:text-[var(--text-primary)]"
              >
                <span className="inline-flex items-center gap-2">
                  <Search className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Cari Cepat</span>
                </span>
                <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-hairline)] atlas-muted">
                  Ctrl K
                </kbd>
              </button>

              <Link
                to="/play/lab"
                className="w-full flex items-center justify-between gap-2 px-3 py-2 min-h-[42px] rounded-lg atlas-elevated hover:border-[var(--accent-border)] transition text-xs font-semibold atlas-text"
              >
                <span className="inline-flex items-center gap-2">
                  <Gamepad2 className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>Buka Mode PLAY</span>
                </span>
                <span className="font-mono text-[10px] atlas-muted">Tools</span>
              </Link>
            </div>
          </div>
        </aside>

        {/* Active Atlas Page */}
        <main className="min-w-0 px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

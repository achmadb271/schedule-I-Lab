import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BookOpen, Compass, Gamepad2, Moon, Search, Settings, Sun } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function TopHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const colorMode = useAppStore((s) => s.colorMode);
  const toggleColorMode = useAppStore((s) => s.toggleColorMode);
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const openSettings = useAppStore((s) => s.openSettings);

  const isPlay = location.pathname.startsWith('/play');

  useEffect(() => {
    document.documentElement.setAttribute('data-color-mode', colorMode);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', colorMode === 'light' ? '#f7f5f0' : '#0c0d0f');
  }, [colorMode]);

  return (
    <header className="sticky top-0 z-40 h-14 sm:h-16 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-hairline)]">
      <div className="max-w-7xl mx-auto h-full px-2.5 sm:px-6 flex items-center justify-between gap-1.5 sm:gap-4 min-w-0">
        {/* Brand + Mode Switcher */}
        <div className="flex items-center gap-1.5 sm:gap-5 min-w-0">
          <Link
            to="/atlas"
            className="flex items-center gap-2.5 shrink-0 group focus:outline-none"
          >
            <span className="w-8 h-8 rounded-lg atlas-pill-accent flex items-center justify-center shrink-0">
              <Compass className="w-4 h-4" strokeWidth={2} />
            </span>
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-display font-bold text-sm sm:text-base atlas-text tracking-tight">
                Schedule I Atlas
              </span>
              <span className="text-[11px] font-mono atlas-muted mt-0.5">v0.4.7 Database</span>
            </span>
          </Link>

          {/* Distinct 2-World Segmented Switch: ATLAS vs PLAY */}
          <div
            role="tablist"
            aria-label="Mode Aplikasi"
            className="inline-flex items-center p-1 rounded-xl atlas-elevated shrink-0"
          >
            <button
              role="tab"
              aria-selected={!isPlay}
              onClick={() => navigate('/atlas')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${
                !isPlay
                  ? 'atlas-btn-accent shadow-xs'
                  : 'atlas-text-2 hover:text-[var(--text-primary)]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Atlas</span>
            </button>
            <button
              role="tab"
              aria-selected={isPlay}
              onClick={() => navigate('/play/lab')}
              className={`px-2.5 sm:px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 ${
                isPlay
                  ? 'atlas-btn-accent shadow-xs'
                  : 'atlas-text-2 hover:text-[var(--text-primary)]'
              }`}
            >
              <Gamepad2 className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Play</span>
            </button>
          </div>
        </div>

        {/* Right Controls: Search, Theme Toggle, Unified Settings */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="h-8 sm:h-9 px-2 sm:px-3.5 rounded-xl atlas-subtle hover:border-[var(--border-strong)] transition flex items-center gap-2 text-sm atlas-text-2"
            aria-label="Cari di Atlas & Play"
          >
            <Search className="w-4 h-4 shrink-0" strokeWidth={1.75} />
            <span className="hidden md:inline text-xs">Cari item, toko, NPC...</span>
            <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 rounded bg-[var(--bg-surface)] border border-[var(--border-hairline)] font-mono text-[10px] atlas-muted">
              Ctrl K
            </kbd>
          </button>

          <button
            onClick={toggleColorMode}
            className="h-8 w-8 sm:h-9 sm:w-9 rounded-xl atlas-subtle hover:border-[var(--border-strong)] transition flex items-center justify-center atlas-text-2 hover:text-[var(--text-primary)]"
            title={colorMode === 'dark' ? 'Ganti ke Light Mode (Paper)' : 'Ganti ke Dark Mode (Obsidian)'}
            aria-label="Ganti Tema Terang/Gelap"
          >
            {colorMode === 'dark' ? (
              <Sun className="w-4 h-4" strokeWidth={1.75} />
            ) : (
              <Moon className="w-4 h-4" strokeWidth={1.75} />
            )}
          </button>

          <button
            onClick={() => openSettings('general')}
            className="h-8 sm:h-9 px-2 sm:px-3 rounded-xl atlas-subtle hover:border-[var(--border-strong)] transition flex items-center gap-1.5 text-xs font-semibold atlas-text-2 hover:text-[var(--text-primary)]"
            aria-label="Pengaturan"
          >
            <Settings className="w-4 h-4" strokeWidth={1.75} />
            <span className="hidden sm:inline">Pengaturan</span>
          </button>
        </div>
      </div>
    </header>
  );
}

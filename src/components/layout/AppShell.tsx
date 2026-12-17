import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  ArrowUp,
  BookMarked,
  Briefcase,
  Crown,
  Dices,
  Download,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  Map as MapIcon,
  Search,
  Settings,
  Sun,
} from 'lucide-react';
import { BASE_PRODUCTS } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../../data/wiki';
import { RANK_TIERS } from '../../data/ranks';
import { useWakeLock } from '../../hooks/useWakeLock';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { AccentThemeId, NavTabId } from '../../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const PILLARS: {
  id: NavTabId;
  label: string;
  sub: string;
  icon: typeof Crown;
}[] = [
  { id: 'home', label: 'Markas', sub: 'Ringkasan & Pin Resep', icon: Crown },
  { id: 'lab', label: 'Lab', sub: 'Racik, Solver, Nego, Resep', icon: FlaskConical },
  { id: 'territory', label: 'Wilayah', sub: 'Peta, Dealer, Cartel', icon: MapIcon },
  { id: 'business', label: 'Bisnis', sub: '4 AM, Pabrik, Rank, Roadmap', icon: Briefcase },
  { id: 'wiki', label: 'Wiki', sub: 'Item, Toko, Senjata, Guide', icon: BookMarked },
];

const THEME_SWATCHES: { id: AccentThemeId; label: string; dot: string }[] = [
  { id: 'emerald', label: 'Cartel Emerald', dot: 'bg-emerald-400' },
  { id: 'cyan', label: 'Heisenberg Ice', dot: 'bg-cyan-400' },
  { id: 'purple', label: 'Shroom Neon', dot: 'bg-purple-400' },
  { id: 'gold', label: 'Kingpin Gold', dot: 'bg-amber-400' },
];

export function AppShell({ children }: { children: ReactNode }) {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const accentTheme = useAppStore((s) => s.accentTheme);
  const setAccentTheme = useAppStore((s) => s.setAccentTheme);
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setAssetModalOpen = useAppStore((s) => s.setAssetModalOpen);
  const setProfileModalOpen = useAppStore((s) => s.setProfileModalOpen);
  const openWikiModal = useAppStore((s) => s.openWikiModal);
  const showToast = useAppStore((s) => s.showToast);
  const profile = useActiveProfile();

  const wakeLock = useWakeLock();
  const [showBackTop, setShowBackTop] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // Sync theme attribute on mount
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', accentTheme);
  }, [accentTheme]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [activeTab]);

  const currentRank = RANK_TIERS.find((r) => r.id === profile.currentRankId) || RANK_TIERS[RANK_TIERS.length - 1];

  const handleRandomArticle = () => {
    const pool = [
      ...BASE_PRODUCTS.map((p) => ({ kind: 'product' as const, idOrSlug: p.id })),
      ...INGREDIENTS.map((i) => ({ kind: 'ingredient' as const, idOrSlug: i.name })),
      ...WIKI_EQUIPMENT.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Peralatan & Mesin' })),
      ...WIKI_PACK_VEHICLES.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Kendaraan & Senjata' })),
      ...WIKI_BIZ_STAFF.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Properti & Bisnis' })),
    ];
    openWikiModal(pool[Math.floor(Math.random() * pool.length)]);
  };

  const handleToggleWakeLock = async () => {
    if (!wakeLock.supported) {
      showToast('Browser ini belum mendukung Wake Lock.', 'warning');
      return;
    }
    const nowOn = await wakeLock.toggle();
    showToast(
      nowOn ? 'Layar HP dijaga tetap menyala (Wake Lock ON)' : 'Wake Lock dimatikan',
      nowOn ? 'success' : 'info'
    );
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('Schedule I Kingpin OS terinstal!', 'success');
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-bandar-canvas text-slate-200">
      {/* ==================== DESKTOP SIDEBAR (5 CLEAN PILLARS) ==================== */}
      <aside className="hidden lg:flex w-72 shrink-0 bg-[#0b1019]/95 backdrop-blur-md border-r border-[#1d293d] flex-col">
        {/* Brand */}
        <div className="h-18 px-5 flex items-center justify-between border-b border-[#1d293d] shrink-0">
          <button
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-3 text-left group min-w-0"
          >
            <div className="w-10 h-10 rounded-xl accent-soft-box border flex items-center justify-center shrink-0">
              <Crown className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="text-base font-extrabold text-slate-100 tracking-tight leading-tight flex items-center gap-1.5">
                SCHEDULE I
                <span className="text-[10px] font-mono font-extrabold px-1.5 py-0.5 rounded accent-soft-box border">
                  KINGPIN
                </span>
              </div>
              <div className="text-xs text-slate-400 leading-tight mt-0.5">
                Hyland Underground OS
              </div>
            </div>
          </button>
        </div>

        {/* Active Save & Rank Card */}
        <div className="px-4 pt-4 shrink-0">
          <button
            onClick={() => setProfileModalOpen(true)}
            className="w-full p-3 rounded-2xl bg-[#131c2c] hover:bg-[#19253a] border border-[#26354d] flex items-center justify-between gap-2 transition text-left"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-emerald-400" /> {profile.name}
              </div>
              <div className="text-sm font-extrabold text-slate-100 truncate mt-0.5">
                {currentRank.name} • Hari #{profile.dailyRoutine.dayNumber}
              </div>
            </div>
            <Settings className="w-4 h-4 text-slate-400 shrink-0" />
          </button>
        </div>

        {/* 5 Pillars Navigation */}
        <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-1.5">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3.5 py-3 rounded-2xl transition text-left border ${
                  active
                    ? 'accent-soft-box font-extrabold'
                    : 'text-slate-300 hover:text-white hover:bg-[#131c2c] border-transparent'
                }`}
              >
                <Icon className="w-5 h-5 shrink-0" />
                <div className="min-w-0">
                  <div className="text-sm font-bold leading-tight">{item.label}</div>
                  <div className={`text-xs truncate mt-0.5 ${active ? 'opacity-85' : 'text-slate-500'}`}>
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        {/* Bottom Theme Swatches & Utility */}
        <div className="p-4 border-t border-[#1d293d] shrink-0 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-400">Tema Bandar</span>
            <div className="flex items-center gap-1.5">
              {THEME_SWATCHES.map((sw) => (
                <button
                  key={sw.id}
                  onClick={() => setAccentTheme(sw.id)}
                  title={sw.label}
                  className={`w-5 h-5 rounded-full ${sw.dot} transition ${
                    accentTheme === sw.id ? 'ring-2 ring-white ring-offset-2 ring-offset-[#0b1019] scale-110' : 'opacity-55 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          </div>

          {deferredPrompt && (
            <button
              onClick={handleInstallPwa}
              className="w-full py-2.5 px-3 rounded-xl accent-pill-active font-extrabold text-xs transition flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" /> Install Aplikasi (PWA)
            </button>
          )}

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setAssetModalOpen(true)}
              className="py-2.5 px-3 rounded-xl bg-[#131c2c] hover:bg-[#1b273d] border border-[#26354d] text-cyan-300 font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <ImageIcon className="w-4 h-4" /> Gambar
            </button>
            <button
              onClick={handleRandomArticle}
              className="py-2.5 px-3 rounded-xl bg-[#131c2c] hover:bg-[#1b273d] border border-[#26354d] text-purple-300 font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <Dices className="w-4 h-4" /> Acak
            </button>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN SHELL ==================== */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        {/* Clean High-Contrast Topbar */}
        <header className="h-14 sm:h-16 shrink-0 bg-[#0b1019]/92 backdrop-blur-md border-b border-[#1d293d] px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3 z-30">
          {/* Mobile Brand Dot */}
          <button
            onClick={() => setActiveTab('home')}
            className="lg:hidden w-9 h-9 rounded-xl accent-soft-box border flex items-center justify-center shrink-0"
            aria-label="Ke Markas"
          >
            <Crown className="w-5 h-5" />
          </button>

          {/* Instant Search Trigger */}
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="flex-1 max-w-xl flex items-center justify-between gap-2 bg-[#131c2c] hover:bg-[#1a263b] border border-[#26354d] rounded-xl px-3.5 py-2.5 text-sm text-slate-300 transition text-left min-w-0"
          >
            <span className="flex items-center gap-2.5 min-w-0 truncate">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <span className="truncate text-slate-400">Cari NPC, resep, bahan, toko, efek...</span>
            </span>
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded bg-[#070a0f] border border-[#26354d] font-mono text-xs text-slate-400 shrink-0">
              Ctrl K
            </kbd>
          </button>

          {/* Right Action Pills */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={handleToggleWakeLock}
              title="Jaga layar HP tetap menyala saat main"
              className={`p-2.5 sm:px-3 sm:py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${
                wakeLock.active
                  ? 'bg-amber-500/20 border-amber-400/60 text-amber-300'
                  : 'bg-[#131c2c] border-[#26354d] text-slate-300 hover:text-white'
              }`}
            >
              <Sun className={`w-4 h-4 ${wakeLock.active ? 'animate-pulse' : ''}`} />
              <span className="hidden md:inline">{wakeLock.active ? 'Layar ON' : 'Wake Lock'}</span>
            </button>

            <button
              onClick={() => setAssetModalOpen(true)}
              title="Gambar Offline & Link GDrive"
              className="lg:hidden p-2.5 rounded-xl bg-[#131c2c] border border-[#26354d] text-cyan-300"
            >
              <ImageIcon className="w-4 h-4" />
            </button>

            <button
              onClick={() => setProfileModalOpen(true)}
              title="Profil Save, Tema Bandar & Backup JSON"
              className="p-2.5 sm:px-3 sm:py-2 rounded-xl bg-[#131c2c] hover:bg-[#1a263b] border border-[#26354d] text-slate-200 text-xs font-bold transition flex items-center gap-1.5"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden sm:inline">Profil & Tema</span>
            </button>

            {deferredPrompt && (
              <button
                onClick={handleInstallPwa}
                className="p-2.5 sm:px-3 sm:py-2 rounded-xl accent-pill-active text-xs font-extrabold transition flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                <span className="hidden md:inline">Install</span>
              </button>
            )}
          </div>
        </header>

        {/* Scrollable Content */}
        <main
          ref={mainRef}
          onScroll={(e) => setShowBackTop(e.currentTarget.scrollTop > 380)}
          className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth"
        >
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-24 lg:pb-10 space-y-5">
            {children}

            <footer className="border-t border-[#1d293d] pt-5 pb-4 text-center text-xs text-slate-500">
              Schedule I — Kingpin Command OS v3 (Offline PWA) • Semua save profil, pin peta, & gambar offline tersimpan lokal di perangkatmu.
            </footer>
          </div>
        </main>

        {/* Back to Top */}
        {showBackTop && (
          <button
            onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-20 lg:bottom-6 right-4 z-30 p-3 sm:px-4 sm:py-2.5 rounded-2xl accent-pill-active font-extrabold text-xs shadow-2xl transition flex items-center gap-1.5"
            aria-label="Kembali ke atas"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline">Ke Atas</span>
          </button>
        )}

        {/* ==================== MOBILE BOTTOM BAR (EXACT SAME 5 PILLARS!) ==================== */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0b1019]/96 backdrop-blur-xl border-t border-[#1d293d] px-1.5 pt-1.5 pb-safe">
          <div className="grid grid-cols-5 gap-1 max-w-lg mx-auto">
            {PILLARS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex flex-col items-center justify-center py-2 rounded-xl transition ${
                    active ? 'accent-soft-box border' : 'text-slate-400 hover:text-slate-100 border border-transparent'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[11px] font-extrabold mt-0.5 leading-none">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

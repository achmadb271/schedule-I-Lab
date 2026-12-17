import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  BookOpen,
  Dices,
  Download,
  Factory,
  FlaskConical,
  Handshake,
  Image as ImageIcon,
  Layers,
  Library,
  Map as MapIcon,
  Menu,
  Rocket,
  Search,
  Sun,
  ArrowUp,
  X,
} from 'lucide-react';
import { BASE_PRODUCTS } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../../data/wiki';
import { ROADMAP_PHASES } from '../../data/roadmap';
import { useWakeLock } from '../../hooks/useWakeLock';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { NavTabId } from '../../types';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const NAV_GROUPS: {
  label: string;
  items: { id: NavTabId; label: string; shortLabel: string; icon: typeof FlaskConical }[];
}[] = [
  {
    label: 'Produksi & Racikan',
    items: [
      { id: 'lab', label: 'Lab Racik & Tools', shortLabel: 'Lab', icon: FlaskConical },
      { id: 'recipes', label: 'Buku Resep', shortLabel: 'Resep', icon: BookOpen },
    ],
  },
  {
    label: 'Wiki Hyland Point',
    items: [
      { id: 'map', label: 'Peta Hyland Point', shortLabel: 'Peta', icon: MapIcon },
      { id: 'wiki', label: 'Ensiklopedia Wiki', shortLabel: 'Wiki', icon: Library },
    ],
  },
  {
    label: 'Manajemen & Operasi',
    items: [
      { id: 'dealers', label: 'Dealer & NPC', shortLabel: 'Dealer', icon: Handshake },
      { id: 'operations', label: 'Operasi & Pabrik', shortLabel: 'Operasi', icon: Factory },
      { id: 'roadmap', label: 'Roadmap & Trik', shortLabel: 'Roadmap', icon: Rocket },
    ],
  },
];

export function AppShell({ children }: { children: ReactNode }) {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setAssetModalOpen = useAppStore((s) => s.setAssetModalOpen);
  const setProfileModalOpen = useAppStore((s) => s.setProfileModalOpen);
  const openWikiModal = useAppStore((s) => s.openWikiModal);
  const showToast = useAppStore((s) => s.showToast);
  const profile = useActiveProfile();

  const wakeLock = useWakeLock();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBackTop, setShowBackTop] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const mainRef = useRef<HTMLDivElement>(null);

  // Listen for PWA install prompt
  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  // Scroll top when switching tabs
  useEffect(() => {
    if (mainRef.current) mainRef.current.scrollTop = 0;
  }, [activeTab]);

  const totalRoadmapTasks = ROADMAP_PHASES.flatMap((p) => p.tasks).length;
  const doneRoadmapTasks = Object.values(profile.roadmapDone).filter(Boolean).length;
  const roadmapPct = Math.round((doneRoadmapTasks / totalRoadmapTasks) * 100);

  const handleSelectTab = (tab: NavTabId) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
  };

  const handleRandomArticle = () => {
    setMobileMenuOpen(false);
    const pool = [
      ...BASE_PRODUCTS.map((p) => ({ kind: 'product' as const, idOrSlug: p.id })),
      ...INGREDIENTS.map((i) => ({ kind: 'ingredient' as const, idOrSlug: i.name })),
      ...WIKI_EQUIPMENT.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Peralatan & Mesin' })),
      ...WIKI_PACK_VEHICLES.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Alat & Kendaraan' })),
      ...WIKI_BIZ_STAFF.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Properti & Bisnis' })),
    ];
    openWikiModal(pool[Math.floor(Math.random() * pool.length)]);
  };

  const handleToggleWakeLock = async () => {
    if (!wakeLock.supported) {
      showToast('Browser ini belum mendukung Wake Lock API.', 'warning');
      return;
    }
    const nowOn = await wakeLock.toggle();
    showToast(
      nowOn ? 'Layar HP dijaga tetap menyala (Wake Lock Aktif)' : 'Wake Lock dimatikan',
      nowOn ? 'success' : 'info'
    );
  };

  const handleInstallPwa = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    const choice = await deferredPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      showToast('Schedule I berhasil diinstal ke perangkat!', 'success');
    }
    setDeferredPrompt(null);
  };

  return (
    <div className="h-screen w-screen overflow-hidden flex bg-[#090d16] text-slate-200">
      {/* ==================== MOBILE SLIDE-OVER DRAWER ==================== */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs lg:hidden animate-fade"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}

      {/* ==================== DESKTOP SIDEBAR + MOBILE DRAWER ==================== */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 shrink-0 bg-[#111827] border-r border-[#1f2d42] flex flex-col transform transition-transform duration-200 ease-out ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-[#1f2d42] shrink-0">
          <button
            onClick={() => handleSelectTab('lab')}
            className="flex items-center gap-2.5 text-left group min-w-0"
          >
            <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0 group-hover:bg-emerald-500/25 transition">
              <FlaskConical className="w-5 h-5 text-emerald-400" />
            </div>
            <div className="min-w-0">
              <div className="text-sm font-extrabold text-slate-100 tracking-tight leading-tight flex items-center gap-1.5">
                Schedule I
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  OS v2
                </span>
              </div>
              <div className="text-[11px] text-slate-400 leading-tight mt-0.5 truncate">
                Wiki & Command Center
              </div>
            </div>
          </button>
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-[#1a2436]"
            aria-label="Tutup Menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Active Save Profile Switcher */}
        <div className="px-3 pt-3 shrink-0">
          <button
            onClick={() => {
              setMobileMenuOpen(false);
              setProfileModalOpen(true);
            }}
            className="w-full px-3 py-2 rounded-xl bg-[#090d16] hover:bg-[#1a2436] border border-[#1f2d42] flex items-center justify-between gap-2 transition text-left"
          >
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 flex items-center gap-1">
                <Layers className="w-3 h-3 text-emerald-400" /> Save Profile
              </div>
              <div className="text-xs font-bold text-slate-100 truncate mt-0.5">
                {profile.name}
              </div>
            </div>
            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#111827] border border-[#1f2d42] text-emerald-400 shrink-0">
              H-{profile.dailyRoutine.dayNumber}
            </span>
          </button>
        </div>

        {/* Sidebar Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {NAV_GROUPS.map((group, gi) => (
            <div key={group.label} className={gi > 0 ? 'pt-3' : ''}>
              <div className="px-3 pb-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                {group.label}
              </div>
              <div className="space-y-1">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleSelectTab(item.id)}
                      className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm transition text-left border ${
                        active
                          ? 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30 font-bold'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-[#1a2436] border-transparent font-semibold'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" />
                      <span className="truncate">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Utility Actions */}
        <div className="p-3 border-t border-[#1f2d42] shrink-0 space-y-2 pb-safe">
          {deferredPrompt && (
            <button
              onClick={handleInstallPwa}
              className="w-full py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-extrabold text-xs transition flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
            >
              <Download className="w-3.5 h-3.5" /> Install Aplikasi (PWA)
            </button>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setAssetModalOpen(true);
              }}
              className="py-2 px-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <ImageIcon className="w-3.5 h-3.5" /> Gambar
            </button>
            <button
              onClick={handleRandomArticle}
              className="py-2 px-2.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-300 font-bold text-xs transition flex items-center justify-center gap-1.5"
            >
              <Dices className="w-3.5 h-3.5" /> Acak
            </button>
          </div>
        </div>
      </aside>

      {/* ==================== MAIN SHELL (TOPBAR + SCROLLABLE CONTENT + MOBILE BOTTOM NAV) ==================== */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        {/* Topbar */}
        <header className="h-14 sm:h-16 shrink-0 bg-[#111827]/95 backdrop-blur-md border-b border-[#1f2d42] px-3 sm:px-5 flex items-center justify-between gap-2 sm:gap-3 z-30">
          <div className="flex items-center gap-2 flex-1 min-w-0">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl bg-[#090d16] border border-[#1f2d42] text-slate-300 hover:text-white shrink-0"
              aria-label="Buka Menu"
            >
              <Menu className="w-4 h-4" />
            </button>

            {/* Command Palette Trigger */}
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="flex-1 max-w-lg flex items-center justify-between gap-2 bg-[#090d16] hover:bg-[#1a2436] border border-[#1f2d42] hover:border-emerald-500/40 rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-400 transition text-left min-w-0"
            >
              <span className="flex items-center gap-2 min-w-0 truncate">
                <Search className="w-4 h-4 text-slate-500 shrink-0" />
                <span className="truncate">Cari NPC, resep, bahan, efek, peta...</span>
              </span>
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded bg-[#111827] border border-[#1f2d42] font-mono text-[10px] text-slate-400 shrink-0">
                Ctrl K
              </kbd>
            </button>
          </div>

          {/* Right Header Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Screen Wake Lock Toggle */}
            <button
              onClick={handleToggleWakeLock}
              title={wakeLock.active ? 'Wake Lock Aktif (Layar Tetap Nyala)' : 'Aktifkan Wake Lock agar layar HP tidak mati'}
              className={`p-2 sm:px-2.5 sm:py-2 rounded-xl border text-xs font-bold transition flex items-center gap-1.5 ${
                wakeLock.active
                  ? 'bg-amber-500/20 border-amber-400/60 text-amber-300 shadow-sm shadow-amber-500/20'
                  : 'bg-[#090d16] border-[#1f2d42] text-slate-400 hover:text-slate-100 hover:bg-[#1a2436]'
              }`}
            >
              <Sun className={`w-4 h-4 ${wakeLock.active ? 'animate-pulse' : ''}`} />
              <span className="hidden xl:inline">{wakeLock.active ? 'Layar ON' : 'Wake Lock'}</span>
            </button>

            {deferredPrompt && (
              <button
                onClick={handleInstallPwa}
                className="p-2 sm:px-3 sm:py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] text-xs font-extrabold transition flex items-center gap-1.5"
                title="Install sebagai aplikasi HP/Desktop"
              >
                <Download className="w-4 h-4" />
                <span className="hidden md:inline">Install PWA</span>
              </button>
            )}

            {/* Roadmap Progress Pill */}
            <button
              onClick={() => handleSelectTab('roadmap')}
              className="hidden sm:flex items-center gap-2 bg-[#090d16] hover:bg-[#1a2436] border border-[#1f2d42] px-3 py-1.5 rounded-xl transition"
            >
              <div className="min-w-[96px]">
                <div className="flex items-center justify-between text-[11px] font-semibold mb-1">
                  <span className="text-slate-300">Roadmap</span>
                  <span className="font-mono font-bold text-emerald-400 tabular-nums">{roadmapPct}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#111827] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                    style={{ width: `${roadmapPct}%` }}
                  />
                </div>
              </div>
            </button>
          </div>
        </header>

        {/* Scrollable Content Viewport */}
        <main
          ref={mainRef}
          onScroll={(e) => setShowBackTop(e.currentTarget.scrollTop > 340)}
          className="flex-1 overflow-y-auto overflow-x-hidden relative scroll-smooth"
        >
          <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-4 sm:py-6 pb-28 lg:pb-10 space-y-6">
            {children}

            <footer className="border-t border-[#1f2d42] pt-5 pb-4 text-center text-[11px] text-slate-500">
              Schedule I — Wiki & Command Center v2 (PWA Offline-First) • Semua data profil & gambar lokal tersimpan aman di perangkatmu.
            </footer>
          </div>
        </main>

        {/* Floating Back to Top */}
        {showBackTop && (
          <button
            onClick={() => mainRef.current?.scrollTo({ top: 0, behavior: 'smooth' })}
            className="fixed bottom-20 lg:bottom-6 right-4 z-30 p-2.5 sm:px-3.5 sm:py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-extrabold text-xs shadow-xl transition flex items-center gap-1.5"
            aria-label="Kembali ke atas"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline">Ke Atas</span>
          </button>
        )}

        {/* ==================== MOBILE BOTTOM NAVIGATION BAR ==================== */}
        <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-[#111827]/95 backdrop-blur-lg border-t border-[#1f2d42] px-1 pt-1.5 pb-safe">
          <div className="grid grid-cols-5 gap-0.5 max-w-md mx-auto">
            {(
              [
                { id: 'lab', label: 'Lab', icon: FlaskConical },
                { id: 'map', label: 'Peta', icon: MapIcon },
                { id: 'dealers', label: 'Dealer', icon: Handshake },
                { id: 'operations', label: 'Operasi', icon: Factory },
              ] as { id: NavTabId; label: string; icon: typeof FlaskConical }[]
            ).map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectTab(item.id)}
                  className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                    active ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-bold mt-0.5">{item.label}</span>
                </button>
              );
            })}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition ${
                ['recipes', 'wiki', 'roadmap'].includes(activeTab)
                  ? 'text-emerald-400 bg-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Menu className="w-5 h-5" />
              <span className="text-[10px] font-bold mt-0.5">Lainnya</span>
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}

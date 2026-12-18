import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Gamepad2,
  Layers,
  MapPin,
  Search,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react';
import { BASE_PRODUCTS } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECT_LIST } from '../../data/effects';
import { EQUIPMENT_ITEMS, VEHICLE_ITEMS, WEAPON_ITEMS } from '../../data/equipment';
import { DISTRICTS, LAUNDERING_BUSINESSES, PROPERTIES, SHOPS } from '../../data/world';
import { DEALERS, EMPLOYEES, SPECIAL_CUSTOMER_GROUPS, SUPPLIERS } from '../../data/people';
import { GUIDES, PATCH_TIMELINE, RANK_TIERS } from '../../data/systems';
import { useAppStore } from '../../store/useAppStore';

interface SectionIndexCard {
  id: string;
  title: string;
  description: string;
  stats: string;
  countLabel: string;
  to: string;
  icon: typeof Layers;
}

interface HighlightLink {
  title: string;
  meta: string;
  badge: string;
  to: string;
}

interface ReadingStep {
  step: string;
  phase: string;
  title: string;
  summary: string;
  to: string;
}

export function AtlasHomePage() {
  const setCommandPaletteOpen = useAppStore((s) => s.setCommandPaletteOpen);

  const totalNpcs = DISTRICTS.reduce((sum, d) => sum + d.npcs.length, 0);

  const sections: SectionIndexCard[] = [
    {
      id: 'overview',
      title: 'Overview & Patch',
      description: 'Daftar lengkap 11 Rank & XP Multiplier serta kronologi pembaruan Early Access hingga v0.4.7.',
      stats: `${RANK_TIERS.length} Rank · ${PATCH_TIMELINE.length} Patch`,
      countLabel: `${RANK_TIERS.length + PATCH_TIMELINE.length} entri`,
      to: '/atlas/section/overview',
      icon: Layers,
    },
    {
      id: 'substances',
      title: 'Produk & Mixing',
      description: 'Rantai produksi 7 produk dasar, 16 bahan Gas-Mart, dan referensi lengkap 35 efek mutasi.',
      stats: `${BASE_PRODUCTS.length} Produk · ${INGREDIENTS.length} Bahan · ${EFFECT_LIST.length} Efek`,
      countLabel: `${BASE_PRODUCTS.length + INGREDIENTS.length + EFFECT_LIST.length} entri`,
      to: '/atlas/section/substances',
      icon: FlaskConical,
    },
    {
      id: 'equipment',
      title: 'Alat, Kendaraan & Senjata',
      description: 'Peralatan budidaya, budidaya Shrooms, mesin lab, kendaraan logistik, hingga persenjataan Stan.',
      stats: `${EQUIPMENT_ITEMS.length} Alat · ${VEHICLE_ITEMS.length} Kendaraan · ${WEAPON_ITEMS.length} Senjata`,
      countLabel: `${EQUIPMENT_ITEMS.length + VEHICLE_ITEMS.length + WEAPON_ITEMS.length} entri`,
      to: '/atlas/section/equipment',
      icon: Wrench,
    },
    {
      id: 'world',
      title: 'Hyland Point & Toko',
      description: 'Direktori 6 distrik beserta preferensi NPC, 7 properti, 5 bisnis cuci uang, dan 10 toko.',
      stats: `${DISTRICTS.length} Distrik · ${totalNpcs} NPC · ${PROPERTIES.length} Properti · ${SHOPS.length} Toko`,
      countLabel: `${DISTRICTS.length + PROPERTIES.length + LAUNDERING_BUSINESSES.length + SHOPS.length} entri`,
      to: '/atlas/section/world',
      icon: MapPin,
    },
    {
      id: 'people',
      title: 'Faksi & Karakter',
      description: 'Supplier Dead Drop, 6 Dealer distrik, 4 tipe staf pabrik, serta 4 grup Special Customers v0.4.7.',
      stats: `${SUPPLIERS.length} Supplier · ${DEALERS.length} Dealer · ${EMPLOYEES.length} Staf · ${SPECIAL_CUSTOMER_GROUPS.length} Grup`,
      countLabel: `${SUPPLIERS.length + DEALERS.length + EMPLOYEES.length + SPECIAL_CUSTOMER_GROUPS.length} entri`,
      to: '/atlas/section/people',
      icon: Users,
    },
    {
      id: 'guides',
      title: 'Panduan Mekanik',
      description: 'Artikel mendalam seputar Cartel The Benzies, suhu Shrooms, ritual 4:00 AM, cuaca, ekonomi, dan konsol.',
      stats: `${GUIDES.length} Panduan Mendalam`,
      countLabel: `${GUIDES.length} artikel`,
      to: '/atlas/section/guides',
      icon: BookOpen,
    },
  ];

  const v047Highlights: HighlightLink[] = [
    {
      title: 'Hyland Medical',
      meta: 'Cuci uang $10.000/hari · Total 5 bisnis $30k/hari',
      badge: 'v0.4.7',
      to: '/atlas/businesses/hyland-medical',
    },
    {
      title: 'Special Customer Groups',
      meta: '4 grup borongan hingga 120+ unit per pesanan',
      badge: 'v0.4.7',
      to: '/atlas/section/people#special-customers',
    },
    {
      title: 'Big Sprinkler',
      meta: 'Menyiram otomatis hingga 8 pot dalam satu radius',
      badge: 'v0.4.5',
      to: '/atlas/equipment/big-sprinkler',
    },
    {
      title: 'Golden M1911',
      meta: 'Sidearm edisi emas dengan akurasi & fire rate tinggi',
      badge: 'v0.4.5',
      to: '/atlas/weapons/golden-m1911',
    },
    {
      title: 'Patch Timeline',
      meta: 'Ringkasan lengkap perubahan v0.3.x hingga v0.4.7',
      badge: 'Riwayat',
      to: '/atlas/section/overview#patch-timeline',
    },
  ];

  const readingPath: ReadingStep[] = [
    {
      step: '01',
      phase: 'Fondasi',
      title: 'Produk Dasar',
      summary: 'Pahami alur panen Weed (Green Crack), memasak Meth, dan strategi kualitas produk awal.',
      to: '/atlas/section/substances',
    },
    {
      step: '02',
      phase: 'Profit',
      title: 'Mixing & Mutasi Efek',
      summary: 'Pelajari 16 bahan Gas-Mart dan rantai mutasi menuju efek Sultan (+46% s.d. +60%).',
      to: '/atlas/section/substances#ingredients',
    },
    {
      step: '03',
      phase: 'Ekspansi',
      title: 'Cartel Warfare',
      summary: 'Tekan Cartel Influence The Benzies di bawah 300, menangkan ambush, dan siapkan RDX.',
      to: '/atlas/guides/cartel-warfare',
    },
    {
      step: '04',
      phase: 'Endgame',
      title: 'Shrooms & Hyland Manor',
      summary: 'Kuasai ruang dingin <15°C untuk Shrooms lalu tuntaskan ekspansi menuju Hyland Manor ($250k).',
      to: '/atlas/guides/shrooms-cultivation',
    },
  ];

  return (
    <div className="max-w-5xl space-y-10 sm:space-y-12">
      {/* Editorial Hero */}
      <section className="pb-8 border-b border-[var(--border-hairline)]">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md atlas-pill-accent text-xs font-mono font-semibold mb-4">
          <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Early Access v0.4.7 · Database Offline</span>
        </div>

        <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight atlas-text leading-[1.12]">
          Schedule I Atlas
        </h1>

        <p className="mt-3 text-[15px] sm:text-base atlas-text-2 max-w-2xl leading-relaxed">
          Ensiklopedia editorial dan referensi data lengkap untuk <span className="atlas-text font-medium">Schedule I (TVGS)</span> hingga pembaruan <span className="font-mono text-sm atlas-text">Early Access v0.4.7</span> — mencakup rantai produksi, mutasi 35 efek, katalog toko, profil {totalNpcs} NPC di 6 distrik, hingga strategi Cartel dan Special Customers.
        </p>

        {/* Search Trigger + Play Mode CTA */}
        <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            type="button"
            onClick={() => setCommandPaletteOpen(true)}
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl atlas-surface hover:border-[var(--border-strong)] transition flex items-center justify-between gap-3 text-left group"
          >
            <span className="flex items-center gap-2.5 min-w-0">
              <Search
                className="w-4 h-4 text-[var(--accent)] shrink-0"
                strokeWidth={1.75}
              />
              <span className="text-sm atlas-muted group-hover:text-[var(--text-secondary)] truncate">
                Cari produk, efek, bahan, NPC, distrik, atau toko...
              </span>
            </span>
            <kbd className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md atlas-subtle font-mono text-[11px] atlas-muted shrink-0">
              Ctrl K
            </kbd>
          </button>

          <Link
            to="/play/lab"
            className="inline-flex items-center justify-center gap-2 px-5 min-h-[46px] rounded-xl atlas-btn-accent font-semibold text-sm transition shrink-0"
          >
            <Gamepad2 className="w-4 h-4" strokeWidth={1.75} />
            <span>Buka Mode PLAY</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      {/* 6-Section Editorial Index Grid */}
      <section aria-labelledby="atlas-index-heading">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <h2
            id="atlas-index-heading"
            className="font-display text-lg sm:text-xl font-bold atlas-text"
          >
            Indeks Ensiklopedia
          </h2>
          <span className="text-xs font-mono atlas-muted">6 Seksi Utama</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {sections.map((sec) => {
            const Icon = sec.icon;
            return (
              <Link
                key={sec.id}
                to={sec.to}
                className="group atlas-surface rounded-xl p-5 hover:border-[var(--accent-border)] transition flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-2.5">
                    <span className="w-9 h-9 rounded-lg atlas-elevated flex items-center justify-center text-[var(--accent)] group-hover:border-[var(--accent-border)] transition">
                      <Icon className="w-4 h-4" strokeWidth={1.75} />
                    </span>
                    <span className="text-xs font-mono atlas-muted tabular-nums">
                      {sec.countLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-base font-bold atlas-text group-hover:text-[var(--accent)] transition flex items-center gap-1.5">
                    <span>{sec.title}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-0 -translate-x-0.5 group-hover:opacity-100 group-hover:translate-x-0 transition"
                      strokeWidth={1.75}
                    />
                  </h3>
                  <p className="mt-1.5 text-sm atlas-text-2 leading-relaxed">
                    {sec.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[var(--border-hairline)] text-xs font-mono atlas-muted">
                  {sec.stats}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Highlight Update v0.4.7 Editorial Strip */}
      <section
        aria-labelledby="highlight-v047-heading"
        className="atlas-surface rounded-xl overflow-hidden"
      >
        <div className="px-5 py-4 border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[11px] font-mono uppercase tracking-wider text-[var(--accent)] font-semibold">
              Sorotan Pembaruan Terbaru
            </div>
            <h2
              id="highlight-v047-heading"
              className="font-display text-base sm:text-lg font-bold atlas-text mt-0.5"
            >
              Highlight Update v0.4.7 (Special Customers)
            </h2>
          </div>
          <Link
            to="/atlas/section/overview#patch-timeline"
            className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1"
          >
            <span>Lihat semua patch</span>
            <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="divide-y divide-[var(--border-hairline)]">
          {v047Highlights.map((item) => (
            <Link
              key={item.title}
              to={item.to}
              className="group px-5 py-3.5 min-h-[54px] flex items-center justify-between gap-4 hover:bg-[var(--bg-subtle)] transition"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                    {item.title}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[11px] font-mono font-semibold atlas-pill-accent">
                    {item.badge}
                  </span>
                </div>
                <p className="text-xs sm:text-sm atlas-text-2 mt-0.5 truncate">
                  {item.meta}
                </p>
              </div>
              <ArrowRight
                className="w-4 h-4 atlas-muted group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition shrink-0"
                strokeWidth={1.75}
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Jalur Baca Pemula -> Endgame */}
      <section aria-labelledby="reading-path-heading">
        <div className="flex items-baseline justify-between gap-4 mb-4">
          <div>
            <h2
              id="reading-path-heading"
              className="font-display text-lg sm:text-xl font-bold atlas-text"
            >
              Jalur Baca Pemula → Endgame
            </h2>
            <p className="text-sm atlas-text-2 mt-0.5">
              Urutan bacaan terstruktur dari hari pertama di Motel hingga dominasi Uptown.
            </p>
          </div>
          <Link
            to="/atlas/properties/hyland-manor"
            className="hidden sm:inline-flex items-center gap-1 text-xs font-mono atlas-muted hover:text-[var(--accent)] transition shrink-0"
          >
            <span>Target: Hyland Manor</span>
            <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.75} />
          </Link>
        </div>

        <div className="border-t border-[var(--border-hairline)] divide-y divide-[var(--border-hairline)]">
          {readingPath.map((item) => (
            <Link
              key={item.step}
              to={item.to}
              className="group py-4 min-h-[64px] flex items-start sm:items-center justify-between gap-4 hover:bg-[var(--bg-subtle)] px-3 -mx-3 rounded-lg transition"
            >
              <div className="flex items-start gap-4 min-w-0">
                <span className="font-mono text-sm font-bold text-[var(--accent)] tabular-nums pt-0.5 shrink-0">
                  {item.step}
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-display text-base font-bold atlas-text group-hover:text-[var(--accent)] transition">
                      {item.title}
                    </span>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded atlas-subtle atlas-muted">
                      {item.phase}
                    </span>
                  </div>
                  <p className="text-sm atlas-text-2 mt-0.5 leading-relaxed">
                    {item.summary}
                  </p>
                </div>
              </div>
              <ArrowRight
                className="w-4 h-4 atlas-muted group-hover:text-[var(--accent)] group-hover:translate-x-0.5 transition shrink-0 mt-1 sm:mt-0"
                strokeWidth={1.75}
              />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

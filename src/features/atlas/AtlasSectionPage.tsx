import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  Clock,
  Filter,
  Search,
  ShieldAlert,
  Sparkles,
  X,
} from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { Pagination, usePagination } from '../../components/ui/Pagination';
import { BASE_PRODUCTS, CATEGORY_META } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECT_LIST, EFFECTS } from '../../data/effects';
import { EQUIPMENT_ITEMS, VEHICLE_ITEMS, WEAPON_ITEMS } from '../../data/equipment';
import { DISTRICTS, LAUNDERING_BUSINESSES, PROPERTIES, SHOPS } from '../../data/world';
import { DEALERS, EMPLOYEES, SPECIAL_CUSTOMER_GROUPS, SUPPLIERS } from '../../data/people';
import { GUIDES, PATCH_TIMELINE, RANK_TIERS } from '../../data/systems';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { EffectTier, EquipmentGroup, PaymentMethod, QualityTier } from '../../types';

const SECTION_META: Record<
  string,
  { title: string; subtitle: string; anchors: { label: string; href: string }[] }
> = {
  overview: {
    title: 'Overview & Patch',
    subtitle: 'Progresi 11 tingkat Rank & XP Multiplier serta kronologi pembaruan Early Access dari v0.3 hingga v0.4.7.',
    anchors: [
      { label: 'Ranks & XP', href: '#ranks-table' },
      { label: 'Patch Timeline', href: '#patch-timeline' },
    ],
  },
  substances: {
    title: 'Produk & Mixing',
    subtitle: 'Katalog 7 produk dasar, 16 bahan pencampur Gas-Mart, dan matriks 35 efek mutasi lengkap dengan pengali harga.',
    anchors: [
      { label: 'Produk Dasar (7)', href: '#base-products' },
      { label: 'Bahan Gas-Mart (16)', href: '#ingredients' },
      { label: 'Daftar Efek (35)', href: '#effects' },
    ],
  },
  equipment: {
    title: 'Alat, Kendaraan & Senjata',
    subtitle: 'Peralatan budidaya, budidaya Shrooms, mesin lab, penyimpanan, kendaraan logistik, dan persenjataan.',
    anchors: [
      { label: 'Peralatan', href: '#equipment-list' },
      { label: 'Kendaraan (11)', href: '#vehicles' },
      { label: 'Senjata (7)', href: '#weapons' },
    ],
  },
  world: {
    title: 'Hyland Point & Toko',
    subtitle: 'Panduan 6 distrik beserta seluruh NPC, 7 properti pabrik, 5 bisnis pencucian uang, dan direktori 10 toko.',
    anchors: [
      { label: 'Distrik (6)', href: '#districts' },
      { label: 'Properti (7)', href: '#properties' },
      { label: 'Cuci Uang (5)', href: '#businesses' },
      { label: 'Toko (10)', href: '#shops' },
    ],
  },
  people: {
    title: 'Faksi & Karakter',
    subtitle: 'Direktori 4 supplier Dead Drop, 6 dealer wilayah, 4 jenis karyawan pabrik, dan 4 grup Special Customers v0.4.7.',
    anchors: [
      { label: 'Suppliers (4)', href: '#suppliers' },
      { label: 'Dealers (6)', href: '#dealers' },
      { label: 'Karyawan (4)', href: '#employees' },
      { label: 'Special Customers (4)', href: '#special-customers' },
    ],
  },
  guides: {
    title: 'Panduan Mekanik',
    subtitle: 'Artikel referensi mendalam untuk menguasai Cartel Warfare, suhu Shrooms, jam malam 4:00 AM, cuaca, ekonomi, dan konsol.',
    anchors: [],
  },
};

function tierPillClass(tier: EffectTier): string {
  switch (tier) {
    case 'Sultan':
      return 'atlas-pill-accent';
    case 'Menengah':
      return 'atlas-pill-profit';
    case 'Dasar':
      return 'atlas-pill-info';
    case 'Zonk':
      return 'atlas-pill-danger';
  }
}

function qualityPillClass(q: QualityTier): string {
  switch (q) {
    case 'Heavenly':
      return 'atlas-pill-accent';
    case 'Premium':
      return 'atlas-pill-purple';
    case 'Standard':
      return 'atlas-pill-profit';
    case 'Poor':
      return 'atlas-pill-info';
    case 'Trash':
      return 'atlas-subtle atlas-muted';
  }
}

function paymentPillClass(p: PaymentMethod): string {
  if (p === 'Cash') return 'atlas-pill-profit';
  if (p === 'Bank / Card') return 'atlas-pill-info';
  if (p === 'Gratis') return 'atlas-subtle atlas-muted';
  return 'atlas-pill-accent';
}

const EQUIPMENT_GROUPS: EquipmentGroup[] = [
  'Cultivation',
  'Shrooms',
  'Lab & Packing',
  'Storage & Buildables',
];

function EquipmentGroupSection({
  group,
  items,
  resetKey,
}: {
  group: EquipmentGroup;
  items: typeof EQUIPMENT_ITEMS;
  resetKey: string;
}) {
  const pager = usePagination(items, 10, resetKey);
  const sectionDomId = `equip-group-${group.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

  return (
    <section id={sectionDomId} className="scroll-mt-24 space-y-3">
      <div className="flex items-baseline justify-between gap-2">
        <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">{group}</h2>
        <span className="text-xs font-mono atlas-muted">{items.length} item</span>
      </div>

      {/* Mobile Equipment List */}
      <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
        {pager.pageItems.map((item) => (
          <Link
            key={item.slug}
            to={`/atlas/equipment/${item.slug}`}
            className="block p-3.5 space-y-2 hover:bg-[var(--bg-subtle)] transition"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-3 min-w-0">
                <AssetImage slug={item.slug} label={item.name} boxClass="w-9 h-9 rounded-lg text-[11px]" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-display font-bold text-sm atlas-text">{item.name}</span>
                    {item.patchBadge && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                        {item.patchBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-xs atlas-muted mt-0.5">
                    {item.shopName} · {item.unlockRank}
                  </div>
                </div>
              </div>
              <span className="font-mono text-xs font-bold atlas-text shrink-0 tabular-nums">
                {item.price}
              </span>
            </div>
            <p className="text-xs atlas-text-2 leading-relaxed">{item.summary}</p>
            <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${paymentPillClass(item.payment)}`}>
              {item.payment}
            </span>
          </Link>
        ))}
      </div>

      <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                <th className="py-3 px-4 font-semibold">Peralatan</th>
                <th className="py-3 px-4 font-semibold">Harga</th>
                <th className="py-3 px-4 font-semibold">Toko</th>
                <th className="py-3 px-4 font-semibold">Bayar</th>
                <th className="py-3 px-4 font-semibold">Unlock</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
              {pager.pageItems.map((item) => (
                <tr key={item.slug} className="hover:bg-[var(--bg-subtle)] transition">
                  <td className="py-3 px-4">
                    <Link
                      to={`/atlas/equipment/${item.slug}`}
                      className="inline-flex items-center gap-3 group"
                    >
                      <AssetImage
                        slug={item.slug}
                        label={item.name}
                        boxClass="w-8 h-8 rounded-lg text-[11px]"
                      />
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                            {item.name}
                          </span>
                          {item.patchBadge && (
                            <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                              {item.patchBadge}
                            </span>
                          )}
                        </div>
                        <div className="text-xs atlas-muted line-clamp-1 mt-0.5">
                          {item.summary}
                        </div>
                      </div>
                    </Link>
                  </td>
                  <td className="py-3 px-4 font-mono text-xs font-semibold atlas-text whitespace-nowrap tabular-nums">
                    {item.price}
                  </td>
                  <td className="py-3 px-4 text-xs whitespace-nowrap">
                    <Link
                      to={`/atlas/shops/${item.shopSlug}`}
                      className="text-[var(--accent)] hover:underline"
                    >
                      {item.shopName}
                    </Link>
                  </td>
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${paymentPillClass(item.payment)}`}
                    >
                      {item.payment}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs atlas-muted whitespace-nowrap">
                    {item.unlockRank}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        page={pager.page}
        totalPages={pager.totalPages}
        totalItems={pager.totalItems}
        pageSize={pager.pageSize}
        startIndex={pager.startIndex}
        endIndex={pager.endIndex}
        onPageChange={pager.setPage}
        itemLabel={`alat ${group}`}
        scrollToId={sectionDomId}
      />
    </section>
  );
}

export function AtlasSectionPage() {
  const { sectionId } = useParams<{ sectionId: string }>();
  const [query, setQuery] = useState('');
  const [effectTierFilter, setEffectTierFilter] = useState<'Semua' | EffectTier>('Semua');
  const [equipFilter, setEquipFilter] = useState<'Semua' | EquipmentGroup | 'Kendaraan' | 'Senjata'>('Semua');

  const profile = useActiveProfile();
  const setCurrentRank = useAppStore((s) => s.setCurrentRank);

  useEffect(() => {
    setQuery('');
    setEffectTierFilter('Semua');
    setEquipFilter('Semua');
  }, [sectionId]);

  const q = query.trim().toLowerCase();
  const meta = sectionId ? SECTION_META[sectionId] : undefined;

  const filteredRanks = useMemo(
    () =>
      RANK_TIERS.filter(
        (r) => !q || `${r.name} ${r.tiers} ${r.xpRange} ${r.unlocks.join(' ')}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredPatches = useMemo(
    () =>
      PATCH_TIMELINE.filter(
        (p) => !q || `${p.version} ${p.date} ${p.title} ${p.highlights.join(' ')}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredProducts = useMemo(
    () =>
      BASE_PRODUCTS.filter(
        (p) =>
          !q ||
          `${p.name} ${p.category} ${p.initialEffect ?? ''} ${p.unlockRank} ${p.summary}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredIngredients = useMemo(
    () =>
      INGREDIENTS.filter(
        (i) =>
          !q ||
          `${i.name} ${i.baseEffect} ${i.unlockRankLabel} ${i.summary} ${Object.keys(i.reactions).join(' ')} ${Object.values(i.reactions).join(' ')}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredEffects = useMemo(
    () =>
      EFFECT_LIST.filter((e) => {
        if (effectTierFilter !== 'Semua' && e.tier !== effectTierFilter) return false;
        if (!q) return true;
        return `${e.name} ${e.tier} ${e.desc} ${e.gameplayNote}`.toLowerCase().includes(q);
      }),
    [q, effectTierFilter]
  );

  const filteredEquipment = useMemo(
    () =>
      EQUIPMENT_ITEMS.filter(
        (eq) =>
          !q ||
          `${eq.name} ${eq.group} ${eq.shopName} ${eq.unlockRank} ${eq.patchBadge ?? ''} ${eq.summary}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredVehicles = useMemo(
    () =>
      VEHICLE_ITEMS.filter(
        (v) => !q || `${v.name} ${v.kind} ${v.shopName} ${v.speedRating} ${v.summary}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredWeapons = useMemo(
    () =>
      WEAPON_ITEMS.filter(
        (w) =>
          !q ||
          `${w.name} ${w.kind} ${w.unlockRank} ${w.patchBadge ?? ''} ${w.summary}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredDistricts = useMemo(
    () =>
      DISTRICTS.filter(
        (d) =>
          !q ||
          `${d.name} ${d.minQuality} ${d.dealerName} ${d.summary} ${d.npcs.map((n) => n.name).join(' ')}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredProperties = useMemo(
    () =>
      PROPERTIES.filter(
        (p) => !q || `${p.name} ${p.districtName} ${p.unlockRank} ${p.summary}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredBusinesses = useMemo(
    () =>
      LAUNDERING_BUSINESSES.filter(
        (b) => !q || `${b.name} ${b.districtName} ${b.patchBadge ?? ''} ${b.summary}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredShops = useMemo(
    () =>
      SHOPS.filter(
        (s) =>
          !q ||
          `${s.name} ${s.districtName} ${s.owner} ${s.payment} ${s.hours} ${s.inventory.map((i) => i.itemName).join(' ')}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredSuppliers = useMemo(
    () =>
      SUPPLIERS.filter(
        (s) => !q || `${s.name} ${s.specialty} ${s.deadDropLocation} ${s.unlockCondition}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredDealers = useMemo(
    () =>
      DEALERS.filter(
        (d) =>
          !q ||
          `${d.name} ${d.districtName} ${d.baseLocation} ${d.recommendedCustomers.join(' ')}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredEmployees = useMemo(
    () =>
      EMPLOYEES.filter(
        (e) => !q || `${e.name} ${e.capacity} ${e.summary} ${e.tasks.join(' ')}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const filteredSpecials = useMemo(
    () =>
      SPECIAL_CUSTOMER_GROUPS.filter(
        (g) =>
          !q ||
          `${g.name} ${g.leader} ${g.meetingSpot} ${g.preferredProducts.join(' ')} ${g.preferredEffectsNote}`
            .toLowerCase()
            .includes(q)
      ),
    [q]
  );

  const filteredGuides = useMemo(
    () =>
      GUIDES.filter(
        (g) => !q || `${g.title} ${g.category} ${g.summary} ${g.tldr.join(' ')}`.toLowerCase().includes(q)
      ),
    [q]
  );

  const ranksPager = usePagination(filteredRanks, 10, `${sectionId}-${q}`);
  const ingredientsPager = usePagination(filteredIngredients, 10, `${sectionId}-${q}`);
  const effectsPager = usePagination(filteredEffects, 10, `${sectionId}-${q}-${effectTierFilter}`);

  if (!meta) {
    return (
      <div className="max-w-xl py-12 space-y-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-md atlas-pill-danger text-xs font-mono font-semibold">
          <AlertTriangle className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>404 · Seksi Tidak Ditemukan</span>
        </div>
        <h1 className="font-display text-2xl font-bold atlas-text">Seksi Atlas tidak tersedia</h1>
        <p className="text-sm atlas-text-2">
          Seksi <span className="font-mono atlas-text">{sectionId}</span> tidak terdaftar di indeks Schedule I Atlas.
        </p>
        <Link
          to="/atlas"
          className="inline-flex items-center gap-2 px-4 min-h-[42px] rounded-lg atlas-btn-accent text-sm font-semibold transition"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          <span>Kembali ke Beranda Atlas</span>
        </Link>
      </div>
    );
  }

  const totalLaunderingDaily = LAUNDERING_BUSINESSES.reduce((sum, b) => sum + b.dailyLimit, 0);

  return (
    <div className="max-w-5xl space-y-8">
      {/* Section Header */}
      <header className="pb-6 border-b border-[var(--border-hairline)] space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono atlas-muted">
          <Link to="/atlas" className="hover:text-[var(--accent)] transition">
            Atlas
          </Link>
          <span>/</span>
          <span className="atlas-text-2">{meta.title}</span>
        </div>

        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold atlas-text tracking-tight">
            {meta.title}
          </h1>
          <p className="mt-1.5 text-sm sm:text-[15px] atlas-text-2 max-w-3xl leading-relaxed">
            {meta.subtitle}
          </p>
        </div>

        {/* Local Filter Input + Quick Anchors */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="relative flex-1 max-w-md">
            <Search
              className="w-4 h-4 atlas-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              strokeWidth={1.75}
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Saring entri di ${meta.title}...`}
              aria-label={`Saring entri di ${meta.title}`}
              className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl atlas-surface text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)] transition"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Hapus filter"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md atlas-muted hover:text-[var(--text-primary)]"
              >
                <X className="w-3.5 h-3.5" strokeWidth={1.75} />
              </button>
            )}
          </div>

          {meta.anchors.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {meta.anchors.map((a) => (
                <a
                  key={a.href}
                  href={a.href}
                  className="px-3 py-1.5 min-h-[36px] inline-flex items-center rounded-lg atlas-subtle hover:border-[var(--border-strong)] text-xs font-medium atlas-text-2 hover:text-[var(--text-primary)] transition"
                >
                  {a.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>

      {/* =================================================================== */}
      {/* SECTION 1: OVERVIEW & PATCH                                         */}
      {/* =================================================================== */}
      {sectionId === 'overview' && (
        <div className="space-y-12">
          {/* Ranks & XP Table */}
          <section id="ranks-table" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold atlas-text">
                  Tabel Rank &amp; XP Multiplier
                </h2>
                <p className="text-sm atlas-text-2 mt-0.5">
                  Pilih rank aktif save kamu agar filter bahan di Mode PLAY Lab menyesuaikan otomatis.
                </p>
              </div>
              <span className="text-xs font-mono atlas-muted">
                {filteredRanks.length} / {RANK_TIERS.length} Rank
              </span>
            </div>

            {/* Mobile Stacked Cards */}
            <div className="md:hidden space-y-3">
              {ranksPager.pageItems.map((r) => {
                const isCurrent = profile.currentRankId === r.id;
                return (
                  <div
                    key={r.id}
                    className={`atlas-surface rounded-xl p-4 space-y-3 ${
                      isCurrent ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]' : ''
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs atlas-muted tabular-nums">
                            #{String(r.order).padStart(2, '0')}
                          </span>
                          <h3 className="font-display font-bold text-base atlas-text">
                            {r.name}
                          </h3>
                          <span className="text-[11px] font-mono atlas-muted">
                            Tier {r.tiers}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1 text-xs font-mono tabular-nums flex-wrap">
                          <span className="atlas-text-2">{r.xpRange}</span>
                          <span className="font-semibold text-[var(--profit)]">
                            Spend {r.spendMultiplier}
                          </span>
                        </div>
                      </div>
                    </div>

                    <ul className="space-y-1.5 text-xs sm:text-[13px] atlas-text-2 border-t border-[var(--border-hairline)] pt-2.5">
                      {r.unlocks.map((u) => (
                        <li key={u} className="leading-snug flex items-start gap-2">
                          <span className="atlas-muted shrink-0">·</span>
                          <span>{u}</span>
                        </li>
                      ))}
                    </ul>

                    {isCurrent ? (
                      <div className="w-full inline-flex items-center justify-center gap-1.5 px-3 min-h-[40px] rounded-lg atlas-pill-accent text-xs font-semibold">
                        <Check className="w-3.5 h-3.5" strokeWidth={2} />
                        <span>Rank Saya Saat Ini</span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setCurrentRank(r.id)}
                        className="w-full inline-flex items-center justify-center px-3 min-h-[40px] rounded-lg atlas-subtle hover:border-[var(--accent-border)] hover:text-[var(--accent)] text-xs font-semibold atlas-text-2 transition"
                      >
                        Set sebagai Rank Saya
                      </button>
                    )}
                  </div>
                );
              })}
              {filteredRanks.length === 0 && (
                <div className="atlas-surface rounded-xl py-8 text-center text-sm atlas-muted">
                  Tidak ada rank yang cocok dengan filter &ldquo;{query}&rdquo;.
                </div>
              )}
            </div>

            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Rank</th>
                      <th className="py-3 px-4 font-semibold">Rentang XP</th>
                      <th className="py-3 px-4 font-semibold">Spend Mult</th>
                      <th className="py-3 px-4 font-semibold">Unlock Utama</th>
                      <th className="py-3 px-4 font-semibold text-right">Status Save</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {ranksPager.pageItems.map((r) => {
                      const isCurrent = profile.currentRankId === r.id;
                      return (
                        <tr
                          key={r.id}
                          className={isCurrent ? 'bg-[var(--accent-soft)]' : 'hover:bg-[var(--bg-subtle)] transition'}
                        >
                          <td className="py-3.5 px-4 font-mono text-xs atlas-muted tabular-nums align-top">
                            {String(r.order).padStart(2, '0')}
                          </td>
                          <td className="py-3.5 px-4 align-top whitespace-nowrap">
                            <div className="font-display font-bold atlas-text">{r.name}</div>
                            <div className="text-xs font-mono atlas-muted mt-0.5">Tier {r.tiers}</div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs atlas-text-2 tabular-nums align-top whitespace-nowrap">
                            {r.xpRange}
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs font-semibold text-[var(--profit)] tabular-nums align-top whitespace-nowrap">
                            {r.spendMultiplier}
                          </td>
                          <td className="py-3.5 px-4 align-top">
                            <ul className="space-y-1 text-xs sm:text-[13px] atlas-text-2">
                              {r.unlocks.map((u) => (
                                <li key={u} className="leading-snug">
                                  · {u}
                                </li>
                              ))}
                            </ul>
                          </td>
                          <td className="py-3.5 px-4 align-top text-right whitespace-nowrap">
                            {isCurrent ? (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 min-h-[38px] rounded-lg atlas-pill-accent text-xs font-semibold">
                                <Check className="w-3.5 h-3.5" strokeWidth={2} />
                                <span>Rank Saya</span>
                              </span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setCurrentRank(r.id)}
                                className="inline-flex items-center px-3 py-1.5 min-h-[38px] rounded-lg atlas-subtle hover:border-[var(--accent-border)] hover:text-[var(--accent)] text-xs font-semibold atlas-text-2 transition"
                              >
                                Set sebagai Rank Saya
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                    {filteredRanks.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada rank yang cocok dengan filter &ldquo;{query}&rdquo;.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination
              page={ranksPager.page}
              totalPages={ranksPager.totalPages}
              totalItems={ranksPager.totalItems}
              pageSize={ranksPager.pageSize}
              startIndex={ranksPager.startIndex}
              endIndex={ranksPager.endIndex}
              onPageChange={ranksPager.setPage}
              itemLabel="rank"
              scrollToId="ranks-table"
            />
          </section>

          {/* Patch Timeline */}
          <section id="patch-timeline" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold atlas-text">
                  Early Access Patch Timeline (v0.3 → v0.4.7)
                </h2>
                <p className="text-sm atlas-text-2 mt-0.5">
                  Perkembangan fitur utama Schedule I sejak peluncuran Early Access hingga update Special Customers.
                </p>
              </div>
              <span className="text-xs font-mono atlas-muted">
                {filteredPatches.length} Rilis
              </span>
            </div>

            <div className="relative pl-5 sm:pl-6 border-l border-[var(--border-hairline)] space-y-6">
              {filteredPatches.map((patch, idx) => {
                const isLatest = patch.version === 'v0.4.7';
                return (
                  <article key={patch.version} className="relative">
                    <span
                      className={`absolute -left-[25px] sm:-left-[29px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[var(--bg-canvas)] ${
                        isLatest ? 'bg-[var(--accent)]' : 'bg-[var(--border-strong)]'
                      }`}
                    />
                    <div
                      className={`atlas-surface rounded-xl p-5 ${
                        isLatest ? 'border-[var(--accent-border)]' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className={`px-2 py-0.5 rounded font-mono text-xs font-bold ${
                              isLatest ? 'atlas-pill-accent' : 'atlas-subtle atlas-text'
                            }`}
                          >
                            {patch.version}
                          </span>
                          <h3 className="font-display text-base font-bold atlas-text">
                            {patch.title}
                          </h3>
                          {isLatest && (
                            <span className="inline-flex items-center gap-1 text-[11px] font-mono font-semibold text-[var(--accent)]">
                              <Sparkles className="w-3 h-3" strokeWidth={1.75} />
                              <span>Terbaru</span>
                            </span>
                          )}
                        </div>
                        <span className="text-xs font-mono atlas-muted">
                          {patch.date} · #{idx + 1}
                        </span>
                      </div>
                      <ul className="space-y-1.5 text-sm atlas-text-2">
                        {patch.highlights.map((h) => (
                          <li key={h} className="leading-relaxed">
                            — {h}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                );
              })}
              {filteredPatches.length === 0 && (
                <p className="text-sm atlas-muted py-4">
                  Tidak ada patch yang cocok dengan filter &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 2: PRODUK & MIXING                                          */}
      {/* =================================================================== */}
      {sectionId === 'substances' && (
        <div className="space-y-12">
          {/* 7 Base Products */}
          <section id="base-products" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">Produk Dasar</h2>
              <span className="text-xs font-mono atlas-muted">{filteredProducts.length} / {BASE_PRODUCTS.length}</span>
            </div>

            {/* Mobile Product List */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
              {filteredProducts.map((p) => {
                const catMeta = CATEGORY_META[p.category];
                const initEff = p.initialEffect ? EFFECTS[p.initialEffect] : null;
                return (
                  <Link
                    key={p.slug}
                    to={`/atlas/products/${p.slug}`}
                    className="block p-4 space-y-2 hover:bg-[var(--bg-subtle)] transition"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-3 min-w-0">
                        <AssetImage slug={p.slug} label={p.name} boxClass="w-9 h-9 rounded-lg text-[11px]" />
                        <div className="min-w-0">
                          <div className="font-display font-bold text-sm atlas-text">{p.name}</div>
                          <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${catMeta.pillClass}`}>
                              {catMeta.shortLabel}
                            </span>
                            <span className="text-[11px] atlas-muted">{p.unlockRank}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right shrink-0 font-mono tabular-nums">
                        <div className="text-sm font-bold text-[var(--profit)]">${p.basePrice}</div>
                        <div className="text-[11px] atlas-muted">Modal ${p.defaultProdCost}</div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs gap-2 flex-wrap">
                      <span className="atlas-text-2">
                        Efek:{' '}
                        <strong className={initEff ? 'text-[var(--accent)]' : 'atlas-muted'}>
                          {initEff ? `${initEff.name} (+${Math.round(initEff.mult * 100)}%)` : 'Netral'}
                        </strong>
                      </span>
                      <span className="atlas-muted">Adiksi: {p.addictiveness}</span>
                    </div>
                  </Link>
                );
              })}
              {filteredProducts.length === 0 && (
                <div className="py-8 text-center text-sm atlas-muted">Tidak ada produk yang cocok.</div>
              )}
            </div>

            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[680px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Produk</th>
                      <th className="py-3 px-4 font-semibold">Kategori</th>
                      <th className="py-3 px-4 font-semibold">Harga Dasar</th>
                      <th className="py-3 px-4 font-semibold">Modal / Unit</th>
                      <th className="py-3 px-4 font-semibold">Efek Bawaan</th>
                      <th className="py-3 px-4 font-semibold">Adiksi</th>
                      <th className="py-3 px-4 font-semibold">Unlock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredProducts.map((p) => {
                      const catMeta = CATEGORY_META[p.category];
                      const initEff = p.initialEffect ? EFFECTS[p.initialEffect] : null;
                      return (
                        <tr key={p.slug} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3 px-4">
                            <Link
                              to={`/atlas/products/${p.slug}`}
                              className="inline-flex items-center gap-3 group"
                            >
                              <AssetImage slug={p.slug} label={p.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                              <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                                {p.name}
                              </span>
                            </Link>
                          </td>
                          <td className="py-3 px-4">
                            <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${catMeta.pillClass}`}>
                              {catMeta.shortLabel}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold text-[var(--profit)] tabular-nums">
                            ${p.basePrice}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs atlas-text-2 tabular-nums">
                            ${p.defaultProdCost} <span className="atlas-muted">({p.batchSize}/batch)</span>
                          </td>
                          <td className="py-3 px-4">
                            {initEff ? (
                              <Link
                                to={`/atlas/effects/${initEff.slug}`}
                                className="text-xs font-medium text-[var(--accent)] hover:underline"
                              >
                                {initEff.name} (+{Math.round(initEff.mult * 100)}%)
                              </Link>
                            ) : (
                              <span className="text-xs atlas-muted">—</span>
                            )}
                          </td>
                          <td className="py-3 px-4 text-xs atlas-text-2">{p.addictiveness}</td>
                          <td className="py-3 px-4 text-xs atlas-muted">{p.unlockRank}</td>
                        </tr>
                      );
                    })}
                    {filteredProducts.length === 0 && (
                      <tr>
                        <td colSpan={7} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada produk yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 16 Gas-Mart Ingredients */}
          <section id="ingredients" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">Bahan Mixing Gas-Mart</h2>
              <span className="text-xs font-mono atlas-muted">{filteredIngredients.length} / {INGREDIENTS.length}</span>
            </div>

            {/* Mobile Ingredient List */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
              {ingredientsPager.pageItems.map((ing) => {
                const baseEff = EFFECTS[ing.baseEffect];
                const reactCount = Object.keys(ing.reactions).length;
                return (
                  <Link
                    key={ing.slug}
                    to={`/atlas/ingredients/${ing.slug}`}
                    className="flex items-center justify-between gap-3 p-3.5 hover:bg-[var(--bg-subtle)] transition"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <AssetImage slug={ing.slug} label={ing.name} boxClass="w-9 h-9 rounded-lg text-[11px]" />
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm atlas-text">{ing.name}</div>
                        <div className="text-xs atlas-text-2 truncate">
                          {baseEff ? `${baseEff.name} (+${Math.round(baseEff.mult * 100)}%)` : ing.baseEffect}
                        </div>
                        <div className="text-[11px] atlas-muted font-mono">
                          {reactCount} reaksi · {ing.unlockRankLabel}
                        </div>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-bold atlas-text tabular-nums shrink-0">
                      ${ing.cost}
                    </span>
                  </Link>
                );
              })}
              {filteredIngredients.length === 0 && (
                <div className="py-8 text-center text-sm atlas-muted">Tidak ada bahan yang cocok.</div>
              )}
            </div>

            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[620px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Bahan</th>
                      <th className="py-3 px-4 font-semibold">Harga</th>
                      <th className="py-3 px-4 font-semibold">Efek Dasar</th>
                      <th className="py-3 px-4 font-semibold">Jalur Mutasi</th>
                      <th className="py-3 px-4 font-semibold">Unlock Rank</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {ingredientsPager.pageItems.map((ing) => {
                      const baseEff = EFFECTS[ing.baseEffect];
                      const reactCount = Object.keys(ing.reactions).length;
                      return (
                        <tr key={ing.slug} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3 px-4">
                            <Link
                              to={`/atlas/ingredients/${ing.slug}`}
                              className="inline-flex items-center gap-3 group"
                            >
                              <AssetImage slug={ing.slug} label={ing.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                              <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                                {ing.name}
                              </span>
                            </Link>
                          </td>
                          <td className="py-3 px-4 font-mono font-semibold atlas-text tabular-nums">
                            ${ing.cost}
                          </td>
                          <td className="py-3 px-4">
                            {baseEff ? (
                              <Link
                                to={`/atlas/effects/${baseEff.slug}`}
                                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)] hover:underline"
                              >
                                <span>{baseEff.name}</span>
                                <span className="font-mono atlas-muted">
                                  (+{Math.round(baseEff.mult * 100)}%)
                                </span>
                              </Link>
                            ) : (
                              <span className="text-xs atlas-text-2">{ing.baseEffect}</span>
                            )}
                          </td>
                          <td className="py-3 px-4 font-mono text-xs atlas-text-2 tabular-nums">
                            {reactCount} reaksi
                          </td>
                          <td className="py-3 px-4 text-xs atlas-muted">{ing.unlockRankLabel}</td>
                        </tr>
                      );
                    })}
                    {filteredIngredients.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada bahan yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination
              page={ingredientsPager.page}
              totalPages={ingredientsPager.totalPages}
              totalItems={ingredientsPager.totalItems}
              pageSize={ingredientsPager.pageSize}
              startIndex={ingredientsPager.startIndex}
              endIndex={ingredientsPager.endIndex}
              onPageChange={ingredientsPager.setPage}
              itemLabel="bahan"
              scrollToId="ingredients"
            />
          </section>

          {/* 35 Effects Filterable Table */}
          <section id="effects" className="scroll-mt-24 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-bold atlas-text">
                  Daftar 35 Efek &amp; Pengali Harga
                </h2>
                <p className="text-xs sm:text-sm atlas-text-2 mt-0.5">
                  Klik efek apa saja untuk melihat seluruh jalur mutasi (reverse lookup) menuju efek tersebut.
                </p>
              </div>

              <div className="flex items-center gap-1.5 flex-wrap">
                <Filter className="w-3.5 h-3.5 atlas-muted mr-0.5" strokeWidth={1.75} />
                {(['Semua', 'Sultan', 'Menengah', 'Dasar', 'Zonk'] as const).map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setEffectTierFilter(tier)}
                    className={`px-2.5 py-1 min-h-[34px] rounded-lg text-xs font-semibold transition border ${
                      effectTierFilter === tier
                        ? 'atlas-pill-accent'
                        : 'atlas-subtle border-[var(--border-hairline)] atlas-text-2 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Effects List */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
              {effectsPager.pageItems.map((e) => (
                <Link
                  key={e.slug}
                  to={`/atlas/effects/${e.slug}`}
                  className="block p-4 space-y-1.5 hover:bg-[var(--bg-subtle)] transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 font-display font-bold text-sm atlas-text min-w-0">
                      <span className="truncate">{e.name}</span>
                      {e.danger && (
                        <AlertTriangle className="w-3.5 h-3.5 text-[var(--danger)] shrink-0" strokeWidth={2} />
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className={`font-mono text-xs font-bold tabular-nums ${e.mult > 0 ? 'text-[var(--profit)]' : 'text-[var(--danger)]'}`}>
                        +{Math.round(e.mult * 100)}%
                      </span>
                      <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold ${tierPillClass(e.tier)}`}>
                        {e.tier}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs atlas-text-2 leading-relaxed">{e.desc}</p>
                </Link>
              ))}
              {filteredEffects.length === 0 && (
                <div className="py-8 text-center text-sm atlas-muted">Tidak ada efek yang cocok.</div>
              )}
            </div>

            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[620px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Efek</th>
                      <th className="py-3 px-4 font-semibold">Pengali</th>
                      <th className="py-3 px-4 font-semibold">Tier</th>
                      <th className="py-3 px-4 font-semibold">Deskripsi</th>
                      <th className="py-3 px-4 font-semibold text-right">Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {effectsPager.pageItems.map((e) => (
                      <tr key={e.slug} className="hover:bg-[var(--bg-subtle)] transition">
                        <td className="py-3 px-4 whitespace-nowrap">
                          <Link
                            to={`/atlas/effects/${e.slug}`}
                            className="inline-flex items-center gap-2 font-semibold atlas-text hover:text-[var(--accent)] transition"
                          >
                            <span>{e.name}</span>
                            {e.danger && (
                              <AlertTriangle
                                className="w-3.5 h-3.5 text-[var(--danger)]"
                                strokeWidth={2}
                                aria-label="Efek berbahaya"
                              />
                            )}
                          </Link>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-bold tabular-nums whitespace-nowrap">
                          <span className={e.mult > 0 ? 'text-[var(--profit)]' : 'text-[var(--danger)]'}>
                            +{Math.round(e.mult * 100)}%
                          </span>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${tierPillClass(e.tier)}`}>
                            {e.tier}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-xs sm:text-sm atlas-text-2">{e.desc}</td>
                        <td className="py-3 px-4 text-right whitespace-nowrap">
                          <Link
                            to={`/atlas/effects/${e.slug}`}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--accent)] hover:underline"
                          >
                            <span>Resep</span>
                            <ArrowRight className="w-3 h-3" strokeWidth={1.75} />
                          </Link>
                        </td>
                      </tr>
                    ))}
                    {filteredEffects.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada efek yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            <Pagination
              page={effectsPager.page}
              totalPages={effectsPager.totalPages}
              totalItems={effectsPager.totalItems}
              pageSize={effectsPager.pageSize}
              startIndex={effectsPager.startIndex}
              endIndex={effectsPager.endIndex}
              onPageChange={effectsPager.setPage}
              itemLabel="efek"
              scrollToId="effects"
            />
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 3: ALAT, KENDARAAN & SENJATA                                */}
      {/* =================================================================== */}
      {sectionId === 'equipment' && (
        <div className="space-y-10">
          {/* Sub-filter pills */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {(['Semua', ...EQUIPMENT_GROUPS, 'Kendaraan', 'Senjata'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setEquipFilter(tab)}
                className={`px-3 py-1.5 min-h-[38px] rounded-lg text-xs font-semibold transition border ${
                  equipFilter === tab
                    ? 'atlas-pill-accent'
                    : 'atlas-subtle border-[var(--border-hairline)] atlas-text-2 hover:text-[var(--text-primary)]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Equipment Groups */}
          <div id="equipment-list" className="scroll-mt-24 space-y-10">
            {EQUIPMENT_GROUPS.filter((g) => equipFilter === 'Semua' || equipFilter === g).map((group) => {
              const items = filteredEquipment.filter((i) => i.group === group);
              if (items.length === 0 && q) return null;
              return (
                <EquipmentGroupSection
                  key={group}
                  group={group}
                  items={items}
                  resetKey={`${sectionId}-${q}-${equipFilter}`}
                />
              );
            })}
          </div>

          {/* Vehicles Table */}
          {(equipFilter === 'Semua' || equipFilter === 'Kendaraan') && (
            <section id="vehicles" className="scroll-mt-24 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                  Kendaraan &amp; Skateboard
                </h2>
                <span className="text-xs font-mono atlas-muted">
                  {filteredVehicles.length} / {VEHICLE_ITEMS.length}
                </span>
              </div>

              {/* Mobile card list */}
              <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                {filteredVehicles.map((v) => (
                  <Link
                    key={v.slug}
                    to={`/atlas/vehicles/${v.slug}`}
                    className="block p-4 space-y-2.5 hover:bg-[var(--bg-subtle)] transition min-w-0"
                  >
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <AssetImage slug={v.slug} label={v.name} boxClass="w-9 h-9 rounded-lg text-[11px] shrink-0" />
                        <div className="min-w-0">
                          <div className="font-semibold text-sm atlas-text break-words">{v.name}</div>
                          <div className="text-xs atlas-text-2">{v.kind}</div>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold text-[var(--profit)] whitespace-nowrap tabular-nums shrink-0">
                        {v.price}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                      <span className="font-mono atlas-text tabular-nums">
                        <span className="atlas-muted">Bagasi:</span>{' '}
                        {v.slots > 0 ? `${v.slots} slot` : 'Tas Pribadi'}
                      </span>
                      <span className="atlas-text-2">
                        <span className="atlas-muted">Speed:</span> {v.speedRating}
                      </span>
                      <span className="text-[var(--accent)] font-medium">{v.shopName}</span>
                    </div>
                  </Link>
                ))}
                {filteredVehicles.length === 0 && (
                  <div className="py-8 px-4 text-center text-sm atlas-muted">
                    Tidak ada kendaraan yang cocok.
                  </div>
                )}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[640px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                        <th className="py-3 px-4 font-semibold">Kendaraan</th>
                        <th className="py-3 px-4 font-semibold">Jenis</th>
                        <th className="py-3 px-4 font-semibold">Bagasi</th>
                        <th className="py-3 px-4 font-semibold">Kecepatan</th>
                        <th className="py-3 px-4 font-semibold">Harga</th>
                        <th className="py-3 px-4 font-semibold">Toko</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                      {filteredVehicles.map((v) => (
                        <tr key={v.slug} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3 px-4">
                            <Link
                              to={`/atlas/vehicles/${v.slug}`}
                              className="inline-flex items-center gap-3 group"
                            >
                              <AssetImage slug={v.slug} label={v.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                              <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                                {v.name}
                              </span>
                            </Link>
                          </td>
                          <td className="py-3 px-4 text-xs atlas-text-2">{v.kind}</td>
                          <td className="py-3 px-4 font-mono text-xs font-semibold atlas-text tabular-nums">
                            {v.slots > 0 ? `${v.slots} slot` : 'Tas Pribadi'}
                          </td>
                          <td className="py-3 px-4 text-xs atlas-text-2">{v.speedRating}</td>
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-[var(--profit)] whitespace-nowrap tabular-nums">
                            {v.price}
                          </td>
                          <td className="py-3 px-4 text-xs whitespace-nowrap">
                            <Link
                              to={`/atlas/shops/${v.shopSlug}`}
                              className="text-[var(--accent)] hover:underline"
                            >
                              {v.shopName}
                            </Link>
                          </td>
                        </tr>
                      ))}
                      {filteredVehicles.length === 0 && (
                        <tr>
                          <td colSpan={6} className="py-8 text-center text-sm atlas-muted">
                            Tidak ada kendaraan yang cocok.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {/* Weapons Table */}
          {(equipFilter === 'Semua' || equipFilter === 'Senjata') && (
            <section id="weapons" className="scroll-mt-24 space-y-3">
              <div className="flex items-baseline justify-between gap-2">
                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text">
                  Senjata &amp; Bahan Peledak
                </h2>
                <span className="text-xs font-mono atlas-muted">
                  {filteredWeapons.length} / {WEAPON_ITEMS.length}
                </span>
              </div>

              {/* Mobile card list */}
              <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
                {filteredWeapons.map((w) => (
                  <Link
                    key={w.slug}
                    to={`/atlas/weapons/${w.slug}`}
                    className="block p-4 space-y-2.5 hover:bg-[var(--bg-subtle)] transition min-w-0"
                  >
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <AssetImage slug={w.slug} label={w.name} boxClass="w-9 h-9 rounded-lg text-[11px] shrink-0" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="font-semibold text-sm atlas-text break-words">{w.name}</span>
                            {w.patchBadge && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                                {w.patchBadge}
                              </span>
                            )}
                          </div>
                          <span className="inline-block mt-1 px-2 py-0.5 rounded text-[11px] font-mono atlas-subtle atlas-text-2">
                            {w.kind}
                          </span>
                        </div>
                      </div>
                      <span className="font-mono text-xs font-semibold atlas-text whitespace-nowrap tabular-nums shrink-0">
                        {w.price}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className="atlas-muted">{w.unlockRank}</span>
                      <span className="text-[var(--accent)] font-medium">{w.shopName}</span>
                    </div>
                  </Link>
                ))}
                {filteredWeapons.length === 0 && (
                  <div className="py-8 px-4 text-center text-sm atlas-muted">
                    Tidak ada senjata yang cocok.
                  </div>
                )}
              </div>

              {/* Desktop table */}
              <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[600px]">
                    <thead>
                      <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                        <th className="py-3 px-4 font-semibold">Senjata</th>
                        <th className="py-3 px-4 font-semibold">Tipe</th>
                        <th className="py-3 px-4 font-semibold">Harga</th>
                        <th className="py-3 px-4 font-semibold">Unlock Rank</th>
                        <th className="py-3 px-4 font-semibold">Vendor</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                      {filteredWeapons.map((w) => (
                        <tr key={w.slug} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3 px-4">
                            <Link
                              to={`/atlas/weapons/${w.slug}`}
                              className="inline-flex items-center gap-3 group"
                            >
                              <AssetImage slug={w.slug} label={w.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                                  {w.name}
                                </span>
                                {w.patchBadge && (
                                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                                    {w.patchBadge}
                                  </span>
                                )}
                              </div>
                            </Link>
                          </td>
                          <td className="py-3 px-4">
                            <span className="px-2 py-0.5 rounded text-[11px] font-mono atlas-subtle atlas-text-2">
                              {w.kind}
                            </span>
                          </td>
                          <td className="py-3 px-4 font-mono text-xs font-semibold atlas-text whitespace-nowrap tabular-nums">
                            {w.price}
                          </td>
                          <td className="py-3 px-4 text-xs atlas-muted">{w.unlockRank}</td>
                          <td className="py-3 px-4 text-xs whitespace-nowrap">
                            <Link
                              to={`/atlas/shops/${w.shopSlug}`}
                              className="text-[var(--accent)] hover:underline"
                            >
                              {w.shopName}
                            </Link>
                          </td>
                        </tr>
                      ))}
                      {filteredWeapons.length === 0 && (
                        <tr>
                          <td colSpan={5} className="py-8 text-center text-sm atlas-muted">
                            Tidak ada senjata yang cocok.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 4: HYLAND POINT & TOKO                                      */}
      {/* =================================================================== */}
      {sectionId === 'world' && (
        <div className="space-y-12">
          {/* 6 Districts */}
          <section id="districts" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">
                6 Distrik Hyland Point
              </h2>
              <span className="text-xs font-mono atlas-muted">{filteredDistricts.length} / {DISTRICTS.length}</span>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
              {filteredDistricts.map((d) => {
                const vipCount = d.npcs.filter((n) => n.isVip).length;
                return (
                  <div key={d.slug} className="p-4 space-y-2.5 min-w-0">
                    <div className="flex items-start justify-between gap-3 min-w-0">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-xs atlas-muted tabular-nums">0{d.order}</span>
                          <Link
                            to={`/atlas/districts/${d.slug}`}
                            className="font-display text-base font-bold atlas-text hover:text-[var(--accent)] transition"
                          >
                            {d.name}
                          </Link>
                        </div>
                        <p className="text-xs atlas-muted mt-1 leading-relaxed break-words">
                          {d.summary}
                        </p>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold shrink-0 ${qualityPillClass(d.minQuality)}`}
                      >
                        {d.minQuality}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs">
                      <span className="font-mono tabular-nums">
                        <span className="atlas-text font-semibold">{d.npcs.length} NPC</span>
                        <span className="atlas-muted"> · {vipCount} VIP</span>
                      </span>
                      <span className="font-mono">
                        {d.cartelThreshold === null ? (
                          <span className="text-[var(--profit)] font-semibold">Bebas Cartel</span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-[var(--danger)] font-semibold">
                            <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.75} />
                            <span>&lt; {d.cartelThreshold} Influence</span>
                          </span>
                        )}
                      </span>
                      <Link
                        to={`/atlas/dealers/${d.dealerSlug}`}
                        className="font-semibold text-[var(--accent)] hover:underline"
                      >
                        Dealer: {d.dealerName}
                      </Link>
                    </div>
                  </div>
                );
              })}
              {filteredDistricts.length === 0 && (
                <div className="py-8 px-4 text-center text-sm atlas-muted">
                  Tidak ada distrik yang cocok.
                </div>
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">#</th>
                      <th className="py-3 px-4 font-semibold">Distrik</th>
                      <th className="py-3 px-4 font-semibold">Warga &amp; VIP</th>
                      <th className="py-3 px-4 font-semibold">Min. Kualitas</th>
                      <th className="py-3 px-4 font-semibold">Ambang Cartel</th>
                      <th className="py-3 px-4 font-semibold">Dealer Wilayah</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredDistricts.map((d) => {
                      const vipCount = d.npcs.filter((n) => n.isVip).length;
                      return (
                        <tr key={d.slug} className="hover:bg-[var(--bg-subtle)] transition">
                          <td className="py-3.5 px-4 font-mono text-xs atlas-muted tabular-nums">
                            0{d.order}
                          </td>
                          <td className="py-3.5 px-4">
                            <Link
                              to={`/atlas/districts/${d.slug}`}
                              className="font-display font-bold atlas-text hover:text-[var(--accent)] transition"
                            >
                              {d.name}
                            </Link>
                            <div className="text-xs atlas-muted line-clamp-1 mt-0.5 max-w-xs">
                              {d.summary}
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs tabular-nums whitespace-nowrap">
                            <span className="atlas-text font-semibold">{d.npcs.length} NPC</span>
                            <span className="atlas-muted"> · {vipCount} VIP</span>
                          </td>
                          <td className="py-3.5 px-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${qualityPillClass(d.minQuality)}`}
                            >
                              {d.minQuality}
                            </span>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs whitespace-nowrap">
                            {d.cartelThreshold === null ? (
                              <span className="text-[var(--profit)] font-semibold">Bebas Cartel</span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[var(--danger)] font-semibold">
                                <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.75} />
                                <span>&lt; {d.cartelThreshold} Influence</span>
                              </span>
                            )}
                          </td>
                          <td className="py-3.5 px-4 text-xs whitespace-nowrap">
                            <Link
                              to={`/atlas/dealers/${d.dealerSlug}`}
                              className="font-semibold text-[var(--accent)] hover:underline"
                            >
                              {d.dealerName}
                            </Link>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredDistricts.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada distrik yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 7 Properties */}
          <section id="properties" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">Properti &amp; Pabrik</h2>
              <span className="text-xs font-mono atlas-muted">{filteredProperties.length} / {PROPERTIES.length}</span>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
              {filteredProperties.map((p) => (
                <div key={p.slug} className="p-4 space-y-2.5 min-w-0">
                  <div className="flex items-start justify-between gap-3 min-w-0">
                    <Link
                      to={`/atlas/properties/${p.slug}`}
                      className="flex items-center gap-3 min-w-0 group"
                    >
                      <AssetImage slug={p.slug} label={p.name} boxClass="w-9 h-9 rounded-lg text-[11px] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-sm atlas-text group-hover:text-[var(--accent)] transition break-words">
                          {p.name}
                        </div>
                        <div className="text-xs text-[var(--accent)]">{p.districtName}</div>
                      </div>
                    </Link>
                    <div className="text-right shrink-0">
                      <div className="font-mono text-xs font-semibold atlas-text tabular-nums">{p.price}</div>
                      <div className="text-[11px] atlas-muted">{p.payment}</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
                    <span className="font-mono atlas-text tabular-nums">{p.maxStaff} staf</span>
                    <span className="font-mono atlas-text-2 tabular-nums">{p.loadingBays} bay</span>
                    <span className="atlas-muted">{p.unlockRank}</span>
                  </div>
                </div>
              ))}
              {filteredProperties.length === 0 && (
                <div className="py-8 px-4 text-center text-sm atlas-muted">
                  Tidak ada properti yang cocok.
                </div>
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Properti</th>
                      <th className="py-3 px-4 font-semibold">Distrik</th>
                      <th className="py-3 px-4 font-semibold">Harga</th>
                      <th className="py-3 px-4 font-semibold">Max Staf</th>
                      <th className="py-3 px-4 font-semibold">Loading Bay</th>
                      <th className="py-3 px-4 font-semibold">Unlock</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredProperties.map((p) => (
                      <tr key={p.slug} className="hover:bg-[var(--bg-subtle)] transition">
                        <td className="py-3 px-4">
                          <Link
                            to={`/atlas/properties/${p.slug}`}
                            className="inline-flex items-center gap-3 group"
                          >
                            <AssetImage slug={p.slug} label={p.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                            <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                              {p.name}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <Link
                            to={`/atlas/districts/${p.districtSlug}`}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {p.districtName}
                          </Link>
                        </td>
                        <td className="py-3 px-4 whitespace-nowrap">
                          <div className="font-mono text-xs font-semibold atlas-text tabular-nums">{p.price}</div>
                          <div className="text-[11px] atlas-muted">{p.payment}</div>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs atlas-text tabular-nums">
                          {p.maxStaff} staf
                        </td>
                        <td className="py-3 px-4 font-mono text-xs atlas-text-2 tabular-nums">
                          {p.loadingBays} bay
                        </td>
                        <td className="py-3 px-4 text-xs atlas-muted">{p.unlockRank}</td>
                      </tr>
                    ))}
                    {filteredProperties.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada properti yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 5 Laundering Businesses */}
          <section id="businesses" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h2 className="font-display text-xl font-bold atlas-text">
                  Bisnis Pencucian Uang (Laundering)
                </h2>
                <p className="text-xs sm:text-sm atlas-text-2 mt-0.5">
                  Konversi uang tunai menjadi saldo Bank bersih setiap 24 jam in-game (total ${totalLaunderingDaily.toLocaleString('en-US')}/hari di v0.4.7).
                </p>
              </div>
              <span className="text-xs font-mono atlas-muted">
                {filteredBusinesses.length} / {LAUNDERING_BUSINESSES.length}
              </span>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
              {filteredBusinesses.map((b) => (
                <div key={b.slug} className="p-4 space-y-2 min-w-0">
                  <div className="flex items-start justify-between gap-3 min-w-0">
                    <div className="min-w-0">
                      <Link
                        to={`/atlas/businesses/${b.slug}`}
                        className="inline-flex items-center gap-1.5 flex-wrap font-semibold text-sm atlas-text hover:text-[var(--accent)] transition"
                      >
                        <span>{b.name}</span>
                        {b.patchBadge && (
                          <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                            {b.patchBadge}
                          </span>
                        )}
                      </Link>
                      <div className="mt-0.5">
                        <Link
                          to={`/atlas/districts/${b.districtSlug}`}
                          className="text-xs text-[var(--accent)] hover:underline"
                        >
                          {b.districtName}
                        </Link>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-bold text-[var(--profit)] whitespace-nowrap tabular-nums shrink-0">
                      ${b.dailyLimit.toLocaleString('en-US')} / hari
                    </span>
                  </div>
                  <div className="text-xs font-mono atlas-muted tabular-nums">
                    Harga Beli (Bank): <span className="atlas-text">${b.price.toLocaleString('en-US')}</span>
                  </div>
                </div>
              ))}
              <div className="p-4 bg-[var(--bg-subtle)] flex items-center justify-between gap-3 text-xs font-mono">
                <span className="font-semibold atlas-text-2">Total Kapasitas (v0.4.7)</span>
                <span className="font-bold text-[var(--profit)] whitespace-nowrap tabular-nums">
                  ${totalLaunderingDaily.toLocaleString('en-US')} / hari
                </span>
              </div>
            </div>

            {/* Desktop table */}
            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[560px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Bisnis</th>
                      <th className="py-3 px-4 font-semibold">Distrik</th>
                      <th className="py-3 px-4 font-semibold">Harga Beli (Bank)</th>
                      <th className="py-3 px-4 font-semibold">Kapasitas / Hari</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredBusinesses.map((b) => (
                      <tr key={b.slug} className="hover:bg-[var(--bg-subtle)] transition">
                        <td className="py-3 px-4">
                          <Link
                            to={`/atlas/businesses/${b.slug}`}
                            className="inline-flex items-center gap-2 font-semibold atlas-text hover:text-[var(--accent)] transition"
                          >
                            <span>{b.name}</span>
                            {b.patchBadge && (
                              <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold atlas-pill-accent">
                                {b.patchBadge}
                              </span>
                            )}
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <Link
                            to={`/atlas/districts/${b.districtSlug}`}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {b.districtName}
                          </Link>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs atlas-text tabular-nums">
                          ${b.price.toLocaleString('en-US')}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-bold text-[var(--profit)] tabular-nums">
                          ${b.dailyLimit.toLocaleString('en-US')} / hari
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot>
                    <tr className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-xs font-mono">
                      <td colSpan={3} className="py-3 px-4 font-semibold atlas-text-2">
                        Total Kapasitas 5 Bisnis (v0.4.7)
                      </td>
                      <td className="py-3 px-4 font-bold text-[var(--profit)] tabular-nums">
                        ${totalLaunderingDaily.toLocaleString('en-US')} / hari
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          </section>

          {/* 10 Shops Directory */}
          <section id="shops" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">Direktori 10 Toko</h2>
              <span className="text-xs font-mono atlas-muted">{filteredShops.length} / {SHOPS.length}</span>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
              {filteredShops.map((s) => (
                <Link
                  key={s.slug}
                  to={`/atlas/shops/${s.slug}`}
                  className="block p-4 space-y-2 hover:bg-[var(--bg-subtle)] transition min-w-0"
                >
                  <div className="flex items-start justify-between gap-3 min-w-0">
                    <div className="min-w-0">
                      <div className="font-semibold text-sm atlas-text break-words">{s.name}</div>
                      <div className="text-xs atlas-muted mt-0.5 break-words">{s.owner}</div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold shrink-0 ${paymentPillClass(s.payment)}`}
                    >
                      {s.payment}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 atlas-text-2">
                      <span>{s.districtName}</span>
                      <span className="font-mono atlas-muted">{s.hours}</span>
                    </div>
                    <span className="font-mono text-[var(--accent)] font-semibold whitespace-nowrap">
                      {s.inventory.length} item →
                    </span>
                  </div>
                </Link>
              ))}
              {filteredShops.length === 0 && (
                <div className="py-8 px-4 text-center text-sm atlas-muted">
                  Tidak ada toko yang cocok.
                </div>
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[660px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Nama Toko</th>
                      <th className="py-3 px-4 font-semibold">Distrik</th>
                      <th className="py-3 px-4 font-semibold">Jam Buka</th>
                      <th className="py-3 px-4 font-semibold">Pembayaran</th>
                      <th className="py-3 px-4 font-semibold text-right">Katalog</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredShops.map((s) => (
                      <tr key={s.slug} className="hover:bg-[var(--bg-subtle)] transition">
                        <td className="py-3.5 px-4">
                          <Link
                            to={`/atlas/shops/${s.slug}`}
                            className="font-semibold atlas-text hover:text-[var(--accent)] transition"
                          >
                            {s.name}
                          </Link>
                          <div className="text-xs atlas-muted mt-0.5">{s.owner}</div>
                        </td>
                        <td className="py-3.5 px-4 text-xs atlas-text-2 whitespace-nowrap">
                          {s.districtName}
                        </td>
                        <td className="py-3.5 px-4 font-mono text-xs atlas-text-2 whitespace-nowrap">
                          {s.hours}
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${paymentPillClass(s.payment)}`}
                          >
                            {s.payment}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono text-xs whitespace-nowrap">
                          <Link
                            to={`/atlas/shops/${s.slug}`}
                            className="text-[var(--accent)] hover:underline font-semibold"
                          >
                            {s.inventory.length} item →
                          </Link>
                        </td>
                      </tr>
                    ))}
                    {filteredShops.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada toko yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 5: FAKSI & KARAKTER                                         */}
      {/* =================================================================== */}
      {sectionId === 'people' && (
        <div className="space-y-12">
          {/* 4 Suppliers */}
          <section id="suppliers" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">
                4 Supplier Dead Drop
              </h2>
              <span className="text-xs font-mono atlas-muted">{filteredSuppliers.length} / {SUPPLIERS.length}</span>
            </div>

            <div className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
              {filteredSuppliers.map((sup) => (
                <Link
                  key={sup.slug}
                  to={`/atlas/suppliers/${sup.slug}`}
                  className="group p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[var(--bg-subtle)] transition"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <AssetImage slug={sup.slug} label={sup.name} boxClass="w-10 h-10 rounded-xl text-xs" />
                    <div className="min-w-0">
                      <h3 className="font-display text-base font-bold atlas-text group-hover:text-[var(--accent)] transition">
                        {sup.name}
                      </h3>
                      <p className="text-xs sm:text-sm atlas-text-2 mt-0.5">{sup.specialty}</p>
                      <p className="text-xs atlas-muted mt-1.5">
                        <span className="font-semibold atlas-text-2">Dead Drop:</span> {sup.deadDropLocation}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 atlas-muted group-hover:text-[var(--accent)] shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                </Link>
              ))}
              {filteredSuppliers.length === 0 && (
                <div className="p-8 text-center text-sm atlas-muted">Tidak ada supplier yang cocok.</div>
              )}
            </div>
          </section>

          {/* 6 Dealers */}
          <section id="dealers" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">
                6 Dealer Distrik
              </h2>
              <span className="text-xs font-mono atlas-muted">{filteredDealers.length} / {DEALERS.length}</span>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
              {filteredDealers.map((d) => (
                <div key={d.slug} className="p-4 space-y-2.5 min-w-0">
                  <div className="flex items-start justify-between gap-3 min-w-0">
                    <Link
                      to={`/atlas/dealers/${d.slug}`}
                      className="flex items-center gap-3 min-w-0 group"
                    >
                      <AssetImage slug={d.slug} label={d.name} boxClass="w-9 h-9 rounded-lg text-[11px] shrink-0" />
                      <div className="min-w-0">
                        <div className="font-semibold text-sm atlas-text group-hover:text-[var(--accent)] transition break-words">
                          {d.name}
                        </div>
                        <div className="text-xs text-[var(--accent)]">{d.districtName}</div>
                      </div>
                    </Link>
                    <span className="font-mono text-xs font-semibold atlas-text whitespace-nowrap tabular-nums shrink-0">
                      {d.unlockCost}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="atlas-text-2 break-words min-w-0">{d.baseLocation}</span>
                    <span className="font-mono atlas-muted tabular-nums shrink-0">Komisi {d.cutPercent}%</span>
                  </div>
                </div>
              ))}
              {filteredDealers.length === 0 && (
                <div className="py-8 px-4 text-center text-sm atlas-muted">
                  Tidak ada dealer yang cocok.
                </div>
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[640px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Dealer</th>
                      <th className="py-3 px-4 font-semibold">Distrik</th>
                      <th className="py-3 px-4 font-semibold">Biaya Buka</th>
                      <th className="py-3 px-4 font-semibold">Markas</th>
                      <th className="py-3 px-4 font-semibold">Komisi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredDealers.map((d) => (
                      <tr key={d.slug} className="hover:bg-[var(--bg-subtle)] transition">
                        <td className="py-3 px-4">
                          <Link
                            to={`/atlas/dealers/${d.slug}`}
                            className="inline-flex items-center gap-3 group"
                          >
                            <AssetImage slug={d.slug} label={d.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                            <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                              {d.name}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3 px-4 text-xs">
                          <Link
                            to={`/atlas/districts/${d.districtSlug}`}
                            className="text-[var(--accent)] hover:underline"
                          >
                            {d.districtName}
                          </Link>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold atlas-text tabular-nums">
                          {d.unlockCost}
                        </td>
                        <td className="py-3 px-4 text-xs atlas-text-2">{d.baseLocation}</td>
                        <td className="py-3 px-4 font-mono text-xs atlas-muted tabular-nums">
                          {d.cutPercent}%
                        </td>
                      </tr>
                    ))}
                    {filteredDealers.length === 0 && (
                      <tr>
                        <td colSpan={5} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada dealer yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4 Employees */}
          <section id="employees" className="scroll-mt-24 space-y-4">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="font-display text-xl font-bold atlas-text">
                4 Tipe Karyawan Pabrik
              </h2>
              <span className="text-xs font-mono atlas-muted">{filteredEmployees.length} / {EMPLOYEES.length}</span>
            </div>

            {/* Mobile card list */}
            <div className="md:hidden atlas-surface rounded-xl divide-y divide-[var(--border-hairline)] overflow-hidden">
              {filteredEmployees.map((emp) => (
                <Link
                  key={emp.slug}
                  to={`/atlas/employees/${emp.slug}`}
                  className="block p-4 space-y-2.5 hover:bg-[var(--bg-subtle)] transition min-w-0"
                >
                  <div className="flex items-start justify-between gap-3 min-w-0">
                    <div className="flex items-center gap-3 min-w-0">
                      <AssetImage slug={emp.slug} label={emp.name} boxClass="w-9 h-9 rounded-lg text-[11px] shrink-0" />
                      <span className="font-semibold text-sm atlas-text break-words">{emp.name}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[var(--accent)] whitespace-nowrap tabular-nums shrink-0">
                      {emp.dailyWage}
                    </span>
                  </div>
                  <div className="text-xs atlas-text-2 break-words">{emp.capacity}</div>
                  <div className="text-xs font-mono atlas-muted tabular-nums">
                    Biaya Rekrut: <span className="atlas-text">{emp.hireCost}</span>
                  </div>
                </Link>
              ))}
              {filteredEmployees.length === 0 && (
                <div className="py-8 px-4 text-center text-sm atlas-muted">
                  Tidak ada tipe karyawan yang cocok.
                </div>
              )}
            </div>

            {/* Desktop table */}
            <div className="hidden md:block atlas-surface rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[11px] font-mono uppercase tracking-wider atlas-muted">
                      <th className="py-3 px-4 font-semibold">Peran</th>
                      <th className="py-3 px-4 font-semibold">Biaya Rekrut</th>
                      <th className="py-3 px-4 font-semibold">Gaji Harian</th>
                      <th className="py-3 px-4 font-semibold">Kapasitas Kerja</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--border-hairline)] text-sm">
                    {filteredEmployees.map((emp) => (
                      <tr key={emp.slug} className="hover:bg-[var(--bg-subtle)] transition">
                        <td className="py-3 px-4">
                          <Link
                            to={`/atlas/employees/${emp.slug}`}
                            className="inline-flex items-center gap-3 group"
                          >
                            <AssetImage slug={emp.slug} label={emp.name} boxClass="w-8 h-8 rounded-lg text-[11px]" />
                            <span className="font-semibold atlas-text group-hover:text-[var(--accent)] transition">
                              {emp.name}
                            </span>
                          </Link>
                        </td>
                        <td className="py-3 px-4 font-mono text-xs atlas-text tabular-nums">
                          {emp.hireCost}
                        </td>
                        <td className="py-3 px-4 font-mono text-xs font-semibold text-[var(--accent)] tabular-nums">
                          {emp.dailyWage}
                        </td>
                        <td className="py-3 px-4 text-xs sm:text-sm atlas-text-2">{emp.capacity}</td>
                      </tr>
                    ))}
                    {filteredEmployees.length === 0 && (
                      <tr>
                        <td colSpan={4} className="py-8 text-center text-sm atlas-muted">
                          Tidak ada tipe karyawan yang cocok.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 4 Special Customer Groups (v0.4.7) */}
          <section id="special-customers" className="scroll-mt-24 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div className="flex items-center gap-2.5 flex-wrap">
                <h2 className="font-display text-xl font-bold atlas-text">
                  Special Customer Groups
                </h2>
                <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold atlas-pill-accent">
                  v0.4.7
                </span>
              </div>
              <span className="text-xs font-mono atlas-muted">
                {filteredSpecials.length} / {SPECIAL_CUSTOMER_GROUPS.length} Grup
              </span>
            </div>

            <div className="atlas-surface rounded-xl divide-y divide-[var(--border-hairline)]">
              {filteredSpecials.map((g) => (
                <Link
                  key={g.slug}
                  to={`/atlas/special-customers/${g.slug}`}
                  className="group p-4 sm:p-5 flex items-start justify-between gap-4 hover:bg-[var(--bg-subtle)] transition"
                >
                  <div className="flex items-start gap-3.5 min-w-0">
                    <AssetImage slug={g.slug} label={g.name} boxClass="w-10 h-10 rounded-xl text-xs" />
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h3 className="font-display text-base font-bold atlas-text group-hover:text-[var(--accent)] transition">
                          {g.name}
                        </h3>
                        <span className="px-2 py-0.5 rounded text-[11px] font-mono atlas-pill-profit">
                          {g.bulkVolume}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm atlas-text-2">
                        <span className="font-semibold atlas-text">Pemimpin:</span> {g.leader} ·{' '}
                        <span className="font-semibold atlas-text">Produk:</span> {g.preferredProducts.join(', ')}
                      </p>
                      <p className="text-xs atlas-muted">Lokasi: {g.meetingSpot}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className="w-4 h-4 atlas-muted group-hover:text-[var(--accent)] shrink-0 mt-1"
                    strokeWidth={1.75}
                  />
                </Link>
              ))}
              {filteredSpecials.length === 0 && (
                <div className="p-8 text-center text-sm atlas-muted">
                  Tidak ada Special Customer Group yang cocok.
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* SECTION 6: PANDUAN MEKANIK                                          */}
      {/* =================================================================== */}
      {sectionId === 'guides' && (
        <section className="space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {filteredGuides.map((g) => (
              <Link
                key={g.slug}
                to={`/atlas/guides/${g.slug}`}
                className="group atlas-surface rounded-xl p-5 sm:p-6 hover:border-[var(--accent-border)] transition block"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                  <span className="px-2.5 py-0.5 rounded text-[11px] font-mono font-semibold atlas-pill-accent">
                    {g.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono atlas-muted">
                    <Clock className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{g.readMinutes} menit baca</span>
                  </span>
                </div>

                <h2 className="font-display text-lg sm:text-xl font-bold atlas-text group-hover:text-[var(--accent)] transition">
                  {g.title}
                </h2>
                <p className="mt-1.5 text-sm sm:text-[15px] atlas-text-2 leading-relaxed">
                  {g.summary}
                </p>

                <div className="mt-4 pt-3.5 border-t border-[var(--border-hairline)] space-y-1.5">
                  <div className="text-[11px] font-mono uppercase tracking-wider atlas-muted font-semibold">
                    Ringkasan TL;DR
                  </div>
                  <ul className="space-y-1 text-xs sm:text-sm atlas-text-2">
                    {g.tldr.map((pt) => (
                      <li key={pt} className="leading-snug">
                        · {pt}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent)]">
                  <span>Baca panduan lengkap</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition" strokeWidth={1.75} />
                </div>
              </Link>
            ))}

            {filteredGuides.length === 0 && (
              <div className="atlas-surface rounded-xl p-8 text-center text-sm atlas-muted">
                Tidak ada panduan yang cocok dengan filter &ldquo;{query}&rdquo;.
              </div>
            )}
          </div>
        </section>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  Crown,
  ExternalLink,
  FlaskConical,
  Handshake,
  MapPin,
  Moon,
  Pin,
  PinOff,
  RotateCcw,
  Search,
  ShoppingCart,
  Sparkles,
  Trash2,
  Truck,
  Users,
  X,
} from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { Pagination, usePagination } from '../../components/ui/Pagination';
import { EFFECTS } from '../../data/effects';
import { CATEGORY_META, getBaseProduct } from '../../data/products';
import { CURATED_RECIPES } from '../../data/systems';
import { DISTRICTS } from '../../data/world';
import {
  calculateShoppingList,
  fmtMoney,
  simulateMix,
} from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { Recipe } from '../../types';

type DealsTab = 'recipes' | 'nego' | 'shop' | 'npc';

const CURRENT_LAB_ID = '__current_lab__';

export function PlayDealsPage() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: DealsTab =
    rawTab === 'nego' || rawTab === 'shop' || rawTab === 'npc' ? rawTab : 'recipes';

  const setActiveTab = (tab: DealsTab) => {
    if (tab === 'recipes') setSearchParams({}, { replace: true });
    else setSearchParams({ tab }, { replace: true });
  };

  const profile = useActiveProfile();
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const togglePinRecipe = useAppStore((s) => s.togglePinRecipe);
  const deleteSavedRecipe = useAppStore((s) => s.deleteSavedRecipe);
  const setSolverPreset = useAppStore((s) => s.setSolverPreset);

  // Combined recipes
  const allRecipes: Recipe[] = useMemo(
    () => [...profile.savedRecipes, ...CURATED_RECIPES],
    [profile.savedRecipes]
  );

  const selectableRecipes = useMemo(() => {
    const labBase = getBaseProduct(selectedBaseId);
    const current: Recipe = {
      id: CURRENT_LAB_ID,
      name: `Racikan Lab Saat Ini (${labBase.name}, ${mixSequence.length} bahan)`,
      baseId: selectedBaseId,
      ingredients: mixSequence,
      tier: 'Lab Aktif',
    };
    return [current, ...allRecipes];
  }, [allRecipes, selectedBaseId, mixSequence]);

  // --- Sub-tab 1: Recipes & Pin state ---
  const [recipeSearch, setRecipeSearch] = useState('');
  const [recipeCategory, setRecipeCategory] = useState<string>('Semua');

  const pinnedRecipes = useMemo(
    () =>
      profile.pinnedRecipeIds
        .map((id) => allRecipes.find((r) => r.id === id))
        .filter((r): r is Recipe => Boolean(r)),
    [profile.pinnedRecipeIds, allRecipes]
  );

  const filteredRecipes = useMemo(() => {
    const q = recipeSearch.trim().toLowerCase();
    return allRecipes.filter((rec) => {
      const base = getBaseProduct(rec.baseId);
      if (recipeCategory === 'Custom' && !rec.isUser) return false;
      if (recipeCategory === 'Utilitas' && !rec.isUtility) return false;
      if (
        ['Weed', 'Meth', 'Shrooms', 'Cocaine'].includes(recipeCategory) &&
        base.category !== recipeCategory
      ) {
        return false;
      }
      if (!q) return true;
      return (
        rec.name.toLowerCase().includes(q) ||
        base.name.toLowerCase().includes(q) ||
        rec.ingredients.some((i) => i.toLowerCase().includes(q)) ||
        (rec.note || '').toLowerCase().includes(q)
      );
    });
  }, [allRecipes, recipeSearch, recipeCategory]);

  // --- Sub-tab 2: Nego Cepat state ---
  const [negoRecipeId, setNegoRecipeId] = useState<string>(
    profile.pinnedRecipeIds[0] || 'c8'
  );
  const [negoQty, setNegoQty] = useState<number>(3);
  const [npcOfferStr, setNpcOfferStr] = useState<string>('');

  const negoRecipe =
    selectableRecipes.find((r) => r.id === negoRecipeId) || selectableRecipes[0];
  const negoBase = getBaseProduct(negoRecipe.baseId);
  const negoSim = useMemo(
    () => simulateMix(negoBase, negoRecipe.ingredients),
    [negoBase, negoRecipe.ingredients]
  );
  const negoModalTotal = (negoBase.defaultProdCost + negoSim.totalIngCost) * negoQty;
  const npcOfferNum = parseFloat(npcOfferStr);
  const hasNpcOffer = !Number.isNaN(npcOfferNum) && npcOfferNum > 0;

  const negoTiers = [
    {
      key: 'safe',
      label: 'Aman (1.40x)',
      mult: 1.4,
      note: 'Peluang diterima sangat tinggi untuk pelanggan reguler & adiksi sedang.',
      pill: 'atlas-pill-info',
    },
    {
      key: 'sweet',
      label: 'Sweet Spot (1.50x)',
      mult: 1.5,
      note: 'Rasio profit terbaik untuk pelanggan loyal & adiksi tinggi (70%+).',
      pill: 'atlas-pill-profit',
    },
    {
      key: 'aggro',
      label: 'Agresif (1.60x)',
      mult: 1.6,
      note: 'Cocok untuk VIP Uptown / pelanggan adiksi 90–100% dengan risiko tolak kecil.',
      pill: 'atlas-pill-accent',
    },
  ];

  // --- Sub-tab 3: Belanja Gas-Mart state ---
  const [shopRecipeId, setShopRecipeId] = useState<string>(
    profile.pinnedRecipeIds[0] || 'c8'
  );
  const [targetUnits, setTargetUnits] = useState<number>(40);
  const [shopChecked, setShopChecked] = useState<Record<string, boolean>>({});

  const shopRecipe =
    selectableRecipes.find((r) => r.id === shopRecipeId) || selectableRecipes[0];
  const shopBase = getBaseProduct(shopRecipe.baseId);
  const shopPlan = useMemo(
    () => calculateShoppingList(shopRecipe.ingredients, Math.max(1, targetUnits)),
    [shopRecipe.ingredients, targetUnits]
  );

  // --- Sub-tab 4: Cari NPC state ---
  const [npcSearch, setNpcSearch] = useState('');
  const [npcDistrict, setNpcDistrict] = useState<string>('Semua');
  const [vipOnly, setVipOnly] = useState<boolean>(false);

  const allNpcs = useMemo(
    () =>
      DISTRICTS.flatMap((d) =>
        d.npcs.map((npc) => ({
          ...npc,
          districtSlug: d.slug,
          districtName: d.name,
        }))
      ),
    []
  );

  const filteredNpcs = useMemo(() => {
    const q = npcSearch.trim().toLowerCase();
    return allNpcs.filter((n) => {
      if (npcDistrict !== 'Semua' && n.districtSlug !== npcDistrict) return false;
      if (vipOnly && !n.isVip) return false;
      if (!q) return true;
      return (
        n.name.toLowerCase().includes(q) ||
        n.districtName.toLowerCase().includes(q) ||
        n.favorites.some((f) => f.toLowerCase().includes(q)) ||
        n.hangout.toLowerCase().includes(q) ||
        n.personality.toLowerCase().includes(q)
      );
    });
  }, [allNpcs, npcSearch, npcDistrict, vipOnly]);

  const recipesPager = usePagination(
    filteredRecipes,
    10,
    `${recipeCategory}-${recipeSearch}`
  );
  const npcsPager = usePagination(
    filteredNpcs,
    10,
    `${npcDistrict}-${vipOnly}-${npcSearch}`
  );

  const jumpToNego = (id: string) => {
    setNegoRecipeId(id);
    setActiveTab('nego');
  };

  const jumpToShop = (id: string) => {
    setShopRecipeId(id);
    setShopChecked({});
    setActiveTab('shop');
  };

  const renderRecipeCard = (rec: Recipe, isCompactPin = false) => {
    const base = getBaseProduct(rec.baseId);
    const catMeta = CATEGORY_META[base.category];
    const sim = simulateMix(base, rec.ingredients);
    const modal = base.defaultProdCost + sim.totalIngCost;
    const profit = sim.suggestedPrice - modal;
    const isPinned = profile.pinnedRecipeIds.includes(rec.id);

    return (
      <div
        key={`${isCompactPin ? 'pin-' : ''}${rec.id}`}
        className={`p-3.5 rounded-2xl atlas-surface flex flex-col justify-between gap-3 min-w-0 ${
          isCompactPin ? 'border-[var(--accent-border)]' : ''
        }`}
      >
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <AssetImage slug={base.slug} label={base.name} boxClass="w-9 h-9 rounded-lg text-[11px]" />
              <div className="min-w-0">
                <h3 className="font-display font-bold text-sm atlas-text leading-snug">
                  {rec.name}
                </h3>
                <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${catMeta.pillClass}`}>
                    {base.name}
                  </span>
                  <span className="px-1.5 py-0.5 rounded text-[10px] font-mono atlas-elevated atlas-text-2">
                    {rec.tier}
                  </span>
                  <span className="text-[11px] font-mono atlas-muted">
                    {rec.ingredients.length} bahan
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => togglePinRecipe(rec.id)}
                className={`h-8 w-8 rounded-lg flex items-center justify-center transition ${
                  isPinned
                    ? 'atlas-pill-accent'
                    : 'atlas-subtle atlas-muted hover:text-[var(--text-primary)]'
                }`}
                title={isPinned ? 'Lepas Pin' : 'Pin ke Lineup Aktif'}
                aria-label={isPinned ? 'Lepas Pin' : 'Pin resep'}
              >
                {isPinned ? (
                  <PinOff className="w-3.5 h-3.5" strokeWidth={1.75} />
                ) : (
                  <Pin className="w-3.5 h-3.5" strokeWidth={1.75} />
                )}
              </button>
              {rec.isUser && (
                <button
                  type="button"
                  onClick={() => deleteSavedRecipe(rec.id)}
                  className="h-8 w-8 rounded-lg atlas-subtle atlas-muted hover:text-[var(--danger)] hover:border-[var(--danger-border)] flex items-center justify-center transition"
                  title="Hapus resep kustom"
                  aria-label="Hapus resep"
                >
                  <Trash2 className="w-3.5 h-3.5" strokeWidth={1.75} />
                </button>
              )}
            </div>
          </div>

          {/* Ingredient Chain */}
          <div className="flex flex-wrap items-center gap-1">
            {rec.ingredients.map((ing, i) => (
              <span key={`${ing}-${i}`} className="inline-flex items-center gap-1">
                <span className="px-2 py-0.5 rounded-md atlas-elevated text-[11px] font-medium atlas-text">
                  {ing}
                </span>
                {i < rec.ingredients.length - 1 && (
                  <ArrowRight className="w-2.5 h-2.5 atlas-muted" strokeWidth={1.75} />
                )}
              </span>
            ))}
          </div>

          {rec.note && <p className="text-xs atlas-text-2 leading-relaxed">{rec.note}</p>}
        </div>

        {/* Metrics + 3 Quick Action Buttons */}
        <div className="pt-2.5 border-t border-[var(--border-hairline)] space-y-2.5">
          <div className="flex items-center justify-between text-xs font-mono tabular-nums">
            <span className="atlas-text-2">
              Saran <strong className="atlas-text">{fmtMoney(sim.suggestedPrice)}</strong>
            </span>
            <span className="atlas-muted">Bahan {fmtMoney(sim.totalIngCost)}</span>
            <span className="font-bold text-[var(--profit)]">
              Profit {fmtMoney(profit, true)}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            <button
              type="button"
              onClick={() => {
                loadRecipeIntoLab(rec.baseId, rec.ingredients);
                navigate('/play/lab');
              }}
              className="min-h-[38px] px-2 rounded-lg atlas-btn-accent text-xs font-semibold inline-flex items-center justify-center gap-1 transition"
            >
              <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Lab</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToNego(rec.id)}
              className="min-h-[38px] px-2 rounded-lg atlas-subtle hover:border-[var(--border-strong)] text-xs font-semibold atlas-text-2 hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1 transition"
            >
              <Handshake className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Nego</span>
            </button>
            <button
              type="button"
              onClick={() => jumpToShop(rec.id)}
              className="min-h-[38px] px-2 rounded-lg atlas-subtle hover:border-[var(--border-strong)] text-xs font-semibold atlas-text-2 hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1 transition"
            >
              <ShoppingCart className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Belanja</span>
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header + 4 Sub-tabs */}
      <div className="space-y-3">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl atlas-text">
            Deals, Resep & Pelanggan
          </h1>
          <p className="text-xs sm:text-sm atlas-text-2">
            Lineup resep aktif, kalkulator counter-offer HP, daftar belanja Gas-Mart, & direktori 59 NPC.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Sub-menu Deals"
          className="grid grid-cols-2 sm:inline-flex p-1 rounded-xl atlas-elevated gap-1"
        >
          {[
            { id: 'recipes', label: 'Resep & Pin', icon: Bookmark },
            { id: 'nego', label: 'Nego Cepat', icon: Handshake },
            { id: 'shop', label: 'Belanja Gas-Mart', icon: ShoppingCart },
            { id: 'npc', label: 'Cari NPC', icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id as DealsTab)}
                className={`min-h-[42px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition ${
                  active
                    ? 'atlas-btn-accent'
                    : 'atlas-text-2 hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* SUB-TAB 1: RESEP & PIN */}
      {/* =================================================================== */}
      {activeTab === 'recipes' && (
        <div className="space-y-6">
          {/* Pinned Active Lineup */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                <Pin className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
                <span>Lineup Aktif Ter-Pin ({pinnedRecipes.length}/6)</span>
              </h2>
              <span className="text-xs atlas-muted">Akses cepat saat sedang main</span>
            </div>

            {pinnedRecipes.length === 0 ? (
              <div className="p-4 rounded-2xl atlas-subtle text-xs atlas-muted text-center">
                Belum ada resep yang di-pin. Tekan ikon pin pada resep di bawah agar muncul di sini.
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
                {pinnedRecipes.map((rec) => renderRecipeCard(rec, true))}
              </div>
            )}
          </section>

          {/* Full Buku Resep */}
          <section id="buku-resep-list" className="scroll-mt-24 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <h2 className="font-display font-bold text-base atlas-text">
                Buku Resep ({filteredRecipes.length})
              </h2>

              <div className="flex flex-wrap gap-1.5">
                {['Semua', 'Weed', 'Meth', 'Shrooms', 'Cocaine', 'Utilitas', 'Custom'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setRecipeCategory(cat)}
                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition ${
                      recipeCategory === cat
                        ? 'atlas-pill-accent'
                        : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="relative">
              <Search
                className="w-4 h-4 atlas-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={recipeSearch}
                onChange={(e) => setRecipeSearch(e.target.value)}
                placeholder="Cari resep, produk dasar, atau bahan (contoh: God Mix, Horse Semen, Shrinking)..."
                className="w-full min-h-[42px] pl-10 pr-9 rounded-xl atlas-surface text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
              {recipeSearch && (
                <button
                  type="button"
                  onClick={() => setRecipeSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg flex items-center justify-center atlas-muted"
                  aria-label="Bersihkan pencarian"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              )}
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {recipesPager.pageItems.map((rec) => renderRecipeCard(rec, false))}
            </div>

            <Pagination
              page={recipesPager.page}
              totalPages={recipesPager.totalPages}
              totalItems={recipesPager.totalItems}
              pageSize={recipesPager.pageSize}
              startIndex={recipesPager.startIndex}
              endIndex={recipesPager.endIndex}
              onPageChange={recipesPager.setPage}
              itemLabel="resep"
              scrollToId="buku-resep-list"
            />
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 2: NEGO CEPAT */}
      {/* =================================================================== */}
      {activeTab === 'nego' && (
        <div className="space-y-5">
          <div className="p-4 rounded-2xl atlas-surface space-y-4">
            <div className="grid md:grid-cols-12 gap-4">
              <div className="md:col-span-6 space-y-1.5 min-w-0">
                <label htmlFor="nego-recipe" className="text-xs font-semibold atlas-text-2 block">
                  Pilih Produk / Resep
                </label>
                <select
                  id="nego-recipe"
                  value={negoRecipe.id}
                  onChange={(e) => setNegoRecipeId(e.target.value)}
                  className="w-full min-w-0 min-h-[44px] px-3 rounded-xl atlas-subtle text-sm font-medium atlas-text focus:outline-none focus:border-[var(--accent)]"
                >
                  {selectableRecipes.map((r) => (
                    <option key={r.id} value={r.id}>
                      [{r.tier}] {r.name}
                    </option>
                  ))}
                </select>
                <div className="flex items-center gap-3 text-xs font-mono tabular-nums atlas-muted pt-1">
                  <span>Saran: <strong className="atlas-text">{fmtMoney(negoSim.suggestedPrice)}/u</strong></span>
                  <span>Modal: <strong className="atlas-text">{fmtMoney(negoBase.defaultProdCost + negoSim.totalIngCost)}/u</strong></span>
                </div>
              </div>

              <div className="md:col-span-3 space-y-1.5">
                <label htmlFor="nego-qty" className="text-xs font-semibold atlas-text-2 block">
                  Jumlah Pesanan (1–20)
                </label>
                <input
                  id="nego-qty"
                  type="number"
                  min={1}
                  max={20}
                  value={negoQty}
                  onChange={(e) =>
                    setNegoQty(Math.max(1, Math.min(20, parseInt(e.target.value, 10) || 1)))
                  }
                  className="w-full min-h-[44px] px-3 rounded-xl atlas-subtle font-mono text-base font-bold tabular-nums atlas-text focus:outline-none focus:border-[var(--accent)]"
                />
                <div className="flex gap-1 pt-1">
                  {[1, 2, 3, 5, 10, 20].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setNegoQty(q)}
                      className={`flex-1 py-1 rounded-md font-mono text-[11px] font-semibold transition ${
                        negoQty === q ? 'atlas-pill-accent' : 'atlas-elevated atlas-text-2'
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              <div className="md:col-span-3 space-y-1.5">
                <label htmlFor="npc-init-offer" className="text-xs font-semibold atlas-text-2 block">
                  Tawaran Awal NPC (Opsional)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-sm atlas-muted">
                    $
                  </span>
                  <input
                    id="npc-init-offer"
                    type="number"
                    min={0}
                    placeholder="cth. 450"
                    value={npcOfferStr}
                    onChange={(e) => setNpcOfferStr(e.target.value)}
                    className="w-full min-h-[44px] pl-7 pr-3 rounded-xl atlas-subtle font-mono text-sm tabular-nums atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
                <p className="text-[11px] atlas-muted">
                  Isi angka chat HP NPC untuk lihat selisih counter-offer.
                </p>
              </div>
            </div>
          </div>

          {/* 3 Counter-Offer Tiers */}
          <div className="grid md:grid-cols-3 gap-4">
            {negoTiers.map((t) => {
              const unitCounter = Math.round(negoSim.suggestedPrice * t.mult);
              const totalDay = unitCounter * negoQty;
              const curfewBonus = Math.round(unitCounter * 0.2) * negoQty;
              const totalNight = totalDay + curfewBonus;
              const profitDay = totalDay - negoModalTotal;
              const profitNight = totalNight - negoModalTotal;
              const diffVsNpc = hasNpcOffer ? totalDay - npcOfferNum : null;

              return (
                <div key={t.key} className="p-4 rounded-2xl atlas-surface flex flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className={`px-2.5 py-1 rounded-lg text-xs font-bold ${t.pill}`}>
                        {t.label}
                      </span>
                      <span className="font-mono text-xs tabular-nums atlas-muted">
                        {fmtMoney(unitCounter)}/u
                      </span>
                    </div>

                    <div>
                      <div className="text-[11px] uppercase tracking-wider atlas-muted">
                        Ajukan Counter-Offer ({negoQty} unit)
                      </div>
                      <div className="font-mono font-bold text-3xl tabular-nums atlas-text mt-0.5">
                        {fmtMoney(totalDay)}
                      </div>
                      {diffVsNpc !== null && (
                        <div
                          className={`text-xs font-mono font-semibold tabular-nums mt-1 ${
                            diffVsNpc >= 0 ? 'text-[var(--profit)]' : 'text-[var(--danger)]'
                          }`}
                        >
                          {fmtMoney(diffVsNpc, true)} dibanding tawaran NPC ({fmtMoney(npcOfferNum)})
                        </div>
                      )}
                    </div>

                    <p className="text-xs atlas-text-2 leading-relaxed">{t.note}</p>
                  </div>

                  <div className="space-y-2 pt-3 border-t border-[var(--border-hairline)] text-xs">
                    <div className="flex justify-between">
                      <span className="atlas-text-2">Profit Bersih Siang</span>
                      <span className="font-mono font-bold tabular-nums text-[var(--profit)]">
                        {fmtMoney(profitDay, true)}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl atlas-subtle space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1 font-semibold atlas-text">
                          <Moon className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.75} />
                          Curfew (+20%)
                        </span>
                        <span className="font-mono font-bold tabular-nums atlas-text">
                          {fmtMoney(totalNight)}
                        </span>
                      </div>
                      <div className="flex justify-between text-[11px]">
                        <span className="atlas-muted">Profit Bersih Malam</span>
                        <span className="font-mono font-bold tabular-nums text-[var(--profit)]">
                          {fmtMoney(profitNight, true)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 3: BELANJA GAS-MART */}
      {/* =================================================================== */}
      {activeTab === 'shop' && (
        <div className="space-y-5">
          <div className="p-4 rounded-2xl atlas-surface space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5 min-w-0">
                <label htmlFor="shop-recipe" className="text-xs font-semibold atlas-text-2 block">
                  Pilih Resep untuk Dihitung Bahan
                </label>
                <select
                  id="shop-recipe"
                  value={shopRecipe.id}
                  onChange={(e) => {
                    setShopRecipeId(e.target.value);
                    setShopChecked({});
                  }}
                  className="w-full min-w-0 min-h-[44px] px-3 rounded-xl atlas-subtle text-sm font-medium atlas-text focus:outline-none focus:border-[var(--accent)]"
                >
                  {selectableRecipes.map((r) => (
                    <option key={r.id} value={r.id}>
                      [{r.tier}] {r.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="shop-target" className="text-xs font-semibold atlas-text-2 block">
                  Target Produksi (Unit)
                </label>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2 min-w-0">
                  <input
                    id="shop-target"
                    type="number"
                    min={1}
                    max={2000}
                    value={targetUnits}
                    onChange={(e) =>
                      setTargetUnits(Math.max(1, parseInt(e.target.value, 10) || 1))
                    }
                    className="w-full sm:w-28 min-h-[44px] px-3 rounded-xl atlas-subtle font-mono text-base font-bold tabular-nums atlas-text focus:outline-none focus:border-[var(--accent)]"
                  />
                  <div className="flex flex-wrap gap-1.5 flex-1 min-w-0">
                    {[
                      { label: `1 Batch (${shopBase.batchSize})`, val: shopBase.batchSize },
                      { label: '1 Brick (20)', val: 20 },
                      { label: '2 Brick (40)', val: 40 },
                      { label: '4 Brick (80)', val: 80 },
                      { label: '100u', val: 100 },
                    ].map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => setTargetUnits(preset.val)}
                        className={`min-h-[36px] px-2.5 rounded-lg text-xs font-semibold transition ${
                          targetUnits === preset.val
                            ? 'atlas-btn-accent'
                            : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Logistics Summary Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 pt-2 border-t border-[var(--border-hairline)]">
              <div className="p-3 rounded-xl atlas-subtle">
                <div className="text-[11px] atlas-muted">Total Biaya Bahan</div>
                <div className="font-mono font-bold text-lg tabular-nums text-[var(--accent)] mt-0.5">
                  {fmtMoney(shopPlan.totalCost)}
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-subtle">
                <div className="text-[11px] atlas-muted">Total Stack (20/stk)</div>
                <div className="font-mono font-bold text-lg tabular-nums atlas-text mt-0.5">
                  {shopPlan.totalStacks} <span className="text-xs font-normal atlas-muted">({shopPlan.totalItems} pcs)</span>
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-subtle">
                <div className="text-[11px] atlas-muted flex items-center gap-1">
                  <Truck className="w-3 h-3" strokeWidth={1.75} />
                  Veeper (16 slot)
                </div>
                <div className="font-mono font-bold text-lg tabular-nums atlas-text mt-0.5">
                  {shopPlan.veeperTrips} trip
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-subtle">
                <div className="text-[11px] atlas-muted">Delivery Van (16)</div>
                <div className="font-mono font-bold text-lg tabular-nums text-[var(--profit)] mt-0.5">
                  {shopPlan.deliveryVans} van
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-subtle col-span-2 sm:col-span-1">
                <div className="text-[11px] atlas-muted">Hotbar (8 slot)</div>
                <div className="font-mono font-bold text-lg tabular-nums atlas-text mt-0.5">
                  {shopPlan.playerBagTrips} trip
                </div>
              </div>
            </div>
          </div>

          {/* Interactive Shopping Checklist */}
          <div className="p-4 rounded-2xl atlas-surface space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-base atlas-text">
                Ceklis Belanja Gas-Mart ({shopPlan.items.length} Jenis Bahan)
              </h2>
              {Object.values(shopChecked).some(Boolean) && (
                <button
                  type="button"
                  onClick={() => setShopChecked({})}
                  className="text-xs font-semibold atlas-muted hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Reset Ceklis</span>
                </button>
              )}
            </div>

            {shopPlan.items.length === 0 ? (
              <p className="text-sm atlas-muted py-4 text-center">
                Resep ini tidak memakai bahan Gas-Mart.
              </p>
            ) : (
              <div className="space-y-2">
                {shopPlan.items.map((item) => {
                  const done = !!shopChecked[item.name];
                  return (
                    <button
                      key={item.name}
                      type="button"
                      onClick={() =>
                        setShopChecked((prev) => ({ ...prev, [item.name]: !prev[item.name] }))
                      }
                      className={`w-full p-3 rounded-xl border text-left flex items-center justify-between gap-3 min-h-[58px] transition ${
                        done
                          ? 'bg-[var(--profit-soft)] border-[var(--profit-border)] opacity-75'
                          : 'atlas-subtle hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition ${
                            done
                              ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                              : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                          }`}
                        >
                          {done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                        </span>
                        <AssetImage slug={item.slug} label={item.name} boxClass="w-9 h-9 rounded-lg text-[11px]" />
                        <div className="min-w-0">
                          <div
                            className={`font-display font-bold text-sm truncate ${
                              done ? 'line-through atlas-muted' : 'atlas-text'
                            }`}
                          >
                            {item.name}
                          </div>
                          <div className="text-xs font-mono tabular-nums atlas-muted break-words">
                            {item.countPerUnit}x/unit • {item.stacksNeeded} stack (20) • ${item.unitCost}/pcs
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0 font-mono tabular-nums">
                        <div className="text-sm font-bold atlas-text">{item.totalQty} pcs</div>
                        <div className="text-xs text-[var(--accent)] font-semibold">
                          {fmtMoney(item.totalCost)}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 4: CARI NPC (59 NPCs) */}
      {/* =================================================================== */}
      {activeTab === 'npc' && (
        <div className="space-y-4 min-w-0">
          <div className="p-3.5 rounded-2xl atlas-surface flex flex-col sm:flex-row gap-2.5 min-w-0">
            <div className="relative flex-1 min-w-0">
              <Search
                className="w-4 h-4 atlas-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="text"
                value={npcSearch}
                onChange={(e) => setNpcSearch(e.target.value)}
                placeholder="Cari nama NPC, efek favorit, atau lokasi..."
                className="w-full min-h-[42px] pl-10 pr-9 rounded-xl atlas-subtle text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
              {npcSearch && (
                <button
                  type="button"
                  onClick={() => setNpcSearch('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg flex items-center justify-center atlas-muted"
                  aria-label="Bersihkan pencarian NPC"
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              )}
            </div>

            <div className="grid grid-cols-[minmax(0,1fr)_auto] sm:flex items-center gap-2 min-w-0">
              <select
                value={npcDistrict}
                onChange={(e) => setNpcDistrict(e.target.value)}
                aria-label="Filter distrik"
                className="w-full sm:w-auto min-w-0 min-h-[42px] px-3 rounded-xl atlas-subtle text-sm font-medium atlas-text focus:outline-none focus:border-[var(--accent)]"
              >
                <option value="Semua">Semua Distrik ({allNpcs.length})</option>
                {DISTRICTS.map((d) => (
                  <option key={d.slug} value={d.slug}>
                    {d.name} ({d.npcs.length})
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => setVipOnly((v) => !v)}
                className={`min-h-[42px] px-3.5 rounded-xl text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition ${
                  vipOnly
                    ? 'atlas-btn-accent'
                    : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                }`}
              >
                <Crown className="w-4 h-4" strokeWidth={1.75} />
                <span>VIP</span>
              </button>
            </div>
          </div>

          <div id="cari-npc-list" className="scroll-mt-24 text-xs atlas-muted">
            Menampilkan <strong className="atlas-text">{filteredNpcs.length}</strong> dari {allNpcs.length} pelanggan Hyland Point.
          </div>

          {filteredNpcs.length === 0 ? (
            <div className="p-8 rounded-2xl atlas-surface text-center text-sm atlas-muted">
              Tidak ada NPC yang cocok dengan pencarian &ldquo;{npcSearch}&rdquo;.
            </div>
          ) : (
            <>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 min-w-0">
              {npcsPager.pageItems.map((npc) => (
                <div
                  key={`${npc.districtSlug}-${npc.name}`}
                  className={`p-4 rounded-2xl atlas-surface flex flex-col justify-between gap-3 min-w-0 overflow-hidden ${
                    npc.isVip ? 'border-[var(--accent-border)]' : ''
                  }`}
                >
                  <div className="space-y-2.5 min-w-0">
                    <div className="flex flex-wrap items-start justify-between gap-2 min-w-0">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="font-display font-bold text-base atlas-text break-words">
                            {npc.name}
                          </h3>
                          {npc.isVip && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold atlas-pill-accent shrink-0">
                              <Crown className="w-3 h-3" strokeWidth={1.75} />
                              VIP
                            </span>
                          )}
                        </div>
                        <Link
                          to={`/atlas/districts/${npc.districtSlug}`}
                          className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline mt-0.5"
                        >
                          <span>{npc.districtName}</span>
                          <ExternalLink className="w-3 h-3 shrink-0" strokeWidth={1.75} />
                        </Link>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <div className="font-mono text-xs font-bold tabular-nums text-[var(--profit)] whitespace-nowrap">
                          {npc.dailyBudget}
                        </div>
                        <div className="text-[11px] atlas-muted whitespace-nowrap">
                          Min: {npc.minQuality}
                        </div>
                      </div>
                    </div>

                    {/* 3 Favorite Effects */}
                    <div className="flex flex-wrap gap-1.5 min-w-0">
                      {npc.favorites.map((fav) => {
                        const mult = EFFECTS[fav]?.mult ?? 0;
                        return (
                          <span
                            key={fav}
                            className="px-2 py-0.5 rounded-md text-xs font-semibold atlas-elevated atlas-text max-w-full"
                          >
                            {fav}{' '}
                            <span className="font-mono text-[10px] text-[var(--accent)]">
                              +{Math.round(mult * 100)}%
                            </span>
                          </span>
                        );
                      })}
                    </div>

                    <p className="text-xs sm:text-[13px] atlas-text-2 leading-relaxed break-words">
                      {npc.personality}
                    </p>

                    <div className="text-xs atlas-muted flex items-start gap-1.5 min-w-0">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[var(--accent)]" strokeWidth={1.75} />
                      <span className="break-words min-w-0">{npc.hangout}</span>
                    </div>
                  </div>

                  <div className="pt-2.5 border-t border-[var(--border-hairline)] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 min-w-0">
                    <span className="text-[11px] sm:text-xs atlas-text-2 leading-relaxed break-words min-w-0 flex-1">
                      {npc.dealerNote}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSolverPreset([...npc.favorites], npc.name);
                        navigate('/play/lab?tab=solver');
                      }}
                      className="w-full sm:w-auto min-h-[40px] px-3.5 rounded-xl atlas-btn-accent text-xs font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 transition"
                    >
                      <Sparkles className="w-3.5 h-3.5" strokeWidth={1.75} />
                      <span>Cocokkan di Solver</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <Pagination
              page={npcsPager.page}
              totalPages={npcsPager.totalPages}
              totalItems={npcsPager.totalItems}
              pageSize={npcsPager.pageSize}
              startIndex={npcsPager.startIndex}
              endIndex={npcsPager.endIndex}
              onPageChange={npcsPager.setPage}
              itemLabel="NPC"
              scrollToId="cari-npc-list"
            />
            </>
          )}
        </div>
      )}
    </div>
  );
}

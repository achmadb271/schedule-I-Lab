import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Filter,
  FlaskConical,
  Lock,
  RotateCcw,
  Scale,
  Search,
  Sparkles,
  Undo2,
  X,
} from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { Pagination, usePagination } from '../../components/ui/Pagination';
import { EFFECTS } from '../../data/effects';
import { INGREDIENTS } from '../../data/ingredients';
import { BASE_PRODUCTS, CATEGORY_META, getBaseProduct } from '../../data/products';
import { isRankUnlocked, RANK_TIERS } from '../../data/systems';
import {
  calculateProfitBreakdown,
  fmtMoney,
  previewIngredientImpact,
  simulateMix,
} from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import { CompareSubView } from './CompareSubView';
import { MixReceiptContent } from './MixReceiptContent';
import { SolverSubView } from './SolverSubView';

type LabTab = 'racik' | 'solver' | 'compare';

export function PlayLabPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: LabTab =
    rawTab === 'solver' || rawTab === 'compare' ? rawTab : 'racik';

  const setActiveTab = (tab: LabTab) => {
    if (tab === 'racik') {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ tab }, { replace: true });
    }
  };

  const profile = useActiveProfile();
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const labCalcMode = useAppStore((s) => s.labCalcMode);
  const filterLabByRank = useAppStore((s) => s.filterLabByRank);
  const customProdCosts = useAppStore((s) => s.customProdCosts);
  const packagingCost = useAppStore((s) => s.packagingCost);
  const markupMult = useAppStore((s) => s.markupMult);
  const curfewOn = useAppStore((s) => s.curfewOn);

  const selectBaseProduct = useAppStore((s) => s.selectBaseProduct);
  const addIngredient = useAppStore((s) => s.addIngredient);
  const removeMixStep = useAppStore((s) => s.removeMixStep);
  const undoMixStep = useAppStore((s) => s.undoMixStep);
  const resetMix = useAppStore((s) => s.resetMix);
  const setFilterLabByRank = useAppStore((s) => s.setFilterLabByRank);

  const [dockOpen, setDockOpen] = useState(false);
  const [ingSearch, setIngSearch] = useState('');

  const base = getBaseProduct(selectedBaseId);
  const sim = useMemo(() => simulateMix(base, mixSequence), [base, mixSequence]);
  const prodCostUnit = customProdCosts[base.id] ?? base.defaultProdCost;
  const breakdown = useMemo(
    () =>
      calculateProfitBreakdown({
        base,
        sim,
        mode: labCalcMode,
        prodCostUnit,
        packagingCost,
        markupMult,
        curfewOn,
      }),
    [base, sim, labCalcMode, prodCostUnit, packagingCost, markupMult, curfewOn]
  );

  const currentRank =
    RANK_TIERS.find((r) => r.id === profile.currentRankId) || RANK_TIERS[RANK_TIERS.length - 1];

  const visibleIngredients = useMemo(() => {
    const q = ingSearch.trim().toLowerCase();
    return INGREDIENTS.filter((ing) => {
      if (filterLabByRank && !isRankUnlocked(profile.currentRankId, ing.unlockRankId)) {
        return false;
      }
      if (!q) return true;
      return (
        ing.name.toLowerCase().includes(q) ||
        ing.baseEffect.toLowerCase().includes(q)
      );
    });
  }, [ingSearch, filterLabByRank, profile.currentRankId]);

  const ingredientsPager = usePagination(
    visibleIngredients,
    10,
    `${ingSearch}-${filterLabByRank}-${profile.currentRankId}`
  );

  return (
    <div className="space-y-4">
      {/* Top Segmented Tabs: Racik | Auto-Solver | Bandingkan */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl atlas-text">
            Mix Lab Simulator
          </h1>
          <p className="text-xs sm:text-sm atlas-text-2">
            Simulasi mutasi 16 bahan Gas-Mart, margin HP + Curfew, Auto-Solver, & komparasi resep.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Mode Mix Lab"
          className="grid grid-cols-3 sm:inline-flex p-1 rounded-xl atlas-elevated gap-1"
        >
          <button
            role="tab"
            aria-selected={activeTab === 'racik'}
            type="button"
            onClick={() => setActiveTab('racik')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition ${
              activeTab === 'racik'
                ? 'atlas-btn-accent'
                : 'atlas-text-2 hover:text-[var(--text-primary)]'
            }`}
          >
            <FlaskConical className="w-4 h-4" strokeWidth={1.75} />
            <span>Racik</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'solver'}
            type="button"
            onClick={() => setActiveTab('solver')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition ${
              activeTab === 'solver'
                ? 'atlas-btn-accent'
                : 'atlas-text-2 hover:text-[var(--text-primary)]'
            }`}
          >
            <Sparkles className="w-4 h-4" strokeWidth={1.75} />
            <span>Auto-Solver</span>
          </button>
          <button
            role="tab"
            aria-selected={activeTab === 'compare'}
            type="button"
            onClick={() => setActiveTab('compare')}
            className={`min-h-[40px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition ${
              activeTab === 'compare'
                ? 'atlas-btn-accent'
                : 'atlas-text-2 hover:text-[var(--text-primary)]'
            }`}
          >
            <Scale className="w-4 h-4" strokeWidth={1.75} />
            <span>Bandingkan</span>
          </button>
        </div>
      </div>

      {/* Sub-views: Auto-Solver & Compare */}
      {activeTab === 'solver' && (
        <SolverSubView onLoadedToLab={() => setActiveTab('racik')} />
      )}
      {activeTab === 'compare' && (
        <CompareSubView onLoadedToLab={() => setActiveTab('racik')} />
      )}

      {/* Main Racik View */}
      {activeTab === 'racik' && (
        <>
          {/* MOBILE SMOOTH COLLAPSIBLE STICKY TOP DOCK */}
          <div className="lg:hidden sticky top-14 sm:top-16 z-30 -mx-3.5 sm:-mx-6 px-3.5 sm:px-6 bg-[var(--bg-surface)]/95 backdrop-blur-md border-b border-[var(--border-hairline)] shadow-md">
            {/* Compact Always-Visible Header Bar */}
            <div className="py-2.5 flex items-center justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-sm atlas-text truncate">
                    {base.name}
                  </span>
                  <span className="px-1.5 py-0.5 rounded font-mono text-[10px] tabular-nums atlas-elevated atlas-text-2 shrink-0">
                    {sim.effects.length}/8
                  </span>
                </div>
                <div className="flex items-center gap-2.5 mt-0.5 text-xs font-mono tabular-nums">
                  <span className="atlas-text-2">
                    Saran <strong className="atlas-text">{fmtMoney(sim.suggestedPrice)}</strong>
                  </span>
                  <span className="text-[var(--profit)] font-bold">
                    HP {fmtMoney(breakdown.finalProfit, true)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={undoMixStep}
                  disabled={mixSequence.length === 0}
                  className="h-9 w-9 rounded-lg atlas-subtle disabled:opacity-40 flex items-center justify-center atlas-text-2"
                  aria-label="Undo bahan"
                  title="Undo"
                >
                  <Undo2 className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={resetMix}
                  disabled={mixSequence.length === 0}
                  className="h-9 w-9 rounded-lg atlas-subtle disabled:opacity-40 flex items-center justify-center atlas-text-2"
                  aria-label="Reset racikan"
                  title="Reset"
                >
                  <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
                </button>
                <button
                  type="button"
                  onClick={() => setDockOpen((o) => !o)}
                  aria-expanded={dockOpen}
                  className="min-h-[38px] px-3 rounded-lg atlas-btn-accent text-xs font-semibold inline-flex items-center gap-1.5 transition"
                >
                  <span>{dockOpen ? 'Tutup' : 'Rincian'}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      dockOpen ? 'rotate-180' : ''
                    }`}
                    strokeWidth={2}
                  />
                </button>
              </div>
            </div>

            {/* Collapsed Quick Strip: Scrollable Sequence Chips + Compact Active Effects */}
            {!dockOpen && (mixSequence.length > 0 || sim.effects.length > 0) && (
              <div className="pb-2.5 space-y-1.5">
                {mixSequence.length > 0 && (
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {mixSequence.map((ing, idx) => (
                      <button
                        key={`${ing}-${idx}`}
                        type="button"
                        onClick={() => removeMixStep(idx)}
                        className="shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md atlas-elevated text-[11px] font-medium atlas-text hover:border-[var(--danger-border)]"
                        title="Ketuk untuk hapus langkah"
                      >
                        <span className="font-mono text-[10px] atlas-muted">{idx + 1}.</span>
                        <span>{ing}</span>
                        <X className="w-3 h-3 atlas-muted" strokeWidth={2} />
                      </button>
                    ))}
                  </div>
                )}

                {sim.effects.length > 0 && (
                  <div className="flex items-center gap-1 overflow-x-auto no-scrollbar">
                    {sim.effects.map((eff) => {
                      const info = EFFECTS[eff];
                      const cls =
                        info?.danger || (info?.mult ?? 0) === 0
                          ? 'atlas-pill-danger'
                          : info?.tier === 'Sultan'
                            ? 'atlas-pill-accent'
                            : 'atlas-pill-profit';
                      return (
                        <span
                          key={eff}
                          className={`shrink-0 px-1.5 py-0.5 rounded text-[10px] font-semibold ${cls}`}
                        >
                          {eff}
                        </span>
                      );
                    })}
                  </div>
                )}
              </div>
            )}

            {/* Smooth Top-to-Bottom Expandable Drawer */}
            <div className="dock-collapse" data-open={dockOpen}>
              <div className="dock-collapse-inner">
                <div className="max-h-[68vh] overflow-y-auto pt-3 pb-4 border-t border-[var(--border-hairline)] space-y-4">
                  <MixReceiptContent />
                  <button
                    type="button"
                    onClick={() => setDockOpen(false)}
                    className="w-full min-h-[42px] rounded-xl atlas-elevated text-xs font-semibold atlas-text-2 hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-1.5 transition"
                  >
                    <ChevronUp className="w-4 h-4" strokeWidth={2} />
                    <span>Tarik ke Atas</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Desktop 2-Column Split (Left: Base + Ingredients; Right: Sticky Receipt) */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
            <div className="lg:col-span-7 space-y-6">
              {/* Section 1: 7 Base Products */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
                    1. Pilih Produk Dasar ({BASE_PRODUCTS.length})
                  </h2>
                  <span className="text-xs font-mono atlas-muted">
                    Batch: {base.batchSize} unit
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {BASE_PRODUCTS.map((p) => {
                    const active = p.id === selectedBaseId;
                    const meta = CATEGORY_META[p.category];
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => selectBaseProduct(p.id)}
                        className={`p-3 rounded-xl text-left transition min-h-[72px] flex items-center gap-2.5 ${
                          active
                            ? 'bg-[var(--accent-soft)] border border-[var(--accent-border)]'
                            : 'atlas-surface hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <AssetImage slug={p.slug} label={p.name} boxClass="w-10 h-10 rounded-lg text-xs" />
                        <div className="min-w-0 flex-1">
                          <div className="font-display font-bold text-sm atlas-text truncate">
                            {p.name}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className="font-mono text-xs font-semibold tabular-nums text-[var(--accent)]">
                              ${p.basePrice}
                            </span>
                            <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${meta.pillClass}`}>
                              {meta.shortLabel}
                            </span>
                          </div>
                          <div className="text-[11px] atlas-muted truncate mt-0.5">
                            {p.initialEffect ? `Efek: ${p.initialEffect}` : 'Tanpa efek awal'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Section 2: 16 Gas-Mart Ingredients */}
              <section className="space-y-3">
                <div id="lab-ingredients-grid" className="scroll-mt-24 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <h2 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
                    2. Tambah Bahan Gas-Mart ({visibleIngredients.length}/{INGREDIENTS.length})
                  </h2>

                  <button
                    type="button"
                    onClick={() => setFilterLabByRank(!filterLabByRank)}
                    className={`min-h-[38px] px-3 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 self-start transition ${
                      filterLabByRank
                        ? 'atlas-pill-accent'
                        : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Filter className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Filter sesuai Rank ({currentRank.name})</span>
                  </button>
                </div>

                {/* Ingredient Search */}
                <div className="relative">
                  <Search
                    className="w-4 h-4 atlas-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                    strokeWidth={1.75}
                  />
                  <input
                    type="text"
                    value={ingSearch}
                    onChange={(e) => setIngSearch(e.target.value)}
                    placeholder="Cari bahan atau efek dasar (contoh: Mega Bean, Cyclopean, Battery)..."
                    className="w-full min-h-[42px] pl-10 pr-9 rounded-xl atlas-surface text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                  {ingSearch && (
                    <button
                      type="button"
                      onClick={() => setIngSearch('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg flex items-center justify-center atlas-muted hover:text-[var(--text-primary)]"
                      aria-label="Bersihkan pencarian"
                    >
                      <X className="w-3.5 h-3.5" strokeWidth={2} />
                    </button>
                  )}
                </div>

                {/* 16 Ingredient Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {ingredientsPager.pageItems.map((ing) => {
                    const preview = previewIngredientImpact(
                      base,
                      sim.effects,
                      sim.suggestedPrice,
                      ing
                    );
                    const unlocked = isRankUnlocked(profile.currentRankId, ing.unlockRankId);

                    let borderClass = 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]';
                    if (preview.createsZonkOrDanger) {
                      borderClass = 'border-[var(--danger-border)] hover:border-[var(--danger)]';
                    } else if (preview.netDelta > 0) {
                      borderClass = 'border-[var(--profit-border)] hover:border-[var(--profit)]';
                    }

                    return (
                      <button
                        key={ing.slug}
                        type="button"
                        onClick={() => addIngredient(ing.name)}
                        className={`p-3 rounded-xl bg-[var(--bg-surface)] border text-left transition active:scale-[0.99] flex flex-col gap-2 min-h-[84px] ${borderClass}`}
                      >
                        <div className="flex items-start justify-between gap-2.5">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <AssetImage slug={ing.slug} label={ing.name} boxClass="w-9 h-9 rounded-lg text-[11px]" />
                            <div className="min-w-0">
                              <div className="flex items-center gap-1.5">
                                <span className="font-display font-bold text-sm atlas-text truncate">
                                  {ing.name}
                                </span>
                                {!unlocked && (
                                  <span
                                    className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[10px] atlas-elevated atlas-muted shrink-0"
                                    title={`Terbuka di ${ing.unlockRankLabel}`}
                                  >
                                    <Lock className="w-2.5 h-2.5" strokeWidth={2} />
                                    {ing.unlockRankLabel}
                                  </span>
                                )}
                              </div>
                              <div className="text-[11px] atlas-muted truncate">
                                Dasar: {ing.baseEffect}
                              </div>
                            </div>
                          </div>

                          <div className="text-right shrink-0 font-mono tabular-nums">
                            <div className="text-xs font-semibold atlas-text-2">${ing.cost}</div>
                            <div
                              className={`text-xs font-bold ${
                                preview.createsZonkOrDanger
                                  ? 'text-[var(--danger)]'
                                  : preview.priceDelta > 0
                                    ? 'text-[var(--profit)]'
                                    : preview.priceDelta < 0
                                      ? 'text-[var(--danger)]'
                                      : 'atlas-muted'
                              }`}
                            >
                              {fmtMoney(preview.priceDelta, true)}
                            </div>
                          </div>
                        </div>

                        {/* Mutation Preview Strip */}
                        {preview.mutations.length > 0 && (
                          <div className="flex flex-wrap gap-1 pt-1 border-t border-[var(--border-hairline)]">
                            {preview.mutations.map((m, idx) => (
                              <span
                                key={`${m.from}-${m.to}-${idx}`}
                                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] atlas-elevated atlas-text-2"
                              >
                                <span>{m.from}</span>
                                <ArrowRight className="w-2.5 h-2.5 text-[var(--accent)]" strokeWidth={2} />
                                <span
                                  className={
                                    m.toMult === 0 || EFFECTS[m.to]?.danger
                                      ? 'text-[var(--danger)] font-bold'
                                      : 'text-[var(--profit)] font-semibold'
                                  }
                                >
                                  {m.to}
                                </span>
                              </span>
                            ))}
                          </div>
                        )}
                      </button>
                    );
                  })}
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
                  scrollToId="lab-ingredients-grid"
                />
              </section>
            </div>

            {/* Desktop Right Column: Sticky Scrollable Receipt */}
            <aside className="hidden lg:block lg:col-span-5 lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:overflow-y-auto">
              <div className="p-4 rounded-2xl atlas-surface">
                <MixReceiptContent />
              </div>
            </aside>
          </div>
        </>
      )}
    </div>
  );
}

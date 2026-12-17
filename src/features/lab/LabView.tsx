import { useState } from 'react';
import {
  ArrowLeftRight,
  BookOpen,
  FlaskConical,
  Receipt,
  Scale,
  Search,
  Shield,
  ShoppingCart,
  Sparkles,
  Trash2,
  Undo2,
  X,
  Zap,
} from 'lucide-react';
import { EFFECTS } from '../../data/effects';
import { INGREDIENTS } from '../../data/ingredients';
import { BASE_PRODUCTS, CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { isRankUnlocked, RANK_TIERS } from '../../data/ranks';
import {
  calculateProfitBreakdown,
  fmtMoney,
  previewIngredientImpact,
  simulateMix,
} from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { LabSubTabId } from '../../types';
import { AssetImage } from '../../components/ui/AssetImage';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { ProfitReceipt } from './ProfitReceipt';
import { RecipeSolverPanel } from './RecipeSolverPanel';
import { ShoppingListPanel } from './ShoppingListPanel';
import { CounterOfferPanel } from './CounterOfferPanel';
import { CompareRecipesPanel } from './CompareRecipesPanel';
import { RecipesView } from '../recipes/RecipesView';

const LAB_SUBTABS: { id: LabSubTabId; label: string; icon: typeof FlaskConical }[] = [
  { id: 'mix', label: 'Racik', icon: FlaskConical },
  { id: 'recipes', label: 'Buku Resep', icon: BookOpen },
  { id: 'solver', label: 'Auto-Solver', icon: Sparkles },
  { id: 'compare', label: 'Bandingkan', icon: ArrowLeftRight },
  { id: 'shopping', label: 'Belanja', icon: ShoppingCart },
  { id: 'nego', label: 'Nego Cepat', icon: Scale },
];

export function LabView() {
  const labSubTab = useAppStore((s) => s.labSubTab);
  const setLabSubTab = useAppStore((s) => s.setLabSubTab);
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const selectBaseProduct = useAppStore((s) => s.selectBaseProduct);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const addIngredient = useAppStore((s) => s.addIngredient);
  const removeMixStep = useAppStore((s) => s.removeMixStep);
  const undoMixStep = useAppStore((s) => s.undoMixStep);
  const resetMix = useAppStore((s) => s.resetMix);
  const labCalcMode = useAppStore((s) => s.labCalcMode);
  const filterLabByRank = useAppStore((s) => s.filterLabByRank);
  const setFilterLabByRank = useAppStore((s) => s.setFilterLabByRank);
  const customProdCosts = useAppStore((s) => s.customProdCosts);
  const packagingCost = useAppStore((s) => s.packagingCost);
  const markupMult = useAppStore((s) => s.markupMult);
  const curfewOn = useAppStore((s) => s.curfewOn);
  const profile = useActiveProfile();

  const [ingSearch, setIngSearch] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  const base = getBaseProduct(selectedBaseId);
  const sim = simulateMix(base, mixSequence);
  const prodCostUnit =
    customProdCosts[base.id] !== undefined ? customProdCosts[base.id] : base.defaultProdCost;
  const brk = calculateProfitBreakdown({
    base,
    sim,
    mode: labCalcMode,
    prodCostUnit,
    packagingCost,
    markupMult,
    curfewOn,
  });

  const currentRank =
    RANK_TIERS.find((r) => r.id === profile.currentRankId) || RANK_TIERS[RANK_TIERS.length - 1];

  const filteredIngredients = INGREDIENTS.filter((i) => {
    if (filterLabByRank && !isRankUnlocked(profile.currentRankId, i.unlockRankId)) return false;
    const q = ingSearch.trim().toLowerCase();
    if (!q) return true;
    return [i.name, i.baseEffect, ...Object.values(i.reactions)].join(' ').toLowerCase().includes(q);
  });

  return (
    <section className="space-y-4 animate-fade">
      {/* Clean Sub-tab Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {LAB_SUBTABS.map((t) => {
          const Icon = t.icon;
          const active = labSubTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setLabSubTab(t.id)}
              className={`whitespace-nowrap px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition border flex items-center gap-1.5 ${
                active
                  ? 'accent-pill-active'
                  : 'bg-[#0e1420] text-slate-300 border-[#1d293d] hover:border-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {labSubTab === 'recipes' && <RecipesView />}
      {labSubTab === 'solver' && <RecipeSolverPanel />}
      {labSubTab === 'compare' && <CompareRecipesPanel />}
      {labSubTab === 'shopping' && <ShoppingListPanel />}
      {labSubTab === 'nego' && <CounterOfferPanel />}

      {labSubTab === 'mix' && (
        <>
          {/* ==================== MOBILE ZERO-SCROLL STICKY LAB HUD ==================== */}
          {/* Pinned right at the top when scrolling ingredients on phone so you NEVER scroll back & forth! */}
          <div className="lg:hidden sticky top-0 z-20 -mx-3.5 px-3.5 pt-1 pb-2.5 bg-[#070a0f]/95 backdrop-blur-xl border-b border-[#1d293d] space-y-2">
            {/* Row 1: Price, Profit, Controls */}
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0 tabular-nums">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-extrabold text-white truncate">{base.name}</span>
                  <span className="font-mono text-base font-extrabold text-emerald-400">
                    ${sim.suggestedPrice}
                  </span>
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-[#131c2c] text-cyan-300 border border-[#26354d]">
                    {sim.effects.length}/8
                  </span>
                </div>
                <div className="text-xs text-slate-300 mt-0.5">
                  Profit HP ({brk.mult.toFixed(1)}×):{' '}
                  <b className="font-mono text-emerald-400">{fmtMoney(brk.finalProfit, true)}</b> • Modal{' '}
                  <b className="font-mono text-amber-400">{fmtMoney(brk.totalModal)}</b>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={undoMixStep}
                  disabled={mixSequence.length === 0}
                  className="p-2 rounded-xl bg-[#131c2c] border border-[#26354d] text-slate-200 disabled:opacity-35"
                  aria-label="Undo"
                >
                  <Undo2 className="w-4 h-4" />
                </button>
                <button
                  onClick={resetMix}
                  disabled={mixSequence.length === 0}
                  className="p-2 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-300 disabled:opacity-35"
                  aria-label="Reset"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSheetOpen(true)}
                  className="px-3 py-2 rounded-xl accent-pill-active text-xs font-extrabold flex items-center gap-1"
                >
                  <Receipt className="w-3.5 h-3.5" /> Struk
                </button>
              </div>
            </div>

            {/* Row 2: Live Horizontal Sequence Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {mixSequence.length === 0 ? (
                <span className="text-xs text-slate-400 py-0.5">
                  Tap bahan Gas-Mart di bawah — racikan langsung tampil di sini.
                </span>
              ) : (
                mixSequence.map((name, i) => (
                  <button
                    key={`${name}-${i}`}
                    onClick={() => removeMixStep(i)}
                    className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#131c2c] border border-[#26354d] text-xs font-bold text-slate-100"
                  >
                    <span className="font-mono text-emerald-400">{i + 1}.</span>
                    <span>{name}</span>
                    <X className="w-3 h-3 text-slate-400" />
                  </button>
                ))
              )}
            </div>

            {/* Row 3: Live Active Effects Chips */}
            {sim.effects.length > 0 && (
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {sim.effects.map((e) => {
                  const pct = Math.round((EFFECTS[e]?.mult || 0) * 100);
                  return (
                    <span
                      key={e}
                      className={`shrink-0 text-[11px] font-bold px-2 py-0.5 rounded-md border ${
                        pct === 0
                          ? 'bg-rose-500/15 border-rose-500/40 text-rose-300'
                          : pct >= 46
                            ? 'bg-amber-500/15 border-amber-500/45 text-amber-200'
                            : 'bg-[#0e1420] border-[#26354d] text-slate-200'
                      }`}
                    >
                      {e} +{pct}%
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Base Product & 16 Ingredients */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-5">
              {/* Base Product Selector */}
              <div className="bandar-surface rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-sm font-extrabold text-white uppercase tracking-wide">
                    1. Produk Dasar
                  </h2>
                  <span className="text-xs text-slate-400">Tap untuk ganti</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                  {BASE_PRODUCTS.map((p) => {
                    const st = CATEGORY_STYLES[p.category];
                    const active = p.id === selectedBaseId;
                    const pct = p.initialEffect
                      ? Math.round((EFFECTS[p.initialEffect]?.mult || 0) * 100)
                      : 0;
                    return (
                      <button
                        key={p.id}
                        onClick={() => selectBaseProduct(p.id)}
                        className={`text-left p-3 rounded-xl border transition ${
                          active ? st.active : 'bg-[#070a0f] border-[#1d293d] hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <AssetImage
                            slug={p.slug}
                            fallbackEmoji={st.icon}
                            boxClass="w-8 h-8 rounded-lg text-lg"
                          />
                          <span className="text-sm font-mono font-extrabold text-amber-400 tabular-nums">
                            ${p.basePrice}
                          </span>
                        </div>
                        <div className="text-sm font-extrabold text-white truncate">{p.name}</div>
                        <div
                          className={`text-xs mt-0.5 truncate ${
                            p.initialEffect ? st.text : 'text-slate-500'
                          }`}
                        >
                          {p.initialEffect ? `${p.initialEffect} +${pct}%` : 'Polos'}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 16 Gas-Mart Ingredients */}
              <div className="bandar-surface rounded-2xl p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5">
                  <div>
                    <h2 className="text-sm font-extrabold text-white uppercase tracking-wide">
                      2. Bahan Gas-Mart
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Glow <span className="text-emerald-400 font-bold">Hijau</span> = mutasi cuan •{' '}
                      <span className="text-rose-400 font-bold">Merah</span> = mutasi Zonk/Bahaya.
                    </p>
                  </div>
                  <div className="hidden lg:flex items-center gap-2">
                    <button
                      onClick={undoMixStep}
                      disabled={mixSequence.length === 0}
                      className="px-3 py-2 rounded-xl bg-[#131c2c] hover:bg-[#1a263b] border border-[#26354d] text-xs font-bold text-slate-200 transition disabled:opacity-40 flex items-center gap-1.5"
                    >
                      <Undo2 className="w-4 h-4" /> Undo
                    </button>
                    <button
                      onClick={resetMix}
                      disabled={mixSequence.length === 0}
                      className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/35 text-xs font-bold text-rose-300 transition disabled:opacity-40 flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" /> Reset
                    </button>
                  </div>
                </div>

                {/* Search + Rank Filter */}
                <div className="flex flex-col sm:flex-row gap-2.5 mb-3.5">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                    <input
                      type="text"
                      value={ingSearch}
                      onChange={(e) => setIngSearch(e.target.value)}
                      placeholder="Cari bahan atau efek mutasi..."
                      className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition"
                    />
                  </div>
                  <button
                    onClick={() => setFilterLabByRank(!filterLabByRank)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border transition flex items-center justify-center gap-1.5 shrink-0 ${
                      filterLabByRank
                        ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                        : 'bg-[#070a0f] border-[#26354d] text-slate-300'
                    }`}
                  >
                    <Shield className="w-4 h-4" />
                    {filterLabByRank ? `Filter: ${currentRank.name}` : 'Semua Rank'}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                  {filteredIngredients.map((ing) => {
                    const impact = previewIngredientImpact(
                      base,
                      sim.effects,
                      sim.suggestedPrice,
                      ing
                    );
                    const hasMut = impact.mutations.length > 0;
                    const isWarn = hasMut && (impact.createsZonkOrDanger || impact.netDelta < 0);
                    const isGood = hasMut && !isWarn;
                    const pct = Math.round((EFFECTS[ing.baseEffect]?.mult || 0) * 100);

                    return (
                      <button
                        key={ing.slug}
                        onClick={() => addIngredient(ing.name)}
                        className={`text-left p-3 rounded-xl border transition active:scale-95 flex flex-col justify-between ${
                          isGood
                            ? 'bg-emerald-500/10 border-emerald-500/55 mutation-glow-good'
                            : isWarn
                              ? 'bg-rose-500/10 border-rose-500/55 mutation-glow-warn'
                              : 'bg-[#070a0f] border-[#1d293d] hover:border-slate-500'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1.5">
                            <AssetImage
                              slug={ing.slug}
                              fallbackEmoji={ing.icon}
                              boxClass="w-8 h-8 rounded-lg text-lg"
                            />
                            <div className="text-right tabular-nums">
                              <div className="text-xs font-mono font-extrabold text-amber-400">
                                ${ing.cost}
                              </div>
                              <div
                                className={`text-[11px] font-mono font-bold ${
                                  impact.priceDelta > 0
                                    ? 'text-emerald-400'
                                    : impact.priceDelta < 0
                                      ? 'text-rose-400'
                                      : 'text-slate-500'
                                }`}
                              >
                                {fmtMoney(impact.priceDelta, true)}
                              </div>
                            </div>
                          </div>
                          <div className="text-sm font-extrabold text-white leading-tight">
                            {ing.name}
                          </div>
                          <div
                            className={`text-xs mt-0.5 ${
                              pct === 0 ? 'text-rose-400 font-semibold' : 'text-slate-400'
                            }`}
                          >
                            {ing.baseEffect} +{pct}%
                          </div>
                        </div>

                        {hasMut && (
                          <div
                            className={`mt-2 pt-1.5 border-t ${
                              isWarn ? 'border-rose-500/30' : 'border-emerald-500/30'
                            }`}
                          >
                            <span
                              className={`inline-flex items-center gap-1 text-[11px] font-bold px-1.5 py-0.5 rounded leading-tight ${
                                isWarn
                                  ? 'text-rose-200 bg-rose-500/20'
                                  : 'text-emerald-200 bg-emerald-500/20'
                              }`}
                            >
                              <Zap className="w-3 h-3 shrink-0" />
                              {impact.mutations[0].from} → {impact.mutations[0].to}
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column (Desktop): Full Profit Receipt & Timeline */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-5">
              <div className="bandar-surface rounded-2xl p-5">
                <ProfitReceipt />
              </div>
            </div>
          </div>

          {/* Mobile Bottom Sheet with Full Struk & Timeline */}
          <BottomSheet
            open={sheetOpen}
            onClose={() => setSheetOpen(false)}
            title={`Struk & Timeline — ${base.name}`}
            subtitle={`${mixSequence.length} bahan • ${sim.effects.length}/8 efek • Harga Saran $${sim.suggestedPrice}`}
          >
            <ProfitReceipt />
          </BottomSheet>
        </>
      )}
    </section>
  );
}

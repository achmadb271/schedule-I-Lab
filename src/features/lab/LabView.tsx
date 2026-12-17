import { useState } from 'react';
import {
  ChevronUp,
  FlaskConical,
  Scale,
  Search,
  ShoppingCart,
  Sparkles,
  Trash2,
  Undo2,
  Zap,
} from 'lucide-react';
import { EFFECTS } from '../../data/effects';
import { INGREDIENTS } from '../../data/ingredients';
import { BASE_PRODUCTS, CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { calculateProfitBreakdown, fmtMoney, previewMutations, simulateMix } from '../../lib/mixEngine';
import { useAppStore } from '../../store/useAppStore';
import type { LabSubTabId } from '../../types';
import { AssetImage } from '../../components/ui/AssetImage';
import { BottomSheet } from '../../components/ui/BottomSheet';
import { ProfitReceipt } from './ProfitReceipt';
import { RecipeSolverPanel } from './RecipeSolverPanel';
import { ShoppingListPanel } from './ShoppingListPanel';
import { CounterOfferPanel } from './CounterOfferPanel';

const LAB_SUBTABS: { id: LabSubTabId; label: string; icon: typeof FlaskConical }[] = [
  { id: 'mix', label: 'Lab Racik', icon: FlaskConical },
  { id: 'solver', label: 'Auto-Solver', icon: Sparkles },
  { id: 'shopping', label: 'Belanja Gas-Mart', icon: ShoppingCart },
  { id: 'nego', label: 'Kalkulator Nego', icon: Scale },
];

export function LabView() {
  const labSubTab = useAppStore((s) => s.labSubTab);
  const setLabSubTab = useAppStore((s) => s.setLabSubTab);
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const selectBaseProduct = useAppStore((s) => s.selectBaseProduct);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const addIngredient = useAppStore((s) => s.addIngredient);
  const undoMixStep = useAppStore((s) => s.undoMixStep);
  const resetMix = useAppStore((s) => s.resetMix);
  const labCalcMode = useAppStore((s) => s.labCalcMode);
  const customProdCosts = useAppStore((s) => s.customProdCosts);
  const packagingCost = useAppStore((s) => s.packagingCost);
  const markupMult = useAppStore((s) => s.markupMult);
  const curfewOn = useAppStore((s) => s.curfewOn);

  const [ingSearch, setIngSearch] = useState('');
  const [sheetOpen, setSheetOpen] = useState(false);

  const base = getBaseProduct(selectedBaseId);
  const sim = simulateMix(base, mixSequence);
  const prodCostUnit = customProdCosts[base.id] !== undefined ? customProdCosts[base.id] : base.defaultProdCost;
  const brk = calculateProfitBreakdown({
    base,
    sim,
    mode: labCalcMode,
    prodCostUnit,
    packagingCost,
    markupMult,
    curfewOn,
  });

  const filteredIngredients = INGREDIENTS.filter((i) => {
    const q = ingSearch.trim().toLowerCase();
    if (!q) return true;
    return [i.name, i.baseEffect, ...Object.values(i.reactions)].join(' ').toLowerCase().includes(q);
  });

  return (
    <section className="space-y-4 sm:space-y-5 animate-fade">
      {/* Lab Tool Sub-tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {LAB_SUBTABS.map((t) => {
          const Icon = t.icon;
          const active = labSubTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setLabSubTab(t.id)}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition border flex items-center gap-1.5 ${
                active
                  ? 'bg-emerald-500 text-[#090d16] border-emerald-500 shadow-sm shadow-emerald-500/20'
                  : 'bg-[#111827] text-slate-300 border-[#1f2d42] hover:border-slate-500'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {t.label}
            </button>
          );
        })}
      </div>

      {labSubTab === 'solver' && <RecipeSolverPanel />}
      {labSubTab === 'shopping' && <ShoppingListPanel />}
      {labSubTab === 'nego' && <CounterOfferPanel />}

      {labSubTab === 'mix' && (
        <>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left Column: Base Product & 16 Ingredients */}
            <div className="lg:col-span-6 xl:col-span-7 space-y-5">
              {/* Base Product Grid */}
              <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <h2 className="text-sm font-extrabold text-slate-100 uppercase tracking-wide">
                    1. Pilih Produk Dasar
                  </h2>
                  <span className="text-[11px] text-slate-400">7 Produk • Tap untuk ganti</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                  {BASE_PRODUCTS.map((p) => {
                    const st = CATEGORY_STYLES[p.category];
                    const active = p.id === selectedBaseId;
                    const pct = p.initialEffect ? Math.round((EFFECTS[p.initialEffect]?.mult || 0) * 100) : 0;
                    return (
                      <button
                        key={p.id}
                        onClick={() => selectBaseProduct(p.id)}
                        className={`text-left p-2.5 rounded-xl border transition ${
                          active ? st.active : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <AssetImage
                            slug={p.slug}
                            fallbackEmoji={st.icon}
                            boxClass="w-7 h-7 rounded-lg text-base"
                          />
                          <span className="text-xs font-mono font-bold text-slate-300 tabular-nums">
                            ${p.basePrice}
                          </span>
                        </div>
                        <div className="text-xs font-bold text-slate-100 truncate">{p.name}</div>
                        <div
                          className={`text-[10px] mt-0.5 truncate ${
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
              <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3.5">
                  <div>
                    <h2 className="text-sm font-extrabold text-slate-100 uppercase tracking-wide">
                      2. Tambah Bahan Gas-Mart
                    </h2>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Kartu menyala <span className="text-emerald-400 font-semibold">hijau</span> memicu mutasi efek.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={undoMixStep}
                      disabled={mixSequence.length === 0}
                      className="px-3 py-1.5 rounded-xl bg-[#1a2436] hover:bg-slate-700 border border-[#1f2d42] text-xs font-semibold text-slate-200 transition disabled:opacity-40 flex items-center gap-1"
                    >
                      <Undo2 className="w-3.5 h-3.5" /> Undo
                    </button>
                    <button
                      onClick={resetMix}
                      disabled={mixSequence.length === 0}
                      className="px-3 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-semibold text-rose-400 transition disabled:opacity-40 flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Reset
                    </button>
                  </div>
                </div>

                <div className="relative mb-3.5">
                  <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={ingSearch}
                    onChange={(e) => setIngSearch(e.target.value)}
                    placeholder="Cari bahan atau efek mutasi..."
                    className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
                  />
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {filteredIngredients.map((ing) => {
                    const muts = previewMutations(sim.effects, ing);
                    const hasMut = muts.length > 0;
                    const pct = Math.round((EFFECTS[ing.baseEffect]?.mult || 0) * 100);
                    return (
                      <button
                        key={ing.slug}
                        onClick={() => addIngredient(ing.name)}
                        className={`text-left p-2.5 rounded-xl border transition active:scale-95 flex flex-col justify-between ${
                          hasMut
                            ? 'bg-emerald-500/10 border-emerald-500/50 mutation-glow'
                            : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between mb-1">
                            <AssetImage
                              slug={ing.slug}
                              fallbackEmoji={ing.icon}
                              boxClass="w-7 h-7 rounded-lg text-base"
                            />
                            <span className="text-xs font-mono font-bold text-amber-400 tabular-nums">
                              ${ing.cost}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-slate-100 leading-tight">{ing.name}</div>
                          <div
                            className={`text-[10px] mt-0.5 ${
                              pct === 0 ? 'text-rose-400' : 'text-slate-400'
                            }`}
                          >
                            {ing.baseEffect} +{pct}%
                          </div>
                        </div>
                        {hasMut && (
                          <div className="mt-2 pt-1.5 border-t border-emerald-500/25">
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-300 bg-emerald-500/15 px-1.5 py-0.5 rounded leading-tight">
                              <Zap className="w-2.5 h-2.5 shrink-0" /> {muts[0].from} → {muts[0].to}
                            </span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Column (Desktop): Full Profit Receipt */}
            <div className="hidden lg:block lg:col-span-6 xl:col-span-5">
              <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-5">
                <ProfitReceipt />
              </div>
            </div>
          </div>

          {/* Mobile Sticky Mini Profit Bar (always visible above mobile bottom nav!) */}
          <div className="lg:hidden fixed bottom-[62px] inset-x-0 z-30 px-3 pb-2 pointer-events-none">
            <button
              onClick={() => setSheetOpen(true)}
              className="pointer-events-auto w-full max-w-md mx-auto bg-[#111827]/95 backdrop-blur-xl border border-emerald-500/50 rounded-2xl px-3.5 py-2.5 shadow-2xl shadow-black/60 flex items-center justify-between gap-3 active:scale-[0.99] transition"
            >
              <div className="flex items-center gap-2.5 min-w-0 text-left">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center font-mono text-xs font-extrabold text-emerald-400 shrink-0 tabular-nums">
                  {sim.effects.length}/8
                </div>
                <div className="min-w-0 tabular-nums">
                  <div className="text-xs font-extrabold text-slate-100 truncate">
                    {base.name} • <span className="text-emerald-400 font-mono">${sim.suggestedPrice}</span>
                  </div>
                  <div className="text-[11px] text-slate-400 truncate">
                    Profit HP: <b className="text-emerald-300 font-mono">{fmtMoney(brk.finalProfit, true)}</b> • {mixSequence.length} bahan
                  </div>
                </div>
              </div>
              <span className="px-2.5 py-1.5 rounded-xl bg-emerald-500 text-[#090d16] font-extrabold text-[11px] flex items-center gap-1 shrink-0">
                Struk <ChevronUp className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          {/* Mobile Bottom Sheet with Full Receipt */}
          <BottomSheet
            open={sheetOpen}
            onClose={() => setSheetOpen(false)}
            title={`Struk Profit — ${base.name}`}
            subtitle={`${mixSequence.length} bahan • ${sim.effects.length}/8 efek • Harga Saran $${sim.suggestedPrice}`}
          >
            <ProfitReceipt />
          </BottomSheet>
        </>
      )}
    </section>
  );
}

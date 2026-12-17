import { useMemo, useState } from 'react';
import { FlaskConical, Sparkles, Target, TrendingUp, X } from 'lucide-react';
import { EFFECT_NAMES, EFFECTS } from '../../data/effects';
import { BASE_PRODUCTS, CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { NPC_DIRECTORY } from '../../data/dealers';
import { fmtMoney } from '../../lib/mixEngine';
import { solveMaxProfit, solveTargetEffects } from '../../lib/recipeSolver';
import { useAppStore } from '../../store/useAppStore';

export function RecipeSolverPanel() {
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const selectBaseProduct = useAppStore((s) => s.selectBaseProduct);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const solverTargetEffects = useAppStore((s) => s.solverTargetEffects);
  const solverNpcLabel = useAppStore((s) => s.solverNpcLabel);
  const setSolverTargetEffects = useAppStore((s) => s.setSolverTargetEffects);
  const openSolverForEffects = useAppStore((s) => s.openSolverForEffects);

  const [mode, setMode] = useState<'profit' | 'effects'>(
    solverTargetEffects.length > 0 ? 'effects' : 'profit'
  );
  const [maxSteps, setMaxSteps] = useState(3);
  const [avoidDanger, setAvoidDanger] = useState(true);
  const [effectFilter, setEffectFilter] = useState('');

  const base = getBaseProduct(selectedBaseId);
  const vipNpcs = useMemo(() => NPC_DIRECTORY.filter((n) => n.isVip), []);

  const results = useMemo(() => {
    if (mode === 'profit') {
      return solveMaxProfit(base, maxSteps, avoidDanger, 6);
    }
    if (solverTargetEffects.length === 0) return [];
    return solveTargetEffects(base, solverTargetEffects, Math.min(maxSteps, 5), 6);
  }, [base, mode, maxSteps, avoidDanger, solverTargetEffects]);

  const toggleEffect = (eff: string) => {
    if (solverTargetEffects.includes(eff)) {
      setSolverTargetEffects(solverTargetEffects.filter((e) => e !== eff));
    } else if (solverTargetEffects.length < 4) {
      setSolverTargetEffects([...solverTargetEffects, eff]);
    }
  };

  const filteredEffectList = EFFECT_NAMES.filter(
    (e) => !effectFilter.trim() || e.toLowerCase().includes(effectFilter.toLowerCase())
  );

  return (
    <div className="space-y-5 animate-fade">
      {/* Header & Mode Switch */}
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-400" /> Auto-Recipe Solver (Reverse Mix Finder)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Cari racikan profit tertinggi otomatis atau temukan urutan bahan tercepat untuk efek target / selera NPC VIP.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-1 bg-[#090d16] p-1 rounded-xl border border-[#1f2d42] shrink-0">
            <button
              onClick={() => setMode('profit')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                mode === 'profit' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" /> Profit Tertinggi
            </button>
            <button
              onClick={() => setMode('effects')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition ${
                mode === 'effects' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Target className="w-3.5 h-3.5" /> Efek Target / NPC
            </button>
          </div>
        </div>

        {/* Base Product Picker + Max Ingredients */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-[#1f2d42]">
          <div className="lg:col-span-8">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              1. Produk Dasar
            </div>
            <div className="flex flex-wrap gap-1.5">
              {BASE_PRODUCTS.map((p) => {
                const st = CATEGORY_STYLES[p.category];
                const active = p.id === selectedBaseId;
                return (
                  <button
                    key={p.id}
                    onClick={() => selectBaseProduct(p.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                      active
                        ? st.active + ' text-slate-100'
                        : 'bg-[#090d16] border-[#1f2d42] text-slate-400 hover:text-slate-100'
                    }`}
                  >
                    {st.icon} {p.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-400">
              <span>2. Maksimal Bahan</span>
              <span className="font-mono text-emerald-400">{maxSteps} Bahan</span>
            </div>
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  onClick={() => setMaxSteps(n)}
                  className={`py-1.5 rounded-xl text-xs font-mono font-bold border transition ${
                    maxSteps === n
                      ? 'bg-emerald-500 text-[#090d16] border-emerald-500'
                      : 'bg-[#090d16] text-slate-300 border-[#1f2d42] hover:border-slate-500'
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            {mode === 'profit' && (
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={avoidDanger}
                  onChange={(e) => setAvoidDanger(e.target.checked)}
                  className="accent-emerald-500 w-3.5 h-3.5"
                />
                Hindari efek berbahaya (Explosive / Lethal)
              </label>
            )}
          </div>
        </div>

        {/* Target Effect Picker */}
        {mode === 'effects' && (
          <div className="pt-3 border-t border-[#1f2d42] space-y-3">
            {/* Quick VIP NPC Presets */}
            <div>
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1.5">
                Preset Cepat: Selera VIP NPC & Utility
              </div>
              <div className="flex flex-wrap gap-1.5">
                <button
                  onClick={() => openSolverForEffects(['Athletic', 'Anti-Gravity', 'Sneaky'], 'Ninja Parkour')}
                  className="px-2.5 py-1 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-200 text-[11px] font-bold"
                >
                  🥷 Ninja Parkour
                </button>
                {vipNpcs.slice(0, 8).map((npc) => (
                  <button
                    key={npc.name}
                    onClick={() => openSolverForEffects([...npc.favorites], npc.name)}
                    className="px-2.5 py-1 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 text-amber-200 text-[11px] font-semibold"
                  >
                    ⭐ {npc.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Selected Targets */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-300">
                Target Efek ({solverTargetEffects.length}/4)
                {solverNpcLabel ? ` • ${solverNpcLabel}` : ''}:
              </span>
              {solverTargetEffects.length === 0 ? (
                <span className="text-xs text-slate-500">Pilih 1–4 efek di bawah...</span>
              ) : (
                solverTargetEffects.map((e) => (
                  <span
                    key={e}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold"
                  >
                    {e}
                    <button onClick={() => toggleEffect(e)} className="hover:text-white">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>

            <input
              type="text"
              value={effectFilter}
              onChange={(e) => setEffectFilter(e.target.value)}
              placeholder="Filter 34 efek..."
              className="w-full sm:w-64 bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-1.5 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />

            <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-2 rounded-xl bg-[#090d16] border border-[#1f2d42]">
              {filteredEffectList.map((eff) => {
                const selected = solverTargetEffects.includes(eff);
                const pct = Math.round((EFFECTS[eff]?.mult || 0) * 100);
                return (
                  <button
                    key={eff}
                    onClick={() => toggleEffect(eff)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${
                      selected
                        ? 'bg-emerald-500 text-[#090d16] border-emerald-500 font-bold'
                        : 'bg-[#111827] text-slate-300 border-[#1f2d42] hover:border-slate-500'
                    }`}
                  >
                    {eff} <span className="font-mono opacity-75">+{pct}%</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {results.length === 0 ? (
          <div className="col-span-full bg-[#111827] border border-[#1f2d42] rounded-2xl p-10 text-center text-xs sm:text-sm text-slate-400">
            {mode === 'effects'
              ? 'Pilih minimal 1 efek target (atau klik preset NPC VIP di atas) untuk mulai mencari kombinasi bahan.'
              : 'Tidak ada kombinasi ditemukan.'}
          </div>
        ) : (
          results.map((r, idx) => (
            <div
              key={`${r.ingredients.join('-')}-${idx}`}
              className="bg-[#111827] border border-[#1f2d42] hover:border-emerald-500/45 rounded-2xl p-4 flex flex-col justify-between gap-3 transition"
            >
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                        #{idx + 1} • {r.ingredients.length} Bahan
                      </span>
                      {mode === 'effects' && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
                          Cocok {r.matchedTargets.length}/{solverTargetEffects.length} Target
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-slate-400 mt-1">
                      Pengali <b className="text-emerald-400 font-mono">+{Math.round(r.totalMultiplier * 100)}%</b> • Modal Bahan <b className="text-amber-400 font-mono">${r.ingCost}</b>
                    </div>
                  </div>
                  <div className="text-right shrink-0 tabular-nums">
                    <div className="text-lg font-mono font-extrabold text-emerald-400">
                      ${r.suggestedPrice}
                    </div>
                    <div className="text-[11px] font-mono text-slate-400">
                      Net {fmtMoney(r.netProfit, true)}
                    </div>
                  </div>
                </div>

                {/* Sequence */}
                <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-2.5 flex flex-wrap items-center gap-1 text-xs">
                  {r.ingredients.map((ing, i) => (
                    <span key={`${ing}-${i}`} className="inline-flex items-center gap-1">
                      <span className="px-2 py-0.5 rounded bg-[#1a2436] text-slate-100 font-semibold">
                        {ing}
                      </span>
                      {i < r.ingredients.length - 1 && <span className="text-slate-500">→</span>}
                    </span>
                  ))}
                </div>

                {/* Effects */}
                <div className="flex flex-wrap gap-1">
                  {r.effects.map((e) => {
                    const hit = solverTargetEffects.includes(e);
                    return (
                      <span
                        key={e}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${
                          hit
                            ? 'bg-amber-500/20 border-amber-400 text-amber-200'
                            : 'bg-[#090d16] border-[#1f2d42] text-slate-300'
                        }`}
                      >
                        {hit ? '★ ' : ''}
                        {e}
                      </span>
                    );
                  })}
                </div>
              </div>

              <button
                onClick={() => loadRecipeIntoLab(base.id, r.ingredients)}
                className="w-full py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-extrabold text-xs transition flex items-center justify-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5" /> Muat ke Lab Racik
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

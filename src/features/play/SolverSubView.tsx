import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Crown,
  FlaskConical,
  ShieldAlert,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { Pagination, usePagination } from '../../components/ui/Pagination';
import { EFFECT_LIST, EFFECTS } from '../../data/effects';
import { BASE_PRODUCTS, getBaseProduct } from '../../data/products';
import { DISTRICTS } from '../../data/world';
import { fmtMoney } from '../../lib/mixEngine';
import { solveMaxProfit, solveTargetEffects } from '../../lib/recipeSolver';
import { useAppStore } from '../../store/useAppStore';

interface SolverSubViewProps {
  onLoadedToLab: () => void;
}

export function SolverSubView({ onLoadedToLab }: SolverSubViewProps) {
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const solverTargetEffects = useAppStore((s) => s.solverTargetEffects);
  const solverNpcLabel = useAppStore((s) => s.solverNpcLabel);
  const setSolverPreset = useAppStore((s) => s.setSolverPreset);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);

  const [mode, setMode] = useState<'profit' | 'target'>(
    solverTargetEffects.length > 0 ? 'target' : 'profit'
  );
  const [baseId, setBaseId] = useState<string>(selectedBaseId);
  const [maxStepsProfit, setMaxStepsProfit] = useState<number>(4);
  const [maxStepsTarget, setMaxStepsTarget] = useState<number>(4);
  const [avoidDanger, setAvoidDanger] = useState<boolean>(true);
  const [effectSearch, setEffectSearch] = useState('');

  // Keep target mode synced if solverTargetEffects came in from Cari NPC
  const effectiveMode =
    solverNpcLabel && solverTargetEffects.length > 0 && mode === 'profit' ? 'target' : mode;

  const base = getBaseProduct(baseId);

  const vipNpcs = useMemo(() => {
    const list: { name: string; district: string; favorites: [string, string, string] }[] = [];
    for (const d of DISTRICTS) {
      for (const npc of d.npcs) {
        if (npc.isVip) {
          list.push({ name: npc.name, district: d.name, favorites: npc.favorites });
        }
      }
    }
    return list;
  }, []);

  const profitResults = useMemo(() => {
    if (effectiveMode !== 'profit') return [];
    return solveMaxProfit(base, maxStepsProfit, avoidDanger, 6);
  }, [effectiveMode, base, maxStepsProfit, avoidDanger]);

  const targetResults = useMemo(() => {
    if (effectiveMode !== 'target' || solverTargetEffects.length === 0) return [];
    return solveTargetEffects(base, solverTargetEffects, maxStepsTarget, 6);
  }, [effectiveMode, base, solverTargetEffects, maxStepsTarget]);

  const results = effectiveMode === 'profit' ? profitResults : targetResults;

  const filteredEffects = useMemo(() => {
    const q = effectSearch.trim().toLowerCase();
    if (!q) return EFFECT_LIST;
    return EFFECT_LIST.filter(
      (e) => e.name.toLowerCase().includes(q) || e.tier.toLowerCase().includes(q)
    );
  }, [effectSearch]);

  const resultsPager = usePagination(
    results,
    10,
    `${effectiveMode}-${base.id}-${maxStepsProfit}-${maxStepsTarget}-${solverTargetEffects.join('|')}`
  );

  const toggleTargetEffect = (name: string) => {
    const exists = solverTargetEffects.includes(name);
    if (exists) {
      setSolverPreset(
        solverTargetEffects.filter((e) => e !== name),
        null
      );
    } else if (solverTargetEffects.length < 4) {
      setSolverPreset([...solverTargetEffects, name], null);
    }
  };

  return (
    <div className="space-y-5">
      {/* Mode Switch + Controls Card */}
      <div className="p-4 rounded-2xl atlas-surface space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-lg atlas-text flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[var(--accent)]" strokeWidth={1.75} />
              <span>Auto-Solver Resep</span>
            </h2>
            <p className="text-xs atlas-text-2 mt-0.5">
              Pencarian otomatis kombinasi bahan optimal untuk profit maksimal atau kecocokan efek VIP NPC.
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl atlas-elevated self-start">
            <button
              type="button"
              onClick={() => {
                setMode('profit');
                if (solverNpcLabel) setSolverPreset(solverTargetEffects, null);
              }}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                effectiveMode === 'profit'
                  ? 'atlas-btn-accent'
                  : 'atlas-text-2 hover:text-[var(--text-primary)]'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Profit Max</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('target')}
              className={`min-h-[38px] px-3 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                effectiveMode === 'target'
                  ? 'atlas-btn-accent'
                  : 'atlas-text-2 hover:text-[var(--text-primary)]'
              }`}
            >
              <Target className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Target Efek / VIP</span>
            </button>
          </div>
        </div>

        {/* Base Product Selector */}
        <div className="space-y-1.5">
          <span className="text-xs font-semibold uppercase tracking-wider atlas-muted">
            Produk Dasar
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
            {BASE_PRODUCTS.map((p) => {
              const active = p.id === baseId;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setBaseId(p.id)}
                  className={`p-2 rounded-xl text-left flex items-center gap-2 min-h-[46px] transition ${
                    active
                      ? 'atlas-pill-accent font-semibold'
                      : 'atlas-subtle atlas-text-2 hover:border-[var(--border-strong)]'
                  }`}
                >
                  <AssetImage slug={p.slug} label={p.name} boxClass="w-7 h-7 rounded-lg text-[10px]" />
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">{p.name}</div>
                    <div className="text-[10px] font-mono tabular-nums opacity-80">${p.basePrice}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {effectiveMode === 'profit' ? (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[var(--border-hairline)]">
            <div className="space-y-1.5">
              <span className="text-xs font-semibold atlas-text-2 block">Jumlah Langkah Bahan</span>
              <div className="flex items-center gap-1.5">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setMaxStepsProfit(n)}
                    className={`min-w-[40px] min-h-[38px] rounded-lg font-mono text-xs font-semibold transition ${
                      maxStepsProfit === n
                        ? 'atlas-btn-accent'
                        : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <label className="inline-flex items-center gap-2.5 p-2.5 rounded-xl atlas-subtle cursor-pointer min-h-[42px]">
              <ShieldAlert className="w-4 h-4 text-[var(--danger)] shrink-0" strokeWidth={1.75} />
              <span className="text-xs font-medium atlas-text">Hindari Explosive & Lethal</span>
              <input
                type="checkbox"
                checked={avoidDanger}
                onChange={(e) => setAvoidDanger(e.target.checked)}
                className="w-4 h-4 accent-[var(--accent)]"
              />
            </label>
          </div>
        ) : (
          <div className="space-y-3 pt-2 border-t border-[var(--border-hairline)]">
            {/* Active NPC Banner or VIP Preset Picker */}
            <div className="grid sm:grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label htmlFor="vip-preset-select" className="text-xs font-semibold atlas-text-2 block">
                  Preset Cepat VIP NPC
                </label>
                <select
                  id="vip-preset-select"
                  value={solverNpcLabel || ''}
                  onChange={(e) => {
                    const found = vipNpcs.find((v) => v.name === e.target.value);
                    if (found) setSolverPreset([...found.favorites], found.name);
                  }}
                  className="w-full min-h-[42px] px-3 rounded-xl atlas-subtle text-sm atlas-text focus:outline-none focus:border-[var(--accent)]"
                >
                  <option value="">— Pilih VIP untuk isi 3 efek favorit —</option>
                  {vipNpcs.map((v) => (
                    <option key={v.name} value={v.name}>
                      {v.name} ({v.district}) — {v.favorites.join(', ')}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-semibold atlas-text-2 block">Maksimal Langkah Bahan</span>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setMaxStepsTarget(n)}
                      className={`flex-1 min-h-[42px] rounded-xl font-mono text-xs font-semibold transition ${
                        maxStepsTarget === n
                          ? 'atlas-btn-accent'
                          : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Selected Target Chips */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 flex-wrap">
                {solverNpcLabel && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold atlas-pill-accent">
                    <Crown className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>{solverNpcLabel}</span>
                  </span>
                )}
                {solverTargetEffects.length === 0 ? (
                  <span className="text-xs atlas-muted">
                    Pilih 1–4 efek target di bawah untuk mencari rantai bahan tercepat.
                  </span>
                ) : (
                  solverTargetEffects.map((eff) => (
                    <button
                      key={eff}
                      type="button"
                      onClick={() => toggleTargetEffect(eff)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold atlas-pill-profit"
                    >
                      <span>{eff}</span>
                      <X className="w-3 h-3" strokeWidth={2} />
                    </button>
                  ))
                )}
              </div>

              {solverTargetEffects.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSolverPreset([], null)}
                  className="text-xs atlas-muted hover:text-[var(--danger)] font-medium transition"
                >
                  Hapus Target
                </button>
              )}
            </div>

            {/* Searchable Effect Picker */}
            <div className="space-y-2">
              <input
                type="text"
                value={effectSearch}
                onChange={(e) => setEffectSearch(e.target.value)}
                placeholder="Cari efek (contoh: Anti-Gravity, Zombifying, Shrinking)..."
                className="w-full min-h-[40px] px-3 rounded-xl atlas-subtle text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
              />
              <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto p-1">
                {filteredEffects.map((e) => {
                  const selected = solverTargetEffects.includes(e.name);
                  return (
                    <button
                      key={e.slug}
                      type="button"
                      onClick={() => toggleTargetEffect(e.name)}
                      disabled={!selected && solverTargetEffects.length >= 4}
                      className={`px-2.5 py-1.5 rounded-lg text-xs font-medium inline-flex items-center gap-1.5 transition disabled:opacity-40 ${
                        selected
                          ? 'atlas-btn-accent font-semibold'
                          : 'atlas-subtle atlas-text-2 hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {selected && <Check className="w-3 h-3" strokeWidth={2.5} />}
                      <span>{e.name}</span>
                      <span className="font-mono text-[10px] opacity-80">
                        +{Math.round(e.mult * 100)}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results List */}
      <div id="solver-results-list" className="scroll-mt-24 space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-display font-bold text-base atlas-text">
            {effectiveMode === 'profit'
              ? `Top ${results.length} Kombinasi Profit (${base.name}, ${maxStepsProfit} Bahan)`
              : `Hasil Pencarian Target Efek (${results.length} Kandidat)`}
          </h3>
          <span className="text-xs font-mono atlas-muted">Modal Prod: ${base.defaultProdCost}/u</span>
        </div>

        {results.length === 0 ? (
          <div className="p-8 rounded-2xl atlas-surface text-center space-y-2">
            <p className="text-sm font-semibold atlas-text">
              {effectiveMode === 'target' && solverTargetEffects.length === 0
                ? 'Pilih minimal 1 efek target atau VIP NPC di atas'
                : 'Tidak ditemukan kombinasi yang cocok dalam batas langkah ini'}
            </p>
            <p className="text-xs atlas-muted">
              Coba tambah jumlah langkah bahan (hingga 5) atau ganti produk dasar.
            </p>
          </div>
        ) : (
          <>
          <div className="grid md:grid-cols-2 gap-3">
            {resultsPager.pageItems.map((res, idx) => {
              const globalRank = resultsPager.startIndex + idx;
              return (
              <div
                key={`${res.ingredients.join('-')}-${globalRank}`}
                className="p-4 rounded-2xl atlas-surface flex flex-col justify-between gap-3"
              >
                <div className="space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-lg font-mono text-xs font-bold flex items-center justify-center ${
                          globalRank === 0 ? 'atlas-btn-accent' : 'atlas-elevated atlas-text-2'
                        }`}
                      >
                        #{globalRank + 1}
                      </span>
                      <span className="font-mono text-xs font-semibold atlas-text-2">
                        {res.ingredients.length} Bahan • +{Math.round(res.totalMultiplier * 100)}%
                      </span>
                    </div>

                    {effectiveMode === 'target' && (
                      <span className="px-2 py-0.5 rounded-md text-[11px] font-semibold atlas-pill-profit">
                        Cocok {res.matchedTargets.length}/{solverTargetEffects.length}
                      </span>
                    )}
                  </div>

                  {/* Ingredient Sequence */}
                  <div className="flex flex-wrap items-center gap-1">
                    {res.ingredients.map((ing, i) => (
                      <span key={`${ing}-${i}`} className="inline-flex items-center gap-1">
                        <span className="px-2 py-1 rounded-lg atlas-elevated text-xs font-semibold atlas-text">
                          {ing}
                        </span>
                        {i < res.ingredients.length - 1 && (
                          <ArrowRight className="w-3 h-3 atlas-muted" strokeWidth={1.75} />
                        )}
                      </span>
                    ))}
                  </div>

                  {/* Resulting Effects */}
                  <div className="flex flex-wrap gap-1">
                    {res.effects.map((eff) => {
                      const isMatch = res.matchedTargets.includes(eff);
                      const mult = EFFECTS[eff]?.mult ?? 0;
                      return (
                        <span
                          key={eff}
                          className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${
                            isMatch
                              ? 'atlas-pill-profit font-semibold'
                              : mult === 0
                                ? 'atlas-pill-danger'
                                : 'atlas-subtle atlas-text-2'
                          }`}
                        >
                          {eff}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Metrics + Load Button */}
                <div className="pt-3 border-t border-[var(--border-hairline)] flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 text-xs">
                    <div>
                      <div className="atlas-muted text-[10px] uppercase">Saran</div>
                      <div className="font-mono font-bold tabular-nums atlas-text">
                        {fmtMoney(res.suggestedPrice)}
                      </div>
                    </div>
                    <div>
                      <div className="atlas-muted text-[10px] uppercase">Bahan</div>
                      <div className="font-mono font-semibold tabular-nums atlas-text-2">
                        {fmtMoney(res.ingCost)}
                      </div>
                    </div>
                    <div>
                      <div className="atlas-muted text-[10px] uppercase">Profit</div>
                      <div className="font-mono font-bold tabular-nums text-[var(--profit)]">
                        {fmtMoney(res.netProfit, true)}
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      loadRecipeIntoLab(base.id, res.ingredients);
                      onLoadedToLab();
                    }}
                    className="min-h-[40px] px-3 rounded-xl atlas-btn-accent text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition"
                  >
                    <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Muat ke Lab</span>
                  </button>
                </div>
              </div>
              );
            })}
          </div>

          <Pagination
            page={resultsPager.page}
            totalPages={resultsPager.totalPages}
            totalItems={resultsPager.totalItems}
            pageSize={resultsPager.pageSize}
            startIndex={resultsPager.startIndex}
            endIndex={resultsPager.endIndex}
            onPageChange={resultsPager.setPage}
            itemLabel="kombinasi"
            scrollToId="solver-results-list"
          />
          </>
        )}
      </div>
    </div>
  );
}

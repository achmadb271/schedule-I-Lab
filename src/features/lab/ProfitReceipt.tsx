import { useState } from 'react';
import { AlertTriangle, Copy, GitCommitHorizontal, Moon, Save, X, Zap } from 'lucide-react';
import { EFFECTS } from '../../data/effects';
import { CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { calculateProfitBreakdown, fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useAppStore } from '../../store/useAppStore';
import { AssetImage } from '../../components/ui/AssetImage';

export function ProfitReceipt() {
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const labCalcMode = useAppStore((s) => s.labCalcMode);
  const customProdCosts = useAppStore((s) => s.customProdCosts);
  const packagingCost = useAppStore((s) => s.packagingCost);
  const packKey = useAppStore((s) => s.packKey);
  const markupMult = useAppStore((s) => s.markupMult);
  const curfewOn = useAppStore((s) => s.curfewOn);

  const setLabCalcMode = useAppStore((s) => s.setLabCalcMode);
  const setCustomProdCost = useAppStore((s) => s.setCustomProdCost);
  const setPackaging = useAppStore((s) => s.setPackaging);
  const setMarkupMult = useAppStore((s) => s.setMarkupMult);
  const setCurfewOn = useAppStore((s) => s.setCurfewOn);
  const removeMixStep = useAppStore((s) => s.removeMixStep);
  const saveCustomRecipe = useAppStore((s) => s.saveCustomRecipe);
  const showToast = useAppStore((s) => s.showToast);

  const [saveOpen, setSaveOpen] = useState(false);
  const [recipeName, setRecipeName] = useState('');

  const base = getBaseProduct(selectedBaseId);
  const st = CATEGORY_STYLES[base.category];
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

  const zonks = sim.effects.filter((e) => (EFFECTS[e]?.mult || 0) === 0);

  const handleOpenSave = () => {
    if (!mixSequence.length) {
      showToast('Tambahkan minimal 1 bahan dulu!', 'warning');
      return;
    }
    setRecipeName(`${base.name} Custom (${mixSequence.length} Bahan)`);
    setSaveOpen(true);
  };

  const handleConfirmSave = () => {
    saveCustomRecipe(recipeName);
    setSaveOpen(false);
  };

  const handleCopy = async () => {
    const unitBrk = calculateProfitBreakdown({
      base,
      sim,
      mode: 'unit',
      prodCostUnit,
      packagingCost,
      markupMult,
      curfewOn,
    });
    const txt = `🧪 Schedule I — ${base.name}\nUrutan: ${mixSequence.join(' → ') || '(Polos)'}\nHarga Saran: $${sim.suggestedPrice} | Modal/Unit: ${fmtMoney(unitBrk.totalModal)}\nProfit Standar: ${fmtMoney(unitBrk.profitStd, true)}\nSimulasi HP (${unitBrk.mult.toFixed(2)}x${curfewOn ? ' + Curfew 20%' : ''}): Terima $${unitBrk.totalFinalRev} → Profit ${fmtMoney(unitBrk.finalProfit, true)}\nEfek: ${sim.effects.join(', ') || '-'}`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast('Rincian resep & profit disalin!', 'success');
    } catch {
      showToast('Gagal menyalin ke clipboard.', 'warning');
    }
  };

  const acceptBadge =
    markupMult <= 140
      ? { cls: 'bg-emerald-500/15 text-emerald-300', label: `${brk.mult.toFixed(2)}x Aman` }
      : markupMult <= 160
        ? { cls: 'bg-amber-500/15 text-amber-300', label: `${brk.mult.toFixed(2)}x Ketat` }
        : { cls: 'bg-rose-500/15 text-rose-300', label: `${brk.mult.toFixed(2)}x Addict Tinggi` };

  const prodPresets = [
    { label: `Default ($${base.defaultProdCost})`, val: base.defaultProdCost },
    ...(base.pgrCost ? [{ label: `PGR 12 ($${base.pgrCost})`, val: base.pgrCost }] : []),
    { label: '$0', val: 0 },
  ];

  const packOpts: { key: 'none' | 'baggie' | 'jar' | 'brick'; label: string; cost: number }[] = [
    { key: 'none', label: 'Tanpa ($0)', cost: 0 },
    { key: 'baggie', label: 'Plastik ($1)', cost: 1 },
    { key: 'jar', label: 'Toples ($0.60)', cost: 0.6 },
    { key: 'brick', label: 'Brick ($0)', cost: 0 },
  ];

  return (
    <div className="space-y-4">
      {/* Product Header */}
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#1d293d]">
        <div className="flex items-center gap-3 min-w-0">
          <AssetImage
            slug={base.slug}
            fallbackEmoji={st.icon}
            boxClass="w-12 h-12 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl"
          />
          <div className="min-w-0">
            <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${st.badge}`}>
              {st.icon} {base.category}
            </span>
            <h3 className="text-xl font-extrabold text-white mt-1 truncate">{base.name}</h3>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-xs text-slate-400">Total Pengali</div>
          <div className="text-2xl font-mono font-extrabold text-emerald-400 tabular-nums">
            +{Math.round(sim.totalMultiplier * 100)}%
          </div>
        </div>
      </div>

      {/* Visual Mutation Timeline */}
      {sim.timeline.length > 0 && (
        <div className="bg-[#070a0f] border border-[#1d293d] rounded-2xl p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-extrabold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
              <GitCommitHorizontal className="w-4 h-4" /> Timeline Mutasi ({sim.timeline.length} Langkah)
            </h4>
            <span className="text-xs text-slate-500">Tap ✕ hapus langkah</span>
          </div>
          <div className="space-y-2">
            {sim.timeline.map((step) => (
              <div
                key={`${step.ingredientName}-${step.stepIndex}`}
                className="p-2.5 rounded-xl bg-[#131c2c] border border-[#26354d] space-y-1.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-6 h-6 rounded-lg accent-soft-box border font-mono text-xs font-extrabold flex items-center justify-center shrink-0">
                      {step.stepIndex + 1}
                    </span>
                    <span className="text-sm font-extrabold text-white truncate">
                      {step.ingredientName}
                    </span>
                    <span className="text-xs font-mono text-amber-400">(-${step.cost})</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 tabular-nums">
                    <span
                      className={`text-xs font-mono font-extrabold ${
                        step.priceDelta >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {fmtMoney(step.priceDelta, true)} → ${step.suggestedPriceAfter}
                    </span>
                    <button
                      onClick={() => removeMixStep(step.stepIndex)}
                      className="p-1 rounded-lg bg-[#070a0f] text-slate-400 hover:text-rose-400"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {(step.mutations.length > 0 || step.addedBaseEffect) && (
                  <div className="pl-8 flex flex-wrap gap-1.5 text-xs">
                    {step.mutations.map((m, mi) => {
                      const isBad = m.toMult < m.fromMult || m.toMult === 0;
                      return (
                        <span
                          key={`${m.from}-${mi}`}
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md font-bold ${
                            isBad
                              ? 'bg-rose-500/15 text-rose-300 border border-rose-500/35'
                              : 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/35'
                          }`}
                        >
                          <Zap className="w-3 h-3" /> {m.from} → {m.to} (+{Math.round(m.toMult * 100)}%)
                        </span>
                      );
                    })}
                    {step.addedBaseEffect && (
                      <span className="px-2 py-0.5 rounded-md bg-[#070a0f] border border-[#1d293d] text-slate-300">
                        + {step.addedBaseEffect}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Mode Hitung Toggle */}
      <div className="grid grid-cols-2 gap-1.5 bg-[#070a0f] p-1.5 rounded-xl border border-[#1d293d]">
        <button
          onClick={() => setLabCalcMode('unit')}
          className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition ${
            labCalcMode === 'unit' ? 'accent-pill-active' : 'text-slate-400 hover:text-white'
          }`}
        >
          📦 Per 1 Unit
        </button>
        <button
          onClick={() => setLabCalcMode('batch')}
          className={`py-2.5 px-3 rounded-lg text-xs sm:text-sm font-extrabold transition ${
            labCalcMode === 'batch' ? 'accent-pill-active' : 'text-slate-400 hover:text-white'
          }`}
        >
          🌱 1 Batch (×{base.batchSize})
        </button>
      </div>

      {/* Editable Modal Produksi + Kemasan */}
      <div className="bg-[#070a0f] border border-[#1d293d] rounded-2xl p-4 space-y-3.5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <label className="text-xs font-extrabold text-amber-300">Modal Produksi Awal / Unit ($)</label>
            <div className="flex flex-wrap items-center gap-1.5">
              {prodPresets.map((pr) => (
                <button
                  key={pr.label}
                  onClick={() => setCustomProdCost(base.id, pr.val)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-bold border transition ${
                    Math.abs(prodCostUnit - pr.val) < 0.01
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-[#131c2c] border-[#26354d] text-slate-300'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1">
              <span className="absolute left-3 top-2.5 text-sm font-mono font-bold text-amber-400">$</span>
              <input
                type="number"
                min={0}
                step={0.5}
                value={prodCostUnit}
                onChange={(e) => {
                  const n = parseFloat(e.target.value);
                  setCustomProdCost(base.id, isNaN(n) ? 0 : n);
                }}
                className="w-full bg-[#131c2c] border border-[#26354d] rounded-xl pl-8 pr-3 py-2 font-mono text-sm font-extrabold text-white focus:outline-none focus:border-amber-400 tabular-nums"
              />
            </div>
            <span className="text-xs text-slate-400 leading-tight max-w-[52%]">{base.batchFormula}</span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#1d293d]">
          <div className="text-xs font-bold text-slate-300 mb-2">Modal Kemasan / Unit</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {packOpts.map((pk) => {
              const active = packKey === pk.key;
              return (
                <button
                  key={pk.key}
                  onClick={() => setPackaging(pk.key, pk.cost)}
                  className={`py-2 px-2 rounded-xl text-xs font-bold border transition ${
                    active
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-200'
                      : 'bg-[#131c2c] border-[#26354d] text-slate-300'
                  }`}
                >
                  {pk.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Receipt A */}
      <div className="bg-[#070a0f] border border-[#1d293d] rounded-2xl p-4 space-y-2 text-sm tabular-nums">
        <div className="flex items-center justify-between pb-2 border-b border-[#1d293d]">
          <span className="font-extrabold text-slate-200 uppercase tracking-wide text-xs">
            A. Harga Saran & Profit Standar
          </span>
          <span className="font-mono text-xs px-2 py-0.5 rounded bg-[#131c2c] text-slate-300">
            {brk.qty === 1 ? '1 Unit' : `×${brk.qty} Unit`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Harga Jual Dasar</span>
          <span className="font-mono text-slate-200">{fmtMoney(brk.baseRev)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Efek (+{Math.round(sim.totalMultiplier * 100)}%)</span>
          <span className="font-mono text-emerald-400">{fmtMoney(brk.effectAdd, true)}</span>
        </div>
        <div className="flex justify-between font-extrabold text-white pt-1.5 border-t border-[#1d293d]">
          <span>Harga Saran</span>
          <span className="font-mono text-base">{fmtMoney(brk.suggestedRev)}</span>
        </div>
        <div className="flex justify-between text-amber-300 pt-1">
          <span>Total Modal (Prod + Bahan + Kemasan)</span>
          <span className="font-mono font-bold">-{fmtMoney(brk.totalModal)}</span>
        </div>
        <div className="p-3 rounded-xl bg-[#131c2c] border border-emerald-500/40 flex items-center justify-between">
          <span className="font-extrabold text-white">Profit Standar</span>
          <span className={`font-mono text-lg font-extrabold ${brk.profitStd >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {fmtMoney(brk.profitStd, true)}
          </span>
        </div>
      </div>

      {/* Receipt B: HP Markup + Curfew */}
      <div className="bg-[#070a0f] border border-purple-500/40 rounded-2xl p-4 space-y-3 text-sm tabular-nums">
        <div className="flex items-center justify-between gap-2">
          <span className="font-extrabold text-purple-300 uppercase tracking-wide text-xs">
            B. Jual HP & Curfew Bonus
          </span>
          <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${acceptBadge.cls}`}>
            {acceptBadge.label}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-200 font-bold">📱 Markup HP</span>
            <span className="font-mono font-extrabold text-emerald-400 bg-emerald-500/15 px-2.5 py-0.5 rounded-lg">
              {brk.mult.toFixed(2)}x (+{markupMult - 100}%)
            </span>
          </div>
          <input
            type="range"
            min={100}
            max={170}
            step={5}
            value={markupMult}
            onChange={(e) => setMarkupMult(parseInt(e.target.value, 10))}
            className="w-full"
          />
        </div>

        <label className="flex items-start gap-3 p-3 rounded-xl bg-[#131c2c] border border-[#26354d] cursor-pointer">
          <input
            type="checkbox"
            checked={curfewOn}
            onChange={(e) => setCurfewOn(e.target.checked)}
            className="mt-1 accent-purple-500 w-4 h-4 shrink-0"
          />
          <div>
            <div className="font-bold text-purple-300 flex items-center gap-1.5">
              <Moon className="w-4 h-4" /> Aktifkan Curfew Bonus (+20%)
            </div>
            <div className="text-xs text-slate-400 mt-0.5">
              Transaksi Late Night (9 PM – 5 AM / 4:00 AM freeze).
            </div>
          </div>
        </label>

        <div className="space-y-1.5 pt-1 border-t border-[#1d293d]">
          <div className="flex justify-between">
            <span className="text-slate-400">Harga Pasang di HP</span>
            <span className="font-mono font-bold text-white">{fmtMoney(brk.hpRev)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Curfew Bonus (+20%)</span>
            <span className={`font-mono ${curfewOn ? 'font-bold text-purple-300' : 'text-slate-500'}`}>
              {curfewOn ? fmtMoney(brk.curfewAdd, true) : '$0'}
            </span>
          </div>
          <div className="flex justify-between font-bold text-white">
            <span>Total Diterima</span>
            <span className="font-mono">{fmtMoney(brk.totalFinalRev)}</span>
          </div>
        </div>

        <div className="p-3 rounded-xl bg-[#131c2c] border border-emerald-500/50 flex items-center justify-between">
          <span className="font-extrabold text-white">Profit Bersih Final</span>
          <span className={`font-mono text-xl font-extrabold ${brk.finalProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
            {fmtMoney(brk.finalProfit, true)}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="bg-[#131c2c] border border-[#26354d] rounded-xl p-2.5">
            <div className="text-slate-400">Siang (Tanpa Curfew)</div>
            <div className="font-mono font-extrabold text-slate-100 mt-0.5 text-sm">
              {fmtMoney(brk.profitNoCurfew, true)}
            </div>
          </div>
          <div className="bg-purple-500/15 border border-purple-500/35 rounded-xl p-2.5">
            <div className="text-purple-200">Malam (+Curfew)</div>
            <div className="font-mono font-extrabold text-purple-200 mt-0.5 text-sm">
              {fmtMoney(brk.profitWithCurfew, true)}
            </div>
          </div>
        </div>
      </div>

      {/* Zonk Warning */}
      {zonks.length > 0 && (
        <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex items-start gap-2.5">
          <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
          <div>
            Ada efek Zonk (+0%): <b>{zonks.join(', ')}</b>.
          </div>
        </div>
      )}

      {/* Active Effects */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-300">Efek Aktif</h4>
          <span className="text-xs font-mono font-bold text-slate-300 tabular-nums">
            {sim.effects.length} / 8 Slot
          </span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {sim.effects.length === 0 ? (
            <div className="col-span-full p-3 rounded-xl bg-[#070a0f] border border-[#1d293d] text-xs text-slate-500 text-center">
              Belum ada efek aktif.
            </div>
          ) : (
            sim.effects.map((e) => {
              const pct = Math.round((EFFECTS[e]?.mult || 0) * 100);
              return (
                <div
                  key={e}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border ${
                    pct === 0
                      ? 'bg-rose-500/10 border-rose-500/40 text-rose-300'
                      : pct >= 46
                        ? 'bg-amber-500/15 border-amber-500/45 text-amber-200'
                        : 'bg-[#070a0f] border-[#1d293d] text-slate-100'
                  }`}
                >
                  <span className="text-xs sm:text-sm font-bold truncate">{e}</span>
                  <span className="font-mono text-xs font-extrabold tabular-nums">+{pct}%</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Save & Copy */}
      <div className="space-y-2.5 pt-2 border-t border-[#1d293d]">
        {saveOpen && (
          <div className="bg-[#070a0f] border border-emerald-500/45 rounded-xl p-3 space-y-2">
            <label className="text-xs font-bold text-emerald-400 block">Nama Resep Custom:</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleConfirmSave()}
                placeholder="Contoh: Meth Sultan 3 Bahan"
                autoFocus
                className="flex-1 bg-[#131c2c] border border-[#26354d] rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-emerald-400"
              />
              <button
                onClick={handleConfirmSave}
                className="px-4 py-2 rounded-xl accent-pill-active font-extrabold text-xs"
              >
                Simpan
              </button>
              <button
                onClick={() => setSaveOpen(false)}
                className="px-3 py-2 rounded-xl bg-[#131c2c] text-slate-300 text-xs"
              >
                Batal
              </button>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={handleOpenSave}
            className="py-3 px-3 rounded-xl accent-pill-active font-extrabold text-sm transition flex items-center justify-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Simpan Resep
          </button>
          <button
            onClick={handleCopy}
            className="py-3 px-3 rounded-xl bg-[#131c2c] hover:bg-[#1a263b] border border-[#26354d] text-slate-100 font-bold text-sm transition flex items-center justify-center gap-1.5"
          >
            <Copy className="w-4 h-4" /> Salin Rincian
          </button>
        </div>
      </div>
    </div>
  );
}

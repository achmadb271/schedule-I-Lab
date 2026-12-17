import { useState } from 'react';
import { AlertTriangle, Copy, Moon, Save, X } from 'lucide-react';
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
    const txt = `🧪 Schedule I — ${base.name}\nUrutan: ${mixSequence.join(' → ') || '(Polos)'}\nHarga Saran: $${sim.suggestedPrice} | Total Modal/Unit: ${fmtMoney(unitBrk.totalModal)} (Produksi ${fmtMoney(prodCostUnit)} + Bahan $${sim.totalIngCost} + Kemasan ${fmtMoney(packagingCost)})\nProfit Standar: ${fmtMoney(unitBrk.profitStd, true)}\nSimulasi HP (${unitBrk.mult.toFixed(2)}x${curfewOn ? ' + Curfew 20%' : ''}): Terima $${unitBrk.totalFinalRev} → Profit Bersih ${fmtMoney(unitBrk.finalProfit, true)}\nEfek: ${sim.effects.join(', ') || '-'}`;
    try {
      await navigator.clipboard.writeText(txt);
      showToast('Rincian resep & profit disalin!', 'success');
    } catch {
      showToast('Gagal menyalin ke clipboard.', 'warning');
    }
  };

  const acceptBadge =
    markupMult <= 140
      ? { cls: 'bg-emerald-500/15 text-emerald-400', label: `${brk.mult.toFixed(2)}x Aman` }
      : markupMult <= 160
        ? { cls: 'bg-amber-500/15 text-amber-300', label: `${brk.mult.toFixed(2)}x Agak Ketat` }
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
      <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-[#1f2d42]">
        <div className="flex items-center gap-3 min-w-0">
          <AssetImage
            slug={base.slug}
            fallbackEmoji={st.icon}
            boxClass="w-12 h-12 rounded-xl bg-[#090d16] border border-[#1f2d42] text-2xl"
          />
          <div className="min-w-0">
            <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${st.badge}`}>
              {st.icon} {base.category}
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-100 mt-1 truncate">{base.name}</h3>
          </div>
        </div>
        <div className="text-right shrink-0">
          <div className="text-[11px] text-slate-400">Total Pengali</div>
          <div className="text-xl font-mono font-extrabold text-emerald-400 tabular-nums">
            +{Math.round(sim.totalMultiplier * 100)}%
          </div>
        </div>
      </div>

      {/* Mode Hitung Toggle */}
      <div className="grid grid-cols-2 gap-1.5 bg-[#090d16] p-1 rounded-xl border border-[#1f2d42]">
        <button
          onClick={() => setLabCalcMode('unit')}
          className={`py-2 px-2.5 rounded-lg text-xs font-bold transition ${
            labCalcMode === 'unit' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
          }`}
        >
          📦 Per 1 Unit
        </button>
        <button
          onClick={() => setLabCalcMode('batch')}
          className={`py-2 px-2.5 rounded-lg text-xs font-bold transition ${
            labCalcMode === 'batch' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
          }`}
        >
          🌱 Per 1 Batch (×{base.batchSize})
        </button>
      </div>

      {/* Base Market Value */}
      <div className="bg-[#090d16]/80 border border-[#1f2d42] rounded-xl p-3 space-y-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-200">Harga Jual Dasar (Base Market)</span>
          <span className="font-mono font-extrabold text-slate-100 tabular-nums">${base.basePrice} / unit</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-snug">
          Patokan nilai jual dasar game per 1 unit (<b>bukan</b> harga beli biji), dikalikan total pengali efek.
        </p>
      </div>

      {/* Editable Modal Produksi + Kemasan */}
      <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3.5 space-y-3">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <label className="text-xs font-bold text-amber-300">Modal Produksi Awal / 1 Unit ($)</label>
            <div className="flex flex-wrap items-center gap-1">
              {prodPresets.map((pr) => (
                <button
                  key={pr.label}
                  onClick={() => setCustomProdCost(base.id, pr.val)}
                  className={`px-2 py-0.5 rounded-md text-[10px] font-semibold border transition ${
                    Math.abs(prodCostUnit - pr.val) < 0.01
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                      : 'bg-[#111827] border-[#1f2d42] text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-2 text-xs font-mono font-bold text-amber-400">$</span>
              <input
                type="number"
                min={0}
                step={0.5}
                value={prodCostUnit}
                onChange={(e) => {
                  const n = parseFloat(e.target.value);
                  setCustomProdCost(base.id, isNaN(n) ? 0 : n);
                }}
                className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg pl-7 pr-3 py-1.5 font-mono text-sm font-bold text-slate-100 focus:outline-none focus:border-amber-400 tabular-nums"
              />
            </div>
            <span className="text-[11px] text-slate-400 leading-tight max-w-[54%]">{base.batchFormula}</span>
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#1f2d42]">
          <div className="text-xs font-bold text-slate-300 mb-1.5">Modal Kemasan / Unit (Opsional)</div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {packOpts.map((pk) => {
              const active = packKey === pk.key;
              return (
                <button
                  key={pk.key}
                  onClick={() => setPackaging(pk.key, pk.cost)}
                  className={`py-1.5 px-2 rounded-lg text-[11px] font-semibold border transition ${
                    active
                      ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300 font-bold'
                      : 'bg-[#111827] border-[#1f2d42] text-slate-400 hover:text-slate-200'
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
      <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3.5 space-y-2 text-xs tabular-nums">
        <div className="flex items-center justify-between pb-1.5 border-b border-[#1f2d42]">
          <span className="font-extrabold text-slate-200 uppercase tracking-wide text-[11px]">
            A. Harga Saran & Profit Standar
          </span>
          <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-[#111827] text-slate-400">
            {brk.qty === 1 ? 'Per 1 Unit' : `1 Batch (×${brk.qty})`}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">1. Harga Jual Dasar</span>
          <span className="font-mono text-slate-200">{fmtMoney(brk.baseRev)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">
            2. Tambahan Efek (+{Math.round(sim.totalMultiplier * 100)}%)
          </span>
          <span className="font-mono text-emerald-400">{fmtMoney(brk.effectAdd, true)}</span>
        </div>
        <div className="flex justify-between font-bold text-slate-100 pt-1 border-t border-[#1f2d42]/60">
          <span>→ Harga Saran (Suggested Price)</span>
          <span className="font-mono text-sm text-white">{fmtMoney(brk.suggestedRev)}</span>
        </div>

        <div className="pt-2 mt-1 border-t border-[#1f2d42] space-y-1">
          <div className="text-[11px] font-bold text-slate-400">3. Rincian Modal:</div>
          <div className="flex justify-between pl-2">
            <span className="text-slate-400">• Modal Awal Produksi</span>
            <span className="font-mono text-amber-400">-{fmtMoney(brk.costProd)}</span>
          </div>
          <div className="flex justify-between pl-2">
            <span className="text-slate-400">• Modal Bahan Campuran ({mixSequence.length} bahan)</span>
            <span className="font-mono text-amber-400">-{fmtMoney(brk.costIng)}</span>
          </div>
          <div className="flex justify-between pl-2">
            <span className="text-slate-400">• Modal Kemasan</span>
            <span className="font-mono text-amber-400">-{fmtMoney(brk.costPack)}</span>
          </div>
          <div className="flex justify-between font-bold text-amber-300 pt-1 border-t border-[#1f2d42]/60">
            <span>Total Modal</span>
            <span className="font-mono">-{fmtMoney(brk.totalModal)}</span>
          </div>
        </div>

        <div className="mt-2 p-2.5 rounded-xl bg-[#111827] border border-emerald-500/35">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-slate-100">4. Profit Bersih (Harga Saran)</span>
            <span
              className={`font-mono text-base font-extrabold ${
                brk.profitStd >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {fmtMoney(brk.profitStd, true)}
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-400 mt-0.5 text-right">
            ({fmtMoney(brk.suggestedRev)} - {fmtMoney(brk.totalModal)} = {fmtMoney(brk.profitStd, true)}
            {brk.totalModal > 0 ? ` | Margin ${brk.marginPct >= 0 ? '+' : ''}${brk.marginPct}%` : ''})
          </div>
        </div>
      </div>

      {/* Receipt B */}
      <div className="bg-[#090d16] border border-purple-500/35 rounded-xl p-3.5 space-y-3 text-xs tabular-nums">
        <div className="flex items-center justify-between gap-2">
          <span className="font-extrabold text-purple-300 uppercase tracking-wide text-[11px]">
            B. Simulasi Jual HP & Curfew
          </span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${acceptBadge.cls}`}>
            {acceptBadge.label}
          </span>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-slate-300 font-semibold">📱 Markup Harga HP</span>
            <span className="font-mono font-bold text-emerald-400 bg-emerald-500/15 px-2 py-0.5 rounded">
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

        <label className="flex items-start gap-2.5 p-2.5 rounded-lg bg-[#111827] border border-[#1f2d42] cursor-pointer hover:border-purple-500/50 transition">
          <input
            type="checkbox"
            checked={curfewOn}
            onChange={(e) => setCurfewOn(e.target.checked)}
            className="mt-0.5 accent-purple-500 w-4 h-4 shrink-0"
          />
          <div>
            <div className="font-bold text-purple-300 flex items-center gap-1">
              <Moon className="w-3.5 h-3.5" /> Aktifkan Curfew Bonus (+20%)
            </div>
            <div className="text-[11px] text-slate-400">
              Transaksi Late Night (9 PM – 5 AM), +20% dari Harga Pasang di HP.
            </div>
          </div>
        </label>

        <div className="space-y-1.5 pt-1 border-t border-[#1f2d42]">
          <div className="flex justify-between">
            <span className="text-slate-400">1. Harga Saran</span>
            <span className="font-mono text-slate-200">{fmtMoney(brk.suggestedRev)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">
              2. Markup HP ({brk.mult.toFixed(2)}x / +{markupMult - 100}%)
            </span>
            <span className="font-mono text-cyan-400">{fmtMoney(brk.markupAdd, true)}</span>
          </div>
          <div className="flex justify-between font-bold text-slate-100">
            <span>→ Harga Pasang di HP</span>
            <span className="font-mono">{fmtMoney(brk.hpRev)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">3. Curfew Bonus (+20% dari {fmtMoney(brk.hpRev)})</span>
            <span className={`font-mono ${curfewOn ? 'font-bold text-purple-300' : 'text-slate-500'}`}>
              {curfewOn ? fmtMoney(brk.curfewAdd, true) : '$0 (Nonaktif)'}
            </span>
          </div>
          <div className="flex justify-between font-bold text-slate-100 pt-1 border-t border-[#1f2d42]/60">
            <span>4. Total Uang Diterima</span>
            <span className="font-mono text-sm text-white">{fmtMoney(brk.totalFinalRev)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">5. Dikurangi Total Modal</span>
            <span className="font-mono text-amber-400">-{fmtMoney(brk.totalModal)}</span>
          </div>
        </div>

        <div className="p-2.5 rounded-xl bg-[#111827] border border-emerald-500/45">
          <div className="flex items-center justify-between">
            <span className="font-extrabold text-slate-100">6. Profit Bersih Final</span>
            <span
              className={`font-mono text-lg font-extrabold ${
                brk.finalProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {fmtMoney(brk.finalProfit, true)}
            </span>
          </div>
          <div className="font-mono text-[11px] text-slate-400 mt-0.5 text-right">
            (Terima {fmtMoney(brk.totalFinalRev)} - Modal {fmtMoney(brk.totalModal)} ={' '}
            {fmtMoney(brk.finalProfit, true)})
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
          <div className="bg-[#111827] border border-[#1f2d42] rounded-lg p-2">
            <div className="text-slate-400">Profit Tanpa Curfew</div>
            <div className="font-mono font-bold text-slate-200 mt-0.5">
              {fmtMoney(brk.profitNoCurfew, true)}
            </div>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-2">
            <div className="text-purple-300">Profit Dengan Curfew</div>
            <div className="font-mono font-bold text-purple-200 mt-0.5">
              {fmtMoney(brk.profitWithCurfew, true)} (+${brk.curfewAddIfOn} malam)
            </div>
          </div>
        </div>
      </div>

      {/* Sequence Chips */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">
            Urutan Bahan ({mixSequence.length})
          </h4>
          <span className="text-[11px] text-slate-500">Tap ✕ untuk hapus</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 min-h-[42px] p-2.5 rounded-xl bg-[#090d16] border border-[#1f2d42]">
          {mixSequence.length === 0 ? (
            <span className="text-xs text-slate-500">Klik bahan Gas-Mart untuk mulai meracik.</span>
          ) : (
            mixSequence.map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#1a2436] border border-[#1f2d42] text-xs text-slate-100"
              >
                <span className="font-mono text-[10px] text-emerald-400 font-bold">{i + 1}.</span>
                {name}
                <button
                  onClick={() => removeMixStep(i)}
                  className="text-slate-400 hover:text-rose-400 ml-0.5"
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}
        </div>
      </div>

      {/* Zonk Warning */}
      {zonks.length > 0 && (
        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-xs text-rose-200 flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
          <div>
            Ada efek Zonk (+0%): <b>{zonks.join(', ')}</b>.
          </div>
        </div>
      )}

      {/* Active Effects */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Efek Aktif</h4>
          <span className="text-xs font-mono font-semibold text-slate-400 tabular-nums">
            {sim.effects.length} / 8 Efek
          </span>
        </div>
        <div className="w-full h-2 bg-[#090d16] rounded-full overflow-hidden border border-[#1f2d42] mb-2.5">
          <div
            className="h-full bg-emerald-500 transition-all duration-300 rounded-full"
            style={{ width: `${(sim.effects.length / 8) * 100}%` }}
          />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {sim.effects.length === 0 ? (
            <div className="col-span-full p-3 rounded-xl bg-[#090d16] border border-[#1f2d42] text-xs text-slate-500 text-center">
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
                      ? 'bg-rose-500/10 border-rose-500/35 text-rose-300'
                      : pct >= 46
                        ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                        : 'bg-[#090d16] border-[#1f2d42] text-slate-100'
                  }`}
                >
                  <span className="text-xs font-bold truncate">{e}</span>
                  <span className="font-mono text-xs font-bold tabular-nums">+{pct}%</span>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* Save & Copy Actions */}
      <div className="space-y-2.5 pt-2 border-t border-[#1f2d42]">
        {saveOpen && (
          <div className="bg-[#090d16] border border-emerald-500/40 rounded-xl p-3 space-y-2">
            <label className="text-xs font-semibold text-emerald-400 block">Nama Resep Custom:</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={recipeName}
                onChange={(e) => setRecipeName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleConfirmSave()}
                placeholder="Contoh: Meth Sultan 3 Bahan"
                autoFocus
                className="flex-1 bg-[#111827] border border-[#1f2d42] rounded-lg px-3 py-1.5 text-xs text-slate-100 focus:outline-none focus:border-emerald-500"
              />
              <button
                onClick={handleConfirmSave}
                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-bold text-xs"
              >
                Simpan
              </button>
              <button
                onClick={() => setSaveOpen(false)}
                className="px-2.5 py-1.5 rounded-lg bg-[#1a2436] text-slate-300 text-xs"
              >
                Batal
              </button>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-2.5">
          <button
            onClick={handleOpenSave}
            className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1.5"
          >
            <Save className="w-4 h-4" /> Simpan Resep
          </button>
          <button
            onClick={handleCopy}
            className="py-2.5 px-3 rounded-xl bg-[#1a2436] hover:bg-slate-700 border border-[#1f2d42] text-slate-100 font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-1.5"
          >
            <Copy className="w-4 h-4" /> Salin Rincian
          </button>
        </div>
      </div>
    </div>
  );
}

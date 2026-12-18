import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  BookmarkPlus,
  Copy,
  ExternalLink,
  Moon,
  RotateCcw,
  Sun,
  Undo2,
  X,
} from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { EFFECTS } from '../../data/effects';
import { CATEGORY_META, getBaseProduct } from '../../data/products';
import { calculateProfitBreakdown, fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useAppStore } from '../../store/useAppStore';

const PACK_OPTIONS: { key: 'none' | 'baggie' | 'jar' | 'brick'; label: string; cost: number; desc: string }[] = [
  { key: 'none', label: 'Tanpa', cost: 0, desc: '$0' },
  { key: 'baggie', label: 'Plastik', cost: 1, desc: '$1/u' },
  { key: 'jar', label: 'Toples', cost: 0.6, desc: '$0.6/u' },
  { key: 'brick', label: 'Brick', cost: 0, desc: '$0' },
];

export function MixReceiptContent() {
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const labCalcMode = useAppStore((s) => s.labCalcMode);
  const customProdCosts = useAppStore((s) => s.customProdCosts);
  const packagingCost = useAppStore((s) => s.packagingCost);
  const packKey = useAppStore((s) => s.packKey);
  const markupMult = useAppStore((s) => s.markupMult);
  const curfewOn = useAppStore((s) => s.curfewOn);

  const removeMixStep = useAppStore((s) => s.removeMixStep);
  const undoMixStep = useAppStore((s) => s.undoMixStep);
  const resetMix = useAppStore((s) => s.resetMix);
  const setLabCalcMode = useAppStore((s) => s.setLabCalcMode);
  const setCustomProdCost = useAppStore((s) => s.setCustomProdCost);
  const setPackaging = useAppStore((s) => s.setPackaging);
  const setMarkupMult = useAppStore((s) => s.setMarkupMult);
  const setCurfewOn = useAppStore((s) => s.setCurfewOn);
  const saveCustomRecipe = useAppStore((s) => s.saveCustomRecipe);
  const showToast = useAppStore((s) => s.showToast);

  const [recipeName, setRecipeName] = useState('');

  const base = getBaseProduct(selectedBaseId);
  const catMeta = CATEGORY_META[base.category];
  const sim = simulateMix(base, mixSequence);
  const prodCostUnit = customProdCosts[base.id] ?? base.defaultProdCost;

  const breakdown = calculateProfitBreakdown({
    base,
    sim,
    mode: labCalcMode,
    prodCostUnit,
    packagingCost,
    markupMult,
    curfewOn,
  });

  const zonkEffects = sim.effects.filter((e) => (EFFECTS[e]?.mult ?? 0) === 0);
  const dangerEffects = sim.effects.filter((e) => EFFECTS[e]?.danger);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipeName.trim()) {
      showToast('Isi nama resep dulu sebelum menyimpan', 'warning');
      return;
    }
    saveCustomRecipe(recipeName);
    setRecipeName('');
  };

  const handleCopy = async () => {
    const lines = [
      `Schedule I Atlas — Struk Racikan`,
      `Produk: ${base.name} (${labCalcMode === 'batch' ? `1 Batch / ${breakdown.qty} unit` : '1 Unit'})`,
      `Urutan Bahan (${mixSequence.length}): ${mixSequence.length ? mixSequence.join(' -> ') : 'Tanpa campuran'}`,
      `Efek (${sim.effects.length}/8): ${sim.effects.length ? sim.effects.join(', ') : '-'}`,
      `Total Multiplier: +${Math.round(sim.totalMultiplier * 100)}%`,
      `Harga Saran: ${fmtMoney(sim.suggestedPrice)} / unit`,
      `Total Modal (${breakdown.qty}u): ${fmtMoney(breakdown.totalModal)} (Prod ${fmtMoney(breakdown.costProd)} + Bahan ${fmtMoney(breakdown.costIng)} + Kemasan ${fmtMoney(breakdown.costPack)})`,
      `Profit Standar: ${fmtMoney(breakdown.profitStd, true)} (${breakdown.marginPct}%)`,
      `Harga HP (${(markupMult / 100).toFixed(2)}x${curfewOn ? ' + Curfew 20%' : ''}): ${fmtMoney(breakdown.totalFinalRev)} | Profit Bersih: ${fmtMoney(breakdown.finalProfit, true)}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      showToast('Breakdown racikan disalin ke clipboard', 'success');
    } catch {
      showToast('Gagal menyalin ke clipboard', 'warning');
    }
  };

  return (
    <div className="space-y-4">
      {/* Product Header + Quick Actions */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <AssetImage slug={base.slug} label={base.name} boxClass="w-11 h-11 rounded-xl text-xs" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="font-display font-bold text-base atlas-text truncate">{base.name}</h2>
              <span className={`px-2 py-0.5 rounded-md text-[11px] font-semibold ${catMeta.pillClass}`}>
                {catMeta.shortLabel}
              </span>
            </div>
            <Link
              to={`/atlas/products/${base.slug}`}
              className="inline-flex items-center gap-1 text-xs text-[var(--accent)] hover:underline mt-0.5"
            >
              <span>Baca panduan {base.name}</span>
              <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={undoMixStep}
            disabled={mixSequence.length === 0}
            className="h-9 w-9 rounded-lg atlas-subtle hover:border-[var(--border-strong)] disabled:opacity-40 flex items-center justify-center atlas-text-2 hover:text-[var(--text-primary)] transition"
            title="Undo bahan terakhir"
            aria-label="Undo bahan terakhir"
          >
            <Undo2 className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={resetMix}
            disabled={mixSequence.length === 0}
            className="h-9 w-9 rounded-lg atlas-subtle hover:border-[var(--danger-border)] disabled:opacity-40 flex items-center justify-center atlas-text-2 hover:text-[var(--danger)] transition"
            title="Reset semua bahan"
            aria-label="Reset semua bahan"
          >
            <RotateCcw className="w-4 h-4" strokeWidth={1.75} />
          </button>
        </div>
      </div>

      {/* Zonk / Danger Warning Callout */}
      {(dangerEffects.length > 0 || zonkEffects.length > 0) && (
        <div
          className="atlas-callout space-y-1"
          style={{
            borderLeftColor: dangerEffects.length > 0 ? 'var(--danger)' : 'var(--accent)',
            backgroundColor: dangerEffects.length > 0 ? 'var(--danger-soft)' : 'var(--accent-soft)',
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold atlas-text">
            <AlertTriangle
              className="w-4 h-4 shrink-0"
              style={{ color: dangerEffects.length > 0 ? 'var(--danger)' : 'var(--accent)' }}
              strokeWidth={1.75}
            />
            <span>
              {dangerEffects.length > 0
                ? `Efek Berbahaya Terdeteksi: ${dangerEffects.join(', ')}`
                : `Ada ${zonkEffects.length} Efek Zonk (0%): ${zonkEffects.join(', ')}`}
            </span>
          </div>
          <p className="text-xs atlas-text-2 leading-relaxed">
            {dangerEffects.length > 0
              ? 'Jangan jual langsung ke pelanggan karena dapat melukai atau membunuh NPC. Netralkan dengan Mouth Wash / Addy atau undo langkah terakhir.'
              : 'Efek 0% tidak menambah harga jual, tetapi dapat dimanfaatkan sebagai jembatan mutasi ke efek Sultan.'}
          </p>
        </div>
      )}

      {/* Visual Step-by-Step Mutation Timeline */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider atlas-muted">
            Timeline Mutasi ({mixSequence.length} Bahan)
          </span>
          {mixSequence.length > 0 && (
            <span className="text-[11px] atlas-muted">Ketuk langkah untuk hapus</span>
          )}
        </div>

        {sim.timeline.length === 0 ? (
          <div className="p-3 rounded-xl atlas-subtle text-xs atlas-muted text-center">
            Belum ada bahan campuran. Pilih bahan Gas-Mart untuk melihat rantai mutasi secara langsung.
          </div>
        ) : (
          <div className="space-y-1.5">
            {sim.timeline.map((step) => (
              <div
                key={`${step.stepIndex}-${step.ingredientName}`}
                className="p-2.5 rounded-xl atlas-subtle flex items-start justify-between gap-2"
              >
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="w-5 h-5 rounded-md atlas-elevated font-mono text-[11px] font-bold flex items-center justify-center atlas-text-2 shrink-0">
                      {step.stepIndex + 1}
                    </span>
                    <span className="text-sm font-semibold atlas-text">{step.ingredientName}</span>
                    <span className="font-mono text-xs tabular-nums atlas-muted">
                      -${step.cost}
                    </span>
                    <span
                      className={`font-mono text-xs tabular-nums font-semibold ${
                        step.priceDelta > 0
                          ? 'text-[var(--profit)]'
                          : step.priceDelta < 0
                            ? 'text-[var(--danger)]'
                            : 'atlas-muted'
                      }`}
                    >
                      {fmtMoney(step.priceDelta, true)}
                    </span>
                  </div>

                  {/* Mutations + Base Effect Added */}
                  <div className="flex flex-wrap gap-1.5 pl-7">
                    {step.mutations.map((m, idx) => (
                      <span
                        key={`${m.from}-${m.to}-${idx}`}
                        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md text-[11px] atlas-elevated atlas-text-2"
                      >
                        <span className="line-through opacity-75">{m.from}</span>
                        <ArrowRight className="w-3 h-3 text-[var(--accent)]" strokeWidth={1.75} />
                        <span
                          className={
                            m.toMult === 0
                              ? 'text-[var(--danger)] font-semibold'
                              : m.toMult > m.fromMult
                                ? 'text-[var(--profit)] font-semibold'
                                : 'atlas-text font-medium'
                          }
                        >
                          {m.to}
                        </span>
                      </span>
                    ))}
                    {step.addedBaseEffect && (
                      <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[11px] atlas-pill-info">
                        + {step.addedBaseEffect}
                      </span>
                    )}
                    {step.mutations.length === 0 && !step.addedBaseEffect && (
                      <span className="text-[11px] atlas-muted italic">
                        Tidak ada efek baru (duplikat / slot penuh)
                      </span>
                    )}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => removeMixStep(step.stepIndex)}
                  className="h-7 w-7 rounded-lg hover:bg-[var(--danger-soft)] text-[var(--text-muted)] hover:text-[var(--danger)] flex items-center justify-center shrink-0 transition"
                  title={`Hapus langkah ${step.stepIndex + 1}`}
                  aria-label={`Hapus ${step.ingredientName}`}
                >
                  <X className="w-3.5 h-3.5" strokeWidth={2} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Per 1 Unit vs Per 1 Batch Toggle */}
      <div className="grid grid-cols-2 p-1 rounded-xl atlas-elevated gap-1">
        <button
          type="button"
          onClick={() => setLabCalcMode('unit')}
          className={`min-h-[38px] rounded-lg text-xs font-semibold transition ${
            labCalcMode === 'unit'
              ? 'atlas-btn-accent'
              : 'atlas-text-2 hover:text-[var(--text-primary)]'
          }`}
        >
          Per 1 Unit
        </button>
        <button
          type="button"
          onClick={() => setLabCalcMode('batch')}
          className={`min-h-[38px] rounded-lg text-xs font-semibold transition ${
            labCalcMode === 'batch'
              ? 'atlas-btn-accent'
              : 'atlas-text-2 hover:text-[var(--text-primary)]'
          }`}
        >
          Per 1 Batch ({base.batchSize}u)
        </button>
      </div>

      {/* Editable Production Cost + Presets + Packaging Pills */}
      <div className="p-3 rounded-xl atlas-subtle space-y-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label
              htmlFor="lab-prod-cost"
              className="text-xs font-semibold atlas-text-2"
            >
              Modal Produksi / Unit
            </label>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setCustomProdCost(base.id, base.defaultProdCost)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition ${
                  prodCostUnit === base.defaultProdCost
                    ? 'atlas-pill-accent font-semibold'
                    : 'atlas-elevated atlas-text-2'
                }`}
              >
                Std ${base.defaultProdCost}
              </button>
              {base.pgrCost !== undefined && (
                <button
                  type="button"
                  onClick={() => setCustomProdCost(base.id, base.pgrCost!)}
                  className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition ${
                    prodCostUnit === base.pgrCost
                      ? 'atlas-pill-accent font-semibold'
                      : 'atlas-elevated atlas-text-2'
                  }`}
                >
                  PGR ${base.pgrCost}
                </button>
              )}
              <button
                type="button"
                onClick={() => setCustomProdCost(base.id, 0)}
                className={`px-2 py-0.5 rounded-md text-[11px] font-mono transition ${
                  prodCostUnit === 0
                    ? 'atlas-pill-accent font-semibold'
                    : 'atlas-elevated atlas-text-2'
                }`}
              >
                $0
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 font-mono text-xs atlas-muted">
                $
              </span>
              <input
                id="lab-prod-cost"
                type="number"
                step="0.25"
                min="0"
                value={prodCostUnit}
                onChange={(e) => setCustomProdCost(base.id, parseFloat(e.target.value) || 0)}
                className="w-full h-10 pl-7 pr-3 rounded-lg atlas-surface font-mono text-sm tabular-nums atlas-text focus:outline-none focus:border-[var(--accent)]"
              />
            </div>
            <span className="text-[11px] atlas-muted max-w-[160px] leading-tight">
              {base.batchFormula}
            </span>
          </div>
        </div>

        {/* Packaging Pills */}
        <div className="space-y-1.5 pt-2 border-t border-[var(--border-hairline)]">
          <span className="text-xs font-semibold atlas-text-2 block">Biaya Kemasan</span>
          <div className="grid grid-cols-4 gap-1.5">
            {PACK_OPTIONS.map((opt) => (
              <button
                key={opt.key}
                type="button"
                onClick={() => setPackaging(opt.key, opt.cost)}
                className={`min-h-[42px] px-2 py-1.5 rounded-lg text-center transition ${
                  packKey === opt.key
                    ? 'atlas-pill-accent font-semibold'
                    : 'atlas-surface atlas-text-2 hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="text-xs leading-tight">{opt.label}</div>
                <div className="text-[10px] font-mono tabular-nums opacity-80 mt-0.5">
                  {opt.desc}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Receipt A: Suggested Price & Standard Profit */}
      <div className="p-3.5 rounded-xl atlas-surface space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider atlas-muted">
            Struk A — Harga Saran ({breakdown.qty}u)
          </span>
          <span className="font-mono text-xs tabular-nums atlas-pill-accent px-2 py-0.5 rounded-md font-semibold">
            +{Math.round(sim.totalMultiplier * 100)}% Efek
          </span>
        </div>

        <div className="space-y-1 text-sm">
          <div className="flex justify-between atlas-text-2">
            <span>Harga Dasar ({base.name})</span>
            <span className="font-mono tabular-nums">{fmtMoney(breakdown.baseRev)}</span>
          </div>
          <div className="flex justify-between atlas-text-2">
            <span>Nilai Tambah Efek</span>
            <span className="font-mono tabular-nums text-[var(--profit)]">
              {fmtMoney(breakdown.effectAdd, true)}
            </span>
          </div>
          <div className="flex justify-between font-semibold atlas-text pt-1 border-t border-[var(--border-hairline)]">
            <span>Harga Saran (Suggested)</span>
            <span className="font-mono tabular-nums">{fmtMoney(breakdown.suggestedRev)}</span>
          </div>
          <div className="flex justify-between text-xs atlas-muted pt-1">
            <span>
              Total Modal (Prod {fmtMoney(breakdown.costProd)} + Bahan {fmtMoney(breakdown.costIng)} + Kemasan{' '}
              {fmtMoney(breakdown.costPack)})
            </span>
            <span className="font-mono tabular-nums text-[var(--danger)]">
              -{fmtMoney(breakdown.totalModal)}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-[var(--border-hairline)]">
          <span className="text-xs font-semibold atlas-text">Profit Standar</span>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono tabular-nums atlas-muted">
              {breakdown.marginPct}% ROI
            </span>
            <span
              className={`font-mono font-bold text-base tabular-nums ${
                breakdown.profitStd >= 0 ? 'text-[var(--profit)]' : 'text-[var(--danger)]'
              }`}
            >
              {fmtMoney(breakdown.profitStd, true)}
            </span>
          </div>
        </div>
      </div>

      {/* Receipt B: HP Markup & Curfew +20% */}
      <div className="p-3.5 rounded-xl atlas-surface space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-wider atlas-muted">
            Struk B — Harga Jual HP & Curfew
          </span>
          <span className="font-mono text-sm font-bold tabular-nums text-[var(--accent)]">
            {(markupMult / 100).toFixed(2)}x ({fmtMoney(breakdown.hpUnitPrice)}/u)
          </span>
        </div>

        <div className="space-y-2">
          <input
            type="range"
            min={100}
            max={170}
            step={5}
            value={markupMult}
            onChange={(e) => setMarkupMult(Number(e.target.value))}
            className="w-full"
            aria-label="Markup harga HP"
          />
          <div className="flex items-center justify-between gap-1.5">
            {[100, 135, 140, 150, 160].map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setMarkupMult(v)}
                className={`flex-1 py-1 rounded-md font-mono text-[11px] tabular-nums transition ${
                  markupMult === v
                    ? 'atlas-pill-accent font-semibold'
                    : 'atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]'
                }`}
              >
                {(v / 100).toFixed(2)}x
              </button>
            ))}
          </div>
        </div>

        {/* Curfew Checkbox */}
        <label className="flex items-center justify-between gap-3 p-2.5 rounded-lg atlas-subtle cursor-pointer select-none min-h-[42px]">
          <span className="flex items-center gap-2 text-xs font-medium atlas-text">
            <Moon className="w-4 h-4 text-[var(--accent)] shrink-0" strokeWidth={1.75} />
            <span>Bonus Jam Malam / Curfew (+20% Tunai)</span>
          </span>
          <input
            type="checkbox"
            checked={curfewOn}
            onChange={(e) => setCurfewOn(e.target.checked)}
            className="w-4 h-4 accent-[var(--accent)]"
          />
        </label>

        {/* Siang vs Malam Comparison */}
        <div className="grid grid-cols-2 gap-2">
          <div
            className={`p-2.5 rounded-xl border transition ${
              !curfewOn
                ? 'border-[var(--accent-border)] bg-[var(--accent-soft)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)]'
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold atlas-text-2">
              <Sun className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Siang (Normal)</span>
            </div>
            <div className="font-mono text-xs tabular-nums atlas-muted mt-1">
              Omzet {fmtMoney(breakdown.hpRev)}
            </div>
            <div className="font-mono font-bold text-sm tabular-nums text-[var(--profit)] mt-0.5">
              {fmtMoney(breakdown.profitNoCurfew, true)}
            </div>
          </div>

          <div
            className={`p-2.5 rounded-xl border transition ${
              curfewOn
                ? 'border-[var(--profit-border)] bg-[var(--profit-soft)]'
                : 'border-[var(--border-hairline)] bg-[var(--bg-subtle)]'
            }`}
          >
            <div className="flex items-center gap-1.5 text-[11px] font-semibold atlas-text-2">
              <Moon className="w-3.5 h-3.5 text-[var(--accent)]" strokeWidth={1.75} />
              <span>Malam (+20%)</span>
            </div>
            <div className="font-mono text-xs tabular-nums atlas-muted mt-1">
              Omzet {fmtMoney(breakdown.hpRev + breakdown.curfewAddIfOn)}
            </div>
            <div className="font-mono font-bold text-sm tabular-nums text-[var(--profit)] mt-0.5">
              {fmtMoney(breakdown.profitWithCurfew, true)}
            </div>
          </div>
        </div>
      </div>

      {/* Active Effects 8-Slot Grid */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider atlas-muted">
            Slot Efek Aktif ({sim.effects.length}/8)
          </span>
          <span className="font-mono text-xs tabular-nums atlas-text-2">
            Total +{Math.round(sim.totalMultiplier * 100)}%
          </span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {Array.from({ length: 8 }).map((_, idx) => {
            const effName = sim.effects[idx];
            const info = effName ? EFFECTS[effName] : null;
            if (!effName || !info) {
              return (
                <div
                  key={`empty-${idx}`}
                  className="h-10 px-2.5 rounded-lg border border-dashed border-[var(--border-hairline)] flex items-center justify-between text-[11px] atlas-muted"
                >
                  <span>Slot {idx + 1}</span>
                  <span>Kosong</span>
                </div>
              );
            }
            const pillClass =
              info.danger || info.mult === 0
                ? 'atlas-pill-danger'
                : info.tier === 'Sultan'
                  ? 'atlas-pill-accent'
                  : info.tier === 'Menengah'
                    ? 'atlas-pill-profit'
                    : 'atlas-pill-info';

            return (
              <Link
                key={`${effName}-${idx}`}
                to={`/atlas/effects/${info.slug}`}
                className={`h-10 px-2.5 rounded-lg flex items-center justify-between gap-1.5 text-xs font-medium transition hover:opacity-90 ${pillClass}`}
              >
                <span className="truncate font-semibold">{info.name}</span>
                <span className="font-mono text-[11px] tabular-nums shrink-0">
                  +{Math.round(info.mult * 100)}%
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Save Custom Recipe Form & Copy Breakdown */}
      <div className="space-y-2 pt-1">
        <form onSubmit={handleSave} className="flex gap-2">
          <input
            type="text"
            value={recipeName}
            onChange={(e) => setRecipeName(e.target.value)}
            placeholder="Simpan racikan ini ke Buku Resep..."
            className="flex-1 min-w-0 min-h-[42px] px-3 rounded-xl atlas-surface text-sm atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
          />
          <button
            type="submit"
            disabled={mixSequence.length === 0}
            className="min-h-[42px] px-3.5 rounded-xl atlas-btn-accent disabled:opacity-40 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0 transition"
          >
            <BookmarkPlus className="w-4 h-4" strokeWidth={1.75} />
            <span>Simpan</span>
          </button>
        </form>

        <button
          type="button"
          onClick={handleCopy}
          className="w-full min-h-[42px] px-3.5 rounded-xl atlas-subtle hover:border-[var(--border-strong)] text-xs font-semibold atlas-text-2 hover:text-[var(--text-primary)] inline-flex items-center justify-center gap-2 transition"
        >
          <Copy className="w-4 h-4" strokeWidth={1.75} />
          <span>Salin Breakdown ke Clipboard</span>
        </button>
      </div>
    </div>
  );
}

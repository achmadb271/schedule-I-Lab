import { useMemo, useState } from 'react';
import { ArrowRight, FlaskConical, Scale, Trophy } from 'lucide-react';
import { AssetImage } from '../../components/ui/AssetImage';
import { EFFECTS } from '../../data/effects';
import { getBaseProduct } from '../../data/products';
import { CURATED_RECIPES } from '../../data/systems';
import { calculateProfitBreakdown, fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

interface CompareSubViewProps {
  onLoadedToLab: () => void;
}

const CURRENT_LAB_ID = '__current_lab__';

export function CompareSubView({ onLoadedToLab }: CompareSubViewProps) {
  const profile = useActiveProfile();
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);

  const allOptions = useMemo(() => {
    const baseNow = getBaseProduct(selectedBaseId);
    const currentItem = {
      id: CURRENT_LAB_ID,
      name: `Racikan Lab Saat Ini (${baseNow.name}, ${mixSequence.length} bahan)`,
      baseId: selectedBaseId,
      ingredients: mixSequence,
      tier: 'Lab Aktif',
    };
    return [currentItem, ...profile.savedRecipes, ...CURATED_RECIPES];
  }, [profile.savedRecipes, selectedBaseId, mixSequence]);

  const [leftId, setLeftId] = useState<string>(CURRENT_LAB_ID);
  const [rightId, setRightId] = useState<string>('c8');

  const evaluate = (id: string) => {
    const rec = allOptions.find((r) => r.id === id) || allOptions[0];
    const base = getBaseProduct(rec.baseId);
    const sim = simulateMix(base, rec.ingredients);
    const breakdown = calculateProfitBreakdown({
      base,
      sim,
      mode: 'unit',
      prodCostUnit: base.defaultProdCost,
      packagingCost: 0,
      markupMult: 140,
      curfewOn: true,
    });
    return { rec, base, sim, breakdown };
  };

  const left = evaluate(leftId);
  const right = evaluate(rightId);

  const winnerSide =
    left.breakdown.profitStd > right.breakdown.profitStd
      ? 'left'
      : right.breakdown.profitStd > left.breakdown.profitStd
        ? 'right'
        : 'tie';

  const metrics: {
    label: string;
    aVal: string;
    bVal: string;
    aNum: number;
    bNum: number;
    lowerBetter?: boolean;
  }[] = [
    {
      label: 'Harga Saran / Unit',
      aVal: fmtMoney(left.sim.suggestedPrice),
      bVal: fmtMoney(right.sim.suggestedPrice),
      aNum: left.sim.suggestedPrice,
      bNum: right.sim.suggestedPrice,
    },
    {
      label: 'Total Modal (Prod + Bahan)',
      aVal: fmtMoney(left.breakdown.totalModal),
      bVal: fmtMoney(right.breakdown.totalModal),
      aNum: left.breakdown.totalModal,
      bNum: right.breakdown.totalModal,
      lowerBetter: true,
    },
    {
      label: 'Profit Standar / Unit',
      aVal: fmtMoney(left.breakdown.profitStd, true),
      bVal: fmtMoney(right.breakdown.profitStd, true),
      aNum: left.breakdown.profitStd,
      bNum: right.breakdown.profitStd,
    },
    {
      label: 'Profit HP 1.40x (Siang)',
      aVal: fmtMoney(left.breakdown.profitNoCurfew, true),
      bVal: fmtMoney(right.breakdown.profitNoCurfew, true),
      aNum: left.breakdown.profitNoCurfew,
      bNum: right.breakdown.profitNoCurfew,
    },
    {
      label: 'Profit HP 1.40x + Curfew',
      aVal: fmtMoney(left.breakdown.profitWithCurfew, true),
      bVal: fmtMoney(right.breakdown.profitWithCurfew, true),
      aNum: left.breakdown.profitWithCurfew,
      bNum: right.breakdown.profitWithCurfew,
    },
    {
      label: 'Margin ROI Standar',
      aVal: `${left.breakdown.marginPct}%`,
      bVal: `${right.breakdown.marginPct}%`,
      aNum: left.breakdown.marginPct,
      bNum: right.breakdown.marginPct,
    },
    {
      label: 'Jumlah Langkah Bahan',
      aVal: `${left.rec.ingredients.length} bahan`,
      bVal: `${right.rec.ingredients.length} bahan`,
      aNum: left.rec.ingredients.length,
      bNum: right.rec.ingredients.length,
      lowerBetter: true,
    },
  ];

  const renderSideCard = (side: typeof left, label: string, selectedId: string, onChange: (v: string) => void, isWinner: boolean) => (
    <div
      className={`p-4 rounded-2xl atlas-surface space-y-3 ${
        isWinner ? 'border-[var(--profit-border)]' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-mono uppercase tracking-wider atlas-muted">{label}</span>
        {isWinner && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-semibold atlas-pill-profit">
            <Trophy className="w-3 h-3" strokeWidth={1.75} />
            Profit Lebih Tinggi
          </span>
        )}
      </div>

      <select
        value={selectedId}
        onChange={(e) => onChange(e.target.value)}
        className="w-full min-h-[42px] px-3 rounded-xl atlas-subtle text-sm font-medium atlas-text focus:outline-none focus:border-[var(--accent)]"
        aria-label={`Pilih ${label}`}
      >
        {allOptions.map((opt) => (
          <option key={opt.id} value={opt.id}>
            [{opt.tier}] {opt.name}
          </option>
        ))}
      </select>

      <div className="flex items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2.5 min-w-0">
          <AssetImage slug={side.base.slug} label={side.base.name} boxClass="w-10 h-10 rounded-xl text-xs" />
          <div className="min-w-0">
            <div className="font-display font-bold text-sm atlas-text truncate">{side.base.name}</div>
            <div className="text-xs font-mono atlas-muted">
              +{Math.round(side.sim.totalMultiplier * 100)}% ({side.sim.effects.length}/8 efek)
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            loadRecipeIntoLab(side.base.id, side.rec.ingredients);
            onLoadedToLab();
          }}
          className="min-h-[38px] px-3 rounded-xl atlas-subtle hover:border-[var(--accent-border)] text-xs font-semibold atlas-text-2 hover:text-[var(--accent)] inline-flex items-center gap-1.5 shrink-0 transition"
        >
          <FlaskConical className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Muat</span>
        </button>
      </div>

      {/* Ingredients */}
      <div className="flex flex-wrap items-center gap-1">
        {side.rec.ingredients.length === 0 ? (
          <span className="text-xs atlas-muted italic">Tanpa bahan campuran</span>
        ) : (
          side.rec.ingredients.map((ing, i) => (
            <span key={`${ing}-${i}`} className="inline-flex items-center gap-1">
              <span className="px-2 py-0.5 rounded-md atlas-elevated text-[11px] font-medium atlas-text">
                {ing}
              </span>
              {i < side.rec.ingredients.length - 1 && (
                <ArrowRight className="w-3 h-3 atlas-muted" strokeWidth={1.75} />
              )}
            </span>
          ))
        )}
      </div>

      {/* Effects */}
      <div className="flex flex-wrap gap-1 pt-1 border-t border-[var(--border-hairline)]">
        {side.sim.effects.map((eff) => {
          const mult = EFFECTS[eff]?.mult ?? 0;
          return (
            <span
              key={eff}
              className={`px-2 py-0.5 rounded-md text-[11px] font-medium ${
                mult === 0
                  ? 'atlas-pill-danger'
                  : mult >= 0.46
                    ? 'atlas-pill-accent'
                    : 'atlas-subtle atlas-text-2'
              }`}
            >
              {eff} (+{Math.round(mult * 100)}%)
            </span>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Scale className="w-5 h-5 text-[var(--accent)]" strokeWidth={1.75} />
        <div>
          <h2 className="font-display font-bold text-lg atlas-text">Bandingkan 2 Resep</h2>
          <p className="text-xs atlas-text-2">
            Perbandingan langsung profit per unit, ROI, dan efisiensi jumlah bahan.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {renderSideCard(left, 'Resep A', leftId, setLeftId, winnerSide === 'left')}
        {renderSideCard(right, 'Resep B', rightId, setRightId, winnerSide === 'right')}
      </div>

      {/* Head-to-Head Metrics Table */}
      <div className="rounded-2xl atlas-surface overflow-hidden">
        <div className="grid grid-cols-12 px-4 py-2.5 atlas-elevated text-[11px] font-mono uppercase tracking-wider atlas-muted">
          <div className="col-span-6">Metrik Perbandingan</div>
          <div className="col-span-3 text-right">Resep A</div>
          <div className="col-span-3 text-right">Resep B</div>
        </div>
        <div className="divide-y divide-[var(--border-hairline)]">
          {metrics.map((m) => {
            const aWins = m.lowerBetter ? m.aNum < m.bNum : m.aNum > m.bNum;
            const bWins = m.lowerBetter ? m.bNum < m.aNum : m.bNum > m.aNum;
            return (
              <div key={m.label} className="grid grid-cols-12 items-center px-4 py-3 text-sm">
                <div className="col-span-6 atlas-text-2 text-xs sm:text-sm">{m.label}</div>
                <div
                  className={`col-span-3 text-right font-mono tabular-nums text-xs sm:text-sm ${
                    aWins ? 'font-bold text-[var(--profit)]' : 'atlas-text'
                  }`}
                >
                  {m.aVal}
                </div>
                <div
                  className={`col-span-3 text-right font-mono tabular-nums text-xs sm:text-sm ${
                    bWins ? 'font-bold text-[var(--profit)]' : 'atlas-text'
                  }`}
                >
                  {m.bVal}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

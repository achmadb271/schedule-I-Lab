import { useState } from 'react';
import { ArrowLeftRight, FlaskConical, Trophy } from 'lucide-react';
import { CURATED_RECIPES } from '../../data/recipes';
import { CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

export function CompareRecipesPanel() {
  const profile = useActiveProfile();
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);

  const currentLabOption = {
    id: '__current__',
    name: `🧪 Racikan Lab Aktif (${getBaseProduct(selectedBaseId).name}, ${mixSequence.length} bahan)`,
    baseId: selectedBaseId,
    ingredients: mixSequence,
  };

  const allOptions = [currentLabOption, ...profile.savedRecipes, ...CURATED_RECIPES];

  const [leftId, setLeftId] = useState<string>(mixSequence.length > 0 ? '__current__' : 'c8');
  const [rightId, setRightId] = useState<string>('c11');

  const left = allOptions.find((x) => x.id === leftId) || allOptions[1];
  const right = allOptions.find((x) => x.id === rightId) || allOptions[2];

  const evalRecipe = (r: { baseId: string; ingredients: string[] }) => {
    const base = getBaseProduct(r.baseId);
    const sim = simulateMix(base, r.ingredients);
    const modal = base.defaultProdCost + sim.totalIngCost;
    const profitStd = sim.suggestedPrice - modal;
    const hp14 = Math.round(sim.suggestedPrice * 1.4);
    const curfew14 = hp14 + Math.round(hp14 * 0.2);
    const net14 = hp14 - modal;
    const netCurfew = curfew14 - modal;
    const batchNet14 = net14 * base.batchSize;
    return { base, sim, modal, profitStd, hp14, curfew14, net14, netCurfew, batchNet14 };
  };

  const a = evalRecipe(left);
  const b = evalRecipe(right);

  const renderCard = (
    title: string,
    selectedId: string,
    onSelect: (id: string) => void,
    data: ReturnType<typeof evalRecipe>,
    recipe: { baseId: string; ingredients: string[] },
    isWinner: boolean
  ) => {
    const st = CATEGORY_STYLES[data.base.category];
    return (
      <div
        className={`bandar-surface rounded-2xl p-4 sm:p-5 space-y-4 ${
          isWinner ? 'border-emerald-500/60 ring-1 ring-emerald-500/30' : ''
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            {title}
          </span>
          {isWinner && (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-extrabold">
              <Trophy className="w-3.5 h-3.5" /> Profit Lebih Tinggi
            </span>
          )}
        </div>

        <select
          value={selectedId}
          onChange={(e) => onSelect(e.target.value)}
          className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl px-3 py-2.5 text-sm font-bold text-slate-100 focus:outline-none focus:border-emerald-400"
        >
          {allOptions.map((opt) => (
            <option key={opt.id} value={opt.id}>
              {opt.name}
            </option>
          ))}
        </select>

        <div className="flex items-center justify-between">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${st.badge}`}>
            {st.icon} {data.base.name}
          </span>
          <span className="text-xs font-mono text-slate-300">
            {recipe.ingredients.length} bahan • {data.sim.effects.length}/8 efek
          </span>
        </div>

        <div className="space-y-2 text-sm tabular-nums bg-[#070a0f] border border-[#1d293d] rounded-xl p-3.5">
          <div className="flex justify-between">
            <span className="text-slate-400">Harga Saran</span>
            <span className="font-mono font-bold text-white">${data.sim.suggestedPrice}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Total Modal / Unit</span>
            <span className="font-mono font-bold text-amber-400">-{fmtMoney(data.modal)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Profit Standar</span>
            <span className="font-mono font-bold text-emerald-400">{fmtMoney(data.profitStd, true)}</span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#1d293d]">
            <span className="text-slate-300 font-semibold">Profit HP 1.4× / Unit</span>
            <span className="font-mono font-extrabold text-emerald-400 text-base">
              {fmtMoney(data.net14, true)}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-purple-300">Profit HP 1.4× + Curfew</span>
            <span className="font-mono font-extrabold text-purple-300">
              {fmtMoney(data.netCurfew, true)}
            </span>
          </div>
          <div className="flex justify-between pt-2 border-t border-[#1d293d]">
            <span className="text-slate-300">Profit 1 Batch (×{data.base.batchSize})</span>
            <span className="font-mono font-extrabold text-cyan-300">
              {fmtMoney(data.batchNet14, true)}
            </span>
          </div>
        </div>

        <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3 text-xs text-slate-300 leading-relaxed">
          <div className="font-bold text-slate-400 mb-1">Urutan Bahan:</div>
          {recipe.ingredients.length ? recipe.ingredients.join(' → ') : '(Polos)'}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {data.sim.effects.map((e) => (
            <span
              key={e}
              className="text-xs px-2.5 py-1 rounded-lg bg-[#131c2c] border border-[#26354d] text-slate-200 font-semibold"
            >
              {e}
            </span>
          ))}
        </div>

        <button
          onClick={() => loadRecipeIntoLab(recipe.baseId, recipe.ingredients, 'mix')}
          className="w-full py-2.5 rounded-xl accent-pill-active text-xs sm:text-sm font-extrabold flex items-center justify-center gap-1.5"
        >
          <FlaskConical className="w-4 h-4" /> Buka di Lab Racik
        </button>
      </div>
    );
  };

  return (
    <div className="space-y-4 animate-fade">
      <div className="bandar-surface rounded-2xl p-4 sm:p-5">
        <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
          <ArrowLeftRight className="w-5 h-5 text-cyan-400" /> Bandingkan 2 Resep (Head-to-Head)
        </h2>
        <p className="text-sm text-slate-400 mt-0.5">
          Bingung pilih racikan 2 bahan vs 4 bahan? Bandingkan modal, profit HP 1.4×, Curfew, dan profit per batch secara berdampingan.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {renderCard('Resep A', leftId, setLeftId, a, left, a.net14 > b.net14)}
        {renderCard('Resep B', rightId, setRightId, b, right, b.net14 > a.net14)}
      </div>
    </div>
  );
}

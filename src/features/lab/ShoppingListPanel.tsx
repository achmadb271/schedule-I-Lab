import { useState } from 'react';
import { CheckSquare, RotateCcw, ShoppingCart, Truck } from 'lucide-react';
import { CURATED_RECIPES } from '../../data/recipes';
import { getBaseProduct } from '../../data/products';
import { calculateShoppingList, fmtMoney } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import { AssetImage } from '../../components/ui/AssetImage';

export function ShoppingListPanel() {
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const profile = useActiveProfile();

  const [targetUnits, setTargetUnits] = useState(40);
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const base = getBaseProduct(selectedBaseId);
  const plan = calculateShoppingList(mixSequence, Math.max(1, targetUnits));
  const allRecipes = [...profile.savedRecipes, ...CURATED_RECIPES];

  const presets = [
    { label: `1 Batch (${base.batchSize})`, val: base.batchSize },
    { label: '1 Brick (20)', val: 20 },
    { label: '2 Brick (40)', val: 40 },
    { label: '4 Brick (80)', val: 80 },
    { label: '100 Unit', val: 100 },
  ];

  const toggleItem = (name: string) => {
    setChecked((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <div className="space-y-5 animate-fade">
      {/* Header & Target Units */}
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-cyan-400" /> Daftar Belanja Gas-Mart & Bagasi Van
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Hitung total bahan, biaya, dan slot bagasi Veeper (16 slot / 20 pcs per stack) dari racikan Lab aktif.
            </p>
          </div>
          <select
            value=""
            onChange={(e) => {
              const r = allRecipes.find((x) => x.id === e.target.value);
              if (r) {
                loadRecipeIntoLab(r.baseId, r.ingredients);
                setChecked({});
              }
            }}
            className="bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-400"
          >
            <option value="">⚡ Ganti dari Buku Resep...</option>
            {allRecipes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name} ({r.ingredients.length} bahan)
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 pt-3 border-t border-[#1f2d42] items-center">
          <div className="md:col-span-7 space-y-2">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block">
              Target Produksi (Unit)
            </label>
            <div className="flex flex-wrap gap-1.5">
              {presets.map((p) => (
                <button
                  key={p.label}
                  onClick={() => setTargetUnits(p.val)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                    targetUnits === p.val
                      ? 'bg-cyan-500 text-[#090d16] border-cyan-500'
                      : 'bg-[#090d16] text-slate-300 border-[#1f2d42] hover:border-slate-500'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
          <div className="md:col-span-5 flex items-center gap-2">
            <input
              type="number"
              min={1}
              max={2000}
              value={targetUnits}
              onChange={(e) => setTargetUnits(Math.max(1, parseInt(e.target.value, 10) || 1))}
              className="flex-1 bg-[#090d16] border border-[#1f2d42] rounded-xl px-3.5 py-2 font-mono text-base font-extrabold text-emerald-400 focus:outline-none focus:border-cyan-400 tabular-nums"
            />
            <span className="text-xs text-slate-400 shrink-0">
              = {(targetUnits / 20).toFixed(1).replace(/\.0$/, '')} Brick
            </span>
          </div>
        </div>
      </div>

      {mixSequence.length === 0 ? (
        <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-10 text-center space-y-2">
          <p className="text-sm font-bold text-slate-200">Belum ada bahan di Lab Racik!</p>
          <p className="text-xs text-slate-400">
            Tambahkan bahan di tab Lab Racik atau pilih preset resep dari dropdown di atas.
          </p>
        </div>
      ) : (
        <>
          {/* Logistics Summary Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 tabular-nums">
            <div className="bg-[#111827] border border-amber-500/35 rounded-2xl p-4">
              <div className="text-[11px] text-slate-400">Total Biaya Gas-Mart</div>
              <div className="text-2xl font-mono font-extrabold text-amber-400 mt-1">
                {fmtMoney(plan.totalCost)}
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">{plan.totalItems} pcs bahan</div>
            </div>
            <div className="bg-[#111827] border border-cyan-500/35 rounded-2xl p-4">
              <div className="text-[11px] text-slate-400">Total Slot (Stack ×20)</div>
              <div className="text-2xl font-mono font-extrabold text-cyan-400 mt-1">
                {plan.totalStacks} slot
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">1 stack Gas-Mart = 20 pcs</div>
            </div>
            <div className="bg-[#111827] border border-emerald-500/35 rounded-2xl p-4">
              <div className="text-[11px] text-slate-400 flex items-center gap-1">
                <Truck className="w-3.5 h-3.5 text-emerald-400" /> Van Veeper / Delivery
              </div>
              <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">
                {plan.veeperTrips}× trip
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Kapasitas 16 slot / van</div>
            </div>
            <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4">
              <div className="text-[11px] text-slate-400">Bawa Manual (Hotbar)</div>
              <div className="text-2xl font-mono font-extrabold text-slate-100 mt-1">
                {plan.playerBagTrips}× trip
              </div>
              <div className="text-[11px] text-slate-500 mt-0.5">Kapasitas 8 slot tas</div>
            </div>
          </div>

          {/* Interactive Checklist */}
          <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-slate-100 flex items-center gap-2">
                <CheckSquare className="w-4 h-4 text-emerald-400" /> Checklist Belanja ({base.name} ×{targetUnits})
              </h3>
              <button
                onClick={() => setChecked({})}
                className="px-2.5 py-1 rounded-lg bg-[#090d16] hover:bg-[#1a2436] border border-[#1f2d42] text-[11px] text-slate-300 font-semibold flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset Ceklis
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {plan.items.map((item) => {
                const isDone = !!checked[item.name];
                return (
                  <label
                    key={item.name}
                    className={`flex items-center justify-between gap-3 p-3 rounded-xl border cursor-pointer transition ${
                      isDone
                        ? 'bg-emerald-500/10 border-emerald-500/35 opacity-70'
                        : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <input
                        type="checkbox"
                        checked={isDone}
                        onChange={() => toggleItem(item.name)}
                        className="accent-emerald-500 w-4 h-4 shrink-0"
                      />
                      <AssetImage
                        slug={item.slug}
                        fallbackEmoji={item.icon}
                        boxClass="w-9 h-9 rounded-lg bg-[#111827] border border-[#1f2d42] text-lg"
                      />
                      <div className="min-w-0">
                        <div className={`text-xs sm:text-sm font-bold text-slate-100 truncate ${isDone ? 'line-through' : ''}`}>
                          {item.name}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {item.countPerUnit}× per unit • {item.stacksNeeded} slot stack
                        </div>
                      </div>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <div className="font-mono text-sm font-extrabold text-cyan-300">
                        {item.totalQty} pcs
                      </div>
                      <div className="font-mono text-[11px] text-amber-400">
                        {fmtMoney(item.totalCost)}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

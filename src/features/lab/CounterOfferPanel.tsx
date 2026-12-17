import { useState } from 'react';
import { Scale, Moon, ShieldCheck, Flame, AlertCircle } from 'lucide-react';
import { CURATED_RECIPES } from '../../data/recipes';
import { CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

export function CounterOfferPanel() {
  const selectedBaseId = useAppStore((s) => s.selectedBaseId);
  const mixSequence = useAppStore((s) => s.mixSequence);
  const customProdCosts = useAppStore((s) => s.customProdCosts);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const profile = useActiveProfile();

  const [qty, setQty] = useState(3);
  const [npcOffer, setNpcOffer] = useState('');

  const base = getBaseProduct(selectedBaseId);
  const st = CATEGORY_STYLES[base.category];
  const sim = simulateMix(base, mixSequence);
  const prodCostUnit = customProdCosts[base.id] !== undefined ? customProdCosts[base.id] : base.defaultProdCost;
  const totalModal = (prodCostUnit + sim.totalIngCost) * qty;
  const baseTotal = sim.suggestedPrice * qty;

  const tiers = [
    {
      label: 'Aman (1.40x)',
      sub: 'Hampir pasti diterima semua pelanggan',
      mult: 1.4,
      icon: ShieldCheck,
      cardCls: 'border-emerald-500/40 bg-emerald-500/10',
      priceCls: 'text-emerald-400',
    },
    {
      label: 'Sweet Spot (1.50x)',
      sub: 'Ideal untuk loyal / kecanduan sedang–tinggi',
      mult: 1.5,
      icon: Flame,
      cardCls: 'border-amber-500/40 bg-amber-500/10',
      priceCls: 'text-amber-300',
    },
    {
      label: 'Agresif (1.60x)',
      sub: 'Khusus Addict Tinggi (Green Crack / Meth / Cocaine)',
      mult: 1.6,
      icon: AlertCircle,
      cardCls: 'border-rose-500/40 bg-rose-500/10',
      priceCls: 'text-rose-300',
    },
  ];

  const offerNum = parseFloat(npcOffer);
  const offerRatio = !isNaN(offerNum) && offerNum > 0 && baseTotal > 0 ? offerNum / baseTotal : null;
  const allRecipes = [...profile.savedRecipes, ...CURATED_RECIPES];

  return (
    <div className="space-y-5 animate-fade">
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-base sm:text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <Scale className="w-5 h-5 text-purple-400" /> Kalkulator Nego Cepat (Counter-Offer HP)
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Buka cepat di HP saat ada chat order masuk di game agar langsung tahu angka counter-offer terbaik.
            </p>
          </div>
          <select
            value=""
            onChange={(e) => {
              const r = allRecipes.find((x) => x.id === e.target.value);
              if (r) loadRecipeIntoLab(r.baseId, r.ingredients);
            }}
            className="bg-[#090d16] border border-[#1f2d42] rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-purple-400"
          >
            <option value="">⚡ Pilih Resep Cepat...</option>
            {allRecipes.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        {/* Active Recipe Summary */}
        <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${st.badge}`}>
              {st.icon} {base.name}
            </span>
            <div className="text-xs text-slate-300 mt-1.5">
              {mixSequence.length ? mixSequence.join(' → ') : 'Polos (tanpa bahan campuran)'}
            </div>
          </div>
          <div className="text-right tabular-nums">
            <div className="text-[11px] text-slate-400">Harga Saran / Unit</div>
            <div className="font-mono text-xl font-extrabold text-white">${sim.suggestedPrice}</div>
          </div>
        </div>

        {/* Quantity & NPC Offer Input */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300">Jumlah Unit Diminta NPC</span>
              <span className="font-mono font-extrabold text-emerald-400 text-base tabular-nums">{qty}×</span>
            </div>
            <div className="grid grid-cols-6 gap-1.5">
              {[1, 2, 3, 5, 8, 10].map((n) => (
                <button
                  key={n}
                  onClick={() => setQty(n)}
                  className={`py-2 rounded-xl font-mono text-xs font-bold border transition ${
                    qty === n
                      ? 'bg-emerald-500 text-[#090d16] border-emerald-500'
                      : 'bg-[#090d16] text-slate-300 border-[#1f2d42] hover:border-slate-500'
                  }`}
                >
                  {n}×
                </button>
              ))}
            </div>
            <input
              type="range"
              min={1}
              max={20}
              value={qty}
              onChange={(e) => setQty(parseInt(e.target.value, 10))}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 block">
              Tawaran Awal NPC di Chat (Opsional, $)
            </label>
            <div className="relative">
              <span className="absolute left-3.5 top-2.5 font-mono font-bold text-amber-400 text-sm">$</span>
              <input
                type="number"
                value={npcOffer}
                onChange={(e) => setNpcOffer(e.target.value)}
                placeholder={`Misal: ${baseTotal}`}
                className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl pl-8 pr-3 py-2 font-mono text-sm font-bold text-slate-100 placeholder-slate-600 focus:outline-none focus:border-purple-400 tabular-nums"
              />
            </div>
            {offerRatio !== null && (
              <div className="text-xs px-3 py-2 rounded-xl bg-[#090d16] border border-[#1f2d42] text-slate-300">
                Tawaran NPC = <b className="font-mono text-cyan-400">{offerRatio.toFixed(2)}x</b> dari harga saran (${baseTotal}).{' '}
                {offerRatio < 1.35 ? (
                  <span className="text-amber-300 font-bold">Naikkan via Counter-Offer!</span>
                ) : (
                  <span className="text-emerald-400 font-bold">Sudah tinggi, aman langsung gas atau tambah tipis!</span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3 Counter-Offer Tier Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 tabular-nums">
        {tiers.map((t) => {
          const Icon = t.icon;
          const unitPrice = Math.round(sim.suggestedPrice * t.mult);
          const totalAsk = unitPrice * qty;
          const curfewBonus = Math.round(totalAsk * 0.2);
          const totalWithCurfew = totalAsk + curfewBonus;
          const netNoCurfew = totalAsk - totalModal;
          const netWithCurfew = totalWithCurfew - totalModal;

          return (
            <div key={t.label} className={`rounded-2xl border p-4 sm:p-5 space-y-3 ${t.cardCls}`}>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className={`text-sm font-extrabold flex items-center gap-1.5 ${t.priceCls}`}>
                    <Icon className="w-4 h-4" /> {t.label}
                  </div>
                  <div className="text-[11px] text-slate-300/80 mt-0.5">{t.sub}</div>
                </div>
              </div>

              <div className="bg-[#090d16]/85 border border-[#1f2d42] rounded-xl p-3.5 text-center">
                <div className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                  Ketik Harga Counter-Offer Ini
                </div>
                <div className={`text-3xl font-mono font-extrabold mt-1 ${t.priceCls}`}>
                  ${totalAsk}
                </div>
                <div className="text-[11px] font-mono text-slate-400 mt-0.5">
                  (${unitPrice} / unit × {qty})
                </div>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-300">Profit Bersih Siang</span>
                  <span className="font-mono font-bold text-slate-100">
                    {fmtMoney(netNoCurfew, true)}
                  </span>
                </div>
                <div className="flex justify-between items-center pt-1.5 border-t border-white/10">
                  <span className="text-purple-200 flex items-center gap-1 font-semibold">
                    <Moon className="w-3.5 h-3.5" /> + Curfew (20%)
                  </span>
                  <span className="font-mono font-extrabold text-purple-200">
                    ${totalWithCurfew}
                  </span>
                </div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-purple-300/80">Profit Bersih Late Night</span>
                  <span className="font-mono font-bold text-emerald-300">
                    {fmtMoney(netWithCurfew, true)} (+${curfewBonus})
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

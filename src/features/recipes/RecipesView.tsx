import { useState } from 'react';
import { BookOpen, FlaskConical, Search, ShoppingCart, Trash2 } from 'lucide-react';
import { CURATED_RECIPES } from '../../data/recipes';
import { CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

const RECIPE_FILTERS = ['Semua', 'Weed', 'Meth', 'Shrooms', 'Cocaine', 'Personal', '⭐ Resep Saya'];

export function RecipesView() {
  const recipeFilter = useAppStore((s) => s.recipeFilter);
  const setRecipeFilter = useAppStore((s) => s.setRecipeFilter);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const setLabSubTab = useAppStore((s) => s.setLabSubTab);
  const deleteSavedRecipe = useAppStore((s) => s.deleteSavedRecipe);
  const profile = useActiveProfile();

  const [query, setQuery] = useState('');

  const all = [...profile.savedRecipes, ...CURATED_RECIPES].filter((r) => {
    const base = getBaseProduct(r.baseId);
    if (recipeFilter === '⭐ Resep Saya' && !r.isUser) return false;
    if (recipeFilter === 'Personal' && !r.isUtility) return false;
    if (['Weed', 'Meth', 'Shrooms', 'Cocaine'].includes(recipeFilter) && base.category !== recipeFilter) {
      return false;
    }
    const q = query.trim().toLowerCase();
    if (q) {
      const sim = simulateMix(base, r.ingredients);
      const hay = [r.name, base.name, r.note || '', ...r.ingredients, ...sim.effects].join(' ').toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <section className="space-y-5 animate-fade">
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" /> Buku Resep Pilihan & Resep Saya
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            18 resep teruji + resep custom milikmu. Buka di Lab atau langsung buat Daftar Belanja Gas-Mart.
          </p>
        </div>
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari resep, bahan, atau efek..."
            className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {RECIPE_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setRecipeFilter(f)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition border ${
              recipeFilter === f
                ? 'bg-emerald-500 text-[#090d16] border-emerald-500 font-bold'
                : 'bg-[#111827] text-slate-300 border-[#1f2d42] hover:border-slate-500'
            }`}
          >
            {f === '⭐ Resep Saya' ? `${f} (${profile.savedRecipes.length})` : f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {all.length === 0 ? (
          <div className="col-span-full bg-[#111827] border border-[#1f2d42] rounded-2xl p-10 text-center text-sm text-slate-400">
            Tidak ada resep ditemukan.
          </div>
        ) : (
          all.map((r) => {
            const base = getBaseProduct(r.baseId);
            const sim = simulateMix(base, r.ingredients);
            const totalModal = base.defaultProdCost + sim.totalIngCost;
            const profit = sim.suggestedPrice - totalModal;
            const st = CATEGORY_STYLES[base.category];

            return (
              <div
                key={r.id}
                className="bg-[#111827] border border-[#1f2d42] hover:border-slate-500 rounded-2xl p-4 sm:p-5 flex flex-col justify-between transition"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div>
                      <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${st.badge}`}>
                        {st.icon} {base.name}
                      </span>
                      <h3 className="text-sm sm:text-base font-extrabold text-slate-100 mt-2">{r.name}</h3>
                    </div>
                    <div className="text-right shrink-0 tabular-nums">
                      <div className="text-lg font-mono font-extrabold text-emerald-400">
                        ${sim.suggestedPrice}
                      </div>
                      <div className="text-[11px] font-mono text-slate-400">
                        Modal ~{fmtMoney(totalModal)}
                      </div>
                    </div>
                  </div>
                  {r.note && <p className="text-xs text-slate-400 mb-3">{r.note}</p>}
                  <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-2.5 mb-3 flex flex-wrap items-center gap-1 text-xs">
                    {r.ingredients.map((ing, i) => (
                      <span key={`${ing}-${i}`} className="inline-flex items-center gap-1">
                        <span className="px-2 py-0.5 rounded bg-[#1a2436] text-slate-200 font-medium">
                          {ing}
                        </span>
                        {i < r.ingredients.length - 1 && <span className="text-slate-500">→</span>}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#1f2d42]">
                  <div className="text-xs tabular-nums">
                    <span className="text-slate-400">Est. Profit:</span>{' '}
                    <b className="font-mono text-emerald-400">{fmtMoney(profit, true)}</b>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {r.isUser && (
                      <button
                        onClick={() => deleteSavedRecipe(r.id)}
                        className="p-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                        title="Hapus resep"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <button
                      onClick={() => {
                        loadRecipeIntoLab(r.baseId, r.ingredients);
                        setLabSubTab('shopping');
                      }}
                      className="p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-300 text-xs font-bold transition flex items-center gap-1"
                      title="Buat Daftar Belanja Gas-Mart"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients)}
                      className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] text-xs font-extrabold transition flex items-center gap-1"
                    >
                      <FlaskConical className="w-3.5 h-3.5" /> Lab
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}

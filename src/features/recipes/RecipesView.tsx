import { useState } from 'react';
import { BookOpen, FlaskConical, Pin, Scale, Search, ShoppingCart, Trash2 } from 'lucide-react';
import { CURATED_RECIPES } from '../../data/recipes';
import { CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

const RECIPE_FILTERS = ['Semua', 'Weed', 'Meth', 'Shrooms', 'Cocaine', 'Personal', '⭐ Resep Saya'];

export function RecipesView() {
  const recipeFilter = useAppStore((s) => s.recipeFilter);
  const setRecipeFilter = useAppStore((s) => s.setRecipeFilter);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const deleteSavedRecipe = useAppStore((s) => s.deleteSavedRecipe);
  const togglePinRecipe = useAppStore((s) => s.togglePinRecipe);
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
    <section className="space-y-4 animate-fade">
      <div className="bandar-surface rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" /> Buku Resep & Resep Saya
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Tap ikon Pin (📌) agar resep andalanmu langsung tampil di Beranda Markas!
          </p>
        </div>
        <div className="relative w-full sm:w-72 shrink-0">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari resep, bahan, atau efek..."
            className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {RECIPE_FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setRecipeFilter(f)}
            className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition border ${
              recipeFilter === f
                ? 'accent-pill-active'
                : 'bg-[#0e1420] text-slate-300 border-[#1d293d] hover:border-slate-500'
            }`}
          >
            {f === '⭐ Resep Saya' ? `${f} (${profile.savedRecipes.length})` : f}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {all.length === 0 ? (
          <div className="col-span-full bandar-surface rounded-2xl p-10 text-center text-sm text-slate-400">
            Tidak ada resep ditemukan.
          </div>
        ) : (
          all.map((r) => {
            const base = getBaseProduct(r.baseId);
            const sim = simulateMix(base, r.ingredients);
            const totalModal = base.defaultProdCost + sim.totalIngCost;
            const profit = sim.suggestedPrice - totalModal;
            const st = CATEGORY_STYLES[base.category];
            const isPinned = profile.pinnedRecipeIds.includes(r.id);

            return (
              <div
                key={r.id}
                className="bandar-surface hover:border-slate-500 rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5 transition"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2.5">
                    <div>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${st.badge}`}>
                        {st.icon} {base.name}
                      </span>
                      <h3 className="text-base font-extrabold text-white mt-2 leading-snug">
                        {r.name}
                      </h3>
                    </div>
                    <div className="flex items-start gap-2 shrink-0">
                      <div className="text-right tabular-nums">
                        <div className="text-lg font-mono font-extrabold text-emerald-400">
                          ${sim.suggestedPrice}
                        </div>
                        <div className="text-xs font-mono text-slate-400">
                          Modal {fmtMoney(totalModal)}
                        </div>
                      </div>
                      <button
                        onClick={() => togglePinRecipe(r.id)}
                        className={`p-2 rounded-xl border transition ${
                          isPinned
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-[#070a0f] border-[#1d293d] text-slate-400 hover:text-amber-300'
                        }`}
                        title={isPinned ? 'Lepas dari Markas' : 'Pin ke Markas'}
                      >
                        <Pin className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  {r.note && <p className="text-xs sm:text-sm text-slate-300 mb-3">{r.note}</p>}
                  <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3 flex flex-wrap items-center gap-1.5 text-xs">
                    {r.ingredients.map((ing, i) => (
                      <span key={`${ing}-${i}`} className="inline-flex items-center gap-1">
                        <span className="px-2 py-0.5 rounded bg-[#131c2c] text-slate-100 font-semibold">
                          {ing}
                        </span>
                        {i < r.ingredients.length - 1 && <span className="text-slate-500">→</span>}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#1d293d]">
                  <div className="text-xs sm:text-sm tabular-nums">
                    <span className="text-slate-400">Profit:</span>{' '}
                    <b className="font-mono text-emerald-400">{fmtMoney(profit, true)}</b>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {r.isUser && (
                      <button
                        onClick={() => deleteSavedRecipe(r.id)}
                        className="p-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition"
                        title="Hapus resep"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients, 'nego')}
                      className="p-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-200 transition"
                      title="Buka di Kalkulator Nego"
                    >
                      <Scale className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients, 'shopping')}
                      className="p-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-200 transition"
                      title="Daftar Belanja Gas-Mart"
                    >
                      <ShoppingCart className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients, 'mix')}
                      className="px-3.5 py-2 rounded-xl accent-pill-active text-xs font-extrabold transition flex items-center gap-1"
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

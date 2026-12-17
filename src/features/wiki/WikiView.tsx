import { Library, Search, Sparkles } from 'lucide-react';
import { BASE_PRODUCTS, CATEGORY_STYLES } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECT_NAMES, EFFECTS } from '../../data/effects';
import { WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../../data/wiki';
import { useAppStore } from '../../store/useAppStore';
import type { WikiSubTabId } from '../../types';
import { AssetImage } from '../../components/ui/AssetImage';

const WIKI_TABS: { id: WikiSubTabId; label: string }[] = [
  { id: 'products', label: '🌿 Produk Dasar (7)' },
  { id: 'ingredients', label: '🧪 16 Bahan' },
  { id: 'equipment', label: '💡 Peralatan & Mesin' },
  { id: 'vehicles', label: '🚐 Alat & Kendaraan' },
  { id: 'business', label: '🏢 Properti & Bisnis' },
  { id: 'effects', label: '✨ Kamus 34 Efek' },
];

export function WikiView() {
  const wikiSubTab = useAppStore((s) => s.wikiSubTab);
  const setWikiSubTab = useAppStore((s) => s.setWikiSubTab);
  const wikiSearch = useAppStore((s) => s.wikiSearch);
  const setWikiSearch = useAppStore((s) => s.setWikiSearch);
  const openWikiModal = useAppStore((s) => s.openWikiModal);
  const openSolverForEffects = useAppStore((s) => s.openSolverForEffects);

  const q = wikiSearch.trim().toLowerCase();

  return (
    <section className="space-y-5 animate-fade">
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <Library className="w-5 h-5 text-emerald-400" /> Ensiklopedia Wiki & Kamus 34 Efek
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Tap item mana saja untuk Infobox lengkap, atau tap efek untuk langsung cari racikannya di Auto-Solver.
            </p>
          </div>
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={wikiSearch}
              onChange={(e) => setWikiSearch(e.target.value)}
              placeholder="Filter item atau efek..."
              className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {WIKI_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setWikiSubTab(t.id)}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition border ${
                wikiSubTab === t.id
                  ? 'bg-emerald-500 text-[#090d16] border-emerald-500'
                  : 'bg-[#090d16] text-slate-300 border-[#1f2d42] hover:border-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {wikiSubTab === 'products' &&
          BASE_PRODUCTS.filter(
            (p) => !q || `${p.name} ${p.category} ${p.initialEffect || ''} ${p.desc}`.toLowerCase().includes(q)
          ).map((p) => {
            const st = CATEGORY_STYLES[p.category];
            return (
              <button
                key={p.id}
                onClick={() => openWikiModal({ kind: 'product', idOrSlug: p.id })}
                className="text-left bg-[#111827] hover:bg-[#1a2436] border border-[#1f2d42] hover:border-emerald-500/40 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <AssetImage
                      slug={p.slug}
                      fallbackEmoji={st.icon}
                      boxClass="w-10 h-10 rounded-xl bg-[#090d16] border border-[#1f2d42] text-xl"
                    />
                    <span className="font-mono text-sm font-extrabold text-amber-400 tabular-nums">
                      ${p.basePrice}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-100">{p.name}</h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">{p.desc}</p>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-[#1f2d42]">
                  <span className="text-emerald-400 font-semibold">{p.initialEffect || 'Polos'}</span>
                  <span className="text-slate-400">Infobox →</span>
                </div>
              </button>
            );
          })}

        {wikiSubTab === 'ingredients' &&
          INGREDIENTS.filter(
            (i) => !q || `${i.name} ${i.baseEffect} ${Object.values(i.reactions).join(' ')}`.toLowerCase().includes(q)
          ).map((ing) => {
            const pct = Math.round((EFFECTS[ing.baseEffect]?.mult || 0) * 100);
            return (
              <button
                key={ing.slug}
                onClick={() => openWikiModal({ kind: 'ingredient', idOrSlug: ing.name })}
                className="text-left bg-[#111827] hover:bg-[#1a2436] border border-[#1f2d42] hover:border-emerald-500/40 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <AssetImage
                      slug={ing.slug}
                      fallbackEmoji={ing.icon}
                      boxClass="w-10 h-10 rounded-xl bg-[#090d16] border border-[#1f2d42] text-xl"
                    />
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 tabular-nums">
                      ${ing.cost}
                    </span>
                  </div>
                  <h3 className="text-base font-extrabold text-slate-100">{ing.name}</h3>
                  <div className="text-xs text-slate-400 mt-1">
                    Efek: <b className="text-slate-200">{ing.baseEffect}</b>{' '}
                    <span className="font-mono text-emerald-400">(+{pct}%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-[#1f2d42]">
                  <span className="text-cyan-400 font-semibold">
                    {Object.keys(ing.reactions).length} Reaksi Mutasi
                  </span>
                  <span className="text-slate-400">Detail →</span>
                </div>
              </button>
            );
          })}

        {wikiSubTab === 'effects' &&
          EFFECT_NAMES.filter(
            (n) => !q || `${n} ${EFFECTS[n].desc} ${EFFECTS[n].tier}`.toLowerCase().includes(q)
          ).map((name) => {
            const info = EFFECTS[name];
            const pct = Math.round(info.mult * 100);
            const direct = [
              ...INGREDIENTS.filter((i) => i.baseEffect === name).map((i) => `${i.icon} ${i.name}`),
              ...BASE_PRODUCTS.filter((p) => p.initialEffect === name).map((p) => p.name),
            ];
            const paths: { f: string; ing: string }[] = [];
            INGREDIENTS.forEach((ing) =>
              Object.entries(ing.reactions).forEach(([f, t]) => {
                if (t === name) paths.push({ f, ing: `${ing.icon} ${ing.name}` });
              })
            );

            return (
              <div
                key={name}
                className={`bg-[#111827] border rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 ${
                  info.tier === 'Sultan'
                    ? 'border-amber-500/40'
                    : info.tier === 'Zonk'
                      ? 'border-rose-500/35'
                      : 'border-[#1f2d42]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div>
                      <span className="text-[10px] font-bold uppercase text-slate-400">{info.tier}</span>
                      <h3
                        className={`text-base font-extrabold ${
                          info.tier === 'Sultan'
                            ? 'text-amber-300'
                            : info.tier === 'Zonk'
                              ? 'text-rose-300'
                              : 'text-slate-100'
                        }`}
                      >
                        {name}
                      </h3>
                    </div>
                    <span
                      className={`font-mono text-xs font-bold px-2.5 py-0.5 rounded-lg tabular-nums ${
                        info.tier === 'Sultan'
                          ? 'bg-amber-500/20 text-amber-300'
                          : info.tier === 'Zonk'
                            ? 'bg-rose-500/20 text-rose-400'
                            : 'bg-[#1a2436] text-emerald-400'
                      }`}
                    >
                      +{pct}%
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3">{info.desc}</p>
                  {direct.length > 0 && (
                    <div className="mb-2 p-2 rounded-lg bg-[#090d16] border border-[#1f2d42] text-xs">
                      <span className="text-slate-500">Bawaan:</span>{' '}
                      <b className="text-slate-200">{direct.join(', ')}</b>
                    </div>
                  )}
                  <div className="space-y-1">
                    {paths.length > 0 ? (
                      paths.map((p, idx) => (
                        <div
                          key={`${p.f}-${idx}`}
                          className="text-xs bg-[#090d16] px-2.5 py-1.5 rounded-lg border border-[#1f2d42] flex items-center justify-between gap-1"
                        >
                          <span className="text-slate-300 truncate">{p.f}</span>
                          <span className="text-slate-500">+</span>
                          <span className="text-amber-300 font-semibold shrink-0">{p.ing}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-slate-500 italic">Hanya dari bahan/produk dasar.</div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => openSolverForEffects([name], `Target Efek: ${name}`)}
                  className="w-full py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold transition flex items-center justify-center gap-1"
                >
                  <Sparkles className="w-3.5 h-3.5" /> Cari Racikan Efek Ini
                </button>
              </div>
            );
          })}

        {['equipment', 'vehicles', 'business'].includes(wikiSubTab) &&
          (() => {
            const map = {
              equipment: [WIKI_EQUIPMENT, 'Peralatan & Mesin'] as const,
              vehicles: [WIKI_PACK_VEHICLES, 'Alat & Kendaraan'] as const,
              business: [WIKI_BIZ_STAFF, 'Properti & Bisnis'] as const,
            };
            const [arr, catLabel] = map[wikiSubTab as 'equipment' | 'vehicles' | 'business'];
            return arr
              .filter((x) => !q || `${x.name} ${x.shop} ${x.desc} ${x.price}`.toLowerCase().includes(q))
              .map((item) => (
                <button
                  key={item.slug}
                  onClick={() => openWikiModal({ kind: 'generic', idOrSlug: item.slug, categoryLabel: catLabel })}
                  className="text-left bg-[#111827] hover:bg-[#1a2436] border border-[#1f2d42] hover:border-emerald-500/40 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <AssetImage
                        slug={item.slug}
                        fallbackEmoji={item.icon}
                        boxClass="w-10 h-10 rounded-xl bg-[#090d16] border border-[#1f2d42] text-xl"
                      />
                      <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400">
                        {item.price}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-100">{item.name}</h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">{item.desc}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] pt-2.5 border-t border-[#1f2d42]">
                    <span className="text-cyan-400 font-semibold">{item.shop}</span>
                    <span className="text-slate-400">Infobox →</span>
                  </div>
                </button>
              ));
          })()}
      </div>
    </section>
  );
}

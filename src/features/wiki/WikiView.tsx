import { BookMarked, Clock, CreditCard, Search, Sparkles } from 'lucide-react';
import { BASE_PRODUCTS, CATEGORY_STYLES } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECT_NAMES, EFFECTS } from '../../data/effects';
import {
  SHOP_DIRECTORY,
  WIKI_BIZ_STAFF,
  WIKI_EQUIPMENT,
  WIKI_PACK_VEHICLES,
} from '../../data/wiki';
import { GAME_GUIDES } from '../../data/guides';
import { useAppStore } from '../../store/useAppStore';
import type { WikiSubTabId } from '../../types';
import { AssetImage } from '../../components/ui/AssetImage';

const WIKI_TABS: { id: WikiSubTabId; label: string }[] = [
  { id: 'products', label: '🌿 Produk (7)' },
  { id: 'ingredients', label: '🧪 16 Bahan' },
  { id: 'effects', label: '✨ 34 Efek' },
  { id: 'equipment', label: '💡 Alat & Shrooms' },
  { id: 'properties', label: '🏢 Properti & Toko' },
  { id: 'vehicles', label: '🔫 Kendaraan & Senjata' },
  { id: 'guides', label: '📖 Panduan Mekanik' },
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
      <div className="bandar-surface rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-white flex items-center gap-2">
              <BookMarked className="w-5 h-5 text-emerald-400" /> Ensiklopedia Fandom Schedule I
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Tap item mana saja untuk Fandom Infobox & cross-link antar artikel, atau baca Panduan Mekanik lengkap (Cartel, Shrooms, Polisi, Casino).
            </p>
          </div>
          <div className="relative w-full md:w-72 shrink-0">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={wikiSearch}
              onChange={(e) => setWikiSearch(e.target.value)}
              placeholder="Filter item, toko, senjata, efek..."
              className="w-full bg-[#070a0f] border border-[#26354d] rounded-xl pl-10 pr-3 py-2.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-400 transition"
            />
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {WIKI_TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setWikiSubTab(t.id)}
              className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition border ${
                wikiSubTab === t.id
                  ? 'accent-pill-active'
                  : 'bg-[#070a0f] text-slate-300 border-[#1d293d] hover:border-slate-500'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. PRODUCTS */}
      {wikiSubTab === 'products' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {BASE_PRODUCTS.filter(
            (p) => !q || `${p.name} ${p.category} ${p.initialEffect || ''} ${p.desc}`.toLowerCase().includes(q)
          ).map((p) => {
            const st = CATEGORY_STYLES[p.category];
            return (
              <button
                key={p.id}
                onClick={() => openWikiModal({ kind: 'product', idOrSlug: p.id })}
                className="text-left bandar-surface hover:border-emerald-400/50 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <AssetImage slug={p.slug} fallbackEmoji={st.icon} boxClass="w-11 h-11 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl" />
                    <span className="font-mono text-base font-extrabold text-amber-400 tabular-nums">${p.basePrice}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-white">{p.name}</h3>
                  <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">{p.desc}</p>
                </div>
                <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#1d293d]">
                  <span className="text-emerald-400 font-bold">{p.unlockRank}</span>
                  <span className="text-cyan-300 font-semibold">Infobox →</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 2. INGREDIENTS */}
      {wikiSubTab === 'ingredients' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INGREDIENTS.filter(
            (i) => !q || `${i.name} ${i.baseEffect} ${i.unlockRankLabel} ${Object.values(i.reactions).join(' ')}`.toLowerCase().includes(q)
          ).map((ing) => {
            const pct = Math.round((EFFECTS[ing.baseEffect]?.mult || 0) * 100);
            return (
              <button
                key={ing.slug}
                onClick={() => openWikiModal({ kind: 'ingredient', idOrSlug: ing.name })}
                className="text-left bandar-surface hover:border-emerald-400/50 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <AssetImage slug={ing.slug} fallbackEmoji={ing.icon} boxClass="w-11 h-11 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl" />
                    <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400 tabular-nums">${ing.cost}</span>
                  </div>
                  <h3 className="text-base font-extrabold text-white">{ing.name}</h3>
                  <div className="text-xs sm:text-sm text-slate-300 mt-1">
                    Efek: <b className="text-white">{ing.baseEffect}</b> <span className="font-mono text-emerald-400">(+{pct}%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#1d293d]">
                  <span className="text-cyan-300 font-bold">{ing.unlockRankLabel}</span>
                  <span className="text-slate-300">{Object.keys(ing.reactions).length} Mutasi →</span>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* 3. EFFECTS */}
      {wikiSubTab === 'effects' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {EFFECT_NAMES.filter(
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
                className={`bandar-surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3 ${
                  info.tier === 'Sultan' ? 'border-amber-500/45' : info.tier === 'Zonk' ? 'border-rose-500/40' : ''
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div>
                      <span className="text-xs font-bold uppercase text-slate-400">{info.tier}</span>
                      <h3 className={`text-base font-extrabold ${info.tier === 'Sultan' ? 'text-amber-300' : info.tier === 'Zonk' ? 'text-rose-300' : 'text-white'}`}>
                        {name}
                      </h3>
                    </div>
                    <span className={`font-mono text-sm font-extrabold px-2.5 py-0.5 rounded-lg tabular-nums ${info.tier === 'Sultan' ? 'bg-amber-500/20 text-amber-300' : info.tier === 'Zonk' ? 'bg-rose-500/20 text-rose-300' : 'bg-[#131c2c] text-emerald-400'}`}>
                      +{pct}%
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 mb-3">{info.desc}</p>
                  {direct.length > 0 && (
                    <div className="mb-2 p-2.5 rounded-xl bg-[#070a0f] border border-[#1d293d] text-xs">
                      <span className="text-slate-400">Bawaan:</span> <b className="text-white">{direct.join(', ')}</b>
                    </div>
                  )}
                  <div className="space-y-1.5">
                    {paths.length > 0 ? (
                      paths.map((p, idx) => (
                        <div key={`${p.f}-${idx}`} className="text-xs bg-[#070a0f] px-3 py-2 rounded-xl border border-[#1d293d] flex items-center justify-between gap-1">
                          <span className="text-slate-200 truncate">{p.f}</span>
                          <span className="text-slate-500">+</span>
                          <span className="text-amber-300 font-bold shrink-0">{p.ing}</span>
                        </div>
                      ))
                    ) : (
                      <div className="text-xs text-slate-500 italic">Hanya dari bahan/produk dasar.</div>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => openSolverForEffects([name], `Target Efek: ${name}`)}
                  className="w-full py-2.5 rounded-xl accent-soft-box border text-xs sm:text-sm font-extrabold transition flex items-center justify-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" /> Cari Racikan Efek Ini
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* 4. EQUIPMENT & SHROOMS GEAR */}
      {wikiSubTab === 'equipment' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WIKI_EQUIPMENT.filter(
            (x) => !q || `${x.name} ${x.shop} ${x.desc} ${x.price}`.toLowerCase().includes(q)
          ).map((item) => (
            <button
              key={item.slug}
              onClick={() => openWikiModal({ kind: 'generic', idOrSlug: item.slug, categoryLabel: 'Peralatan & Mesin' })}
              className="text-left bandar-surface hover:border-emerald-400/50 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <AssetImage slug={item.slug} fallbackEmoji={item.icon} boxClass="w-11 h-11 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl" />
                  <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400">{item.price}</span>
                </div>
                <h3 className="text-base font-extrabold text-white">{item.name}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#1d293d]">
                <span className="text-cyan-300 font-bold">{item.shop}</span>
                <span className="text-slate-300">Detail →</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 5. PROPERTIES, BUSINESSES & FULL SHOP DIRECTORY */}
      {wikiSubTab === 'properties' && (
        <div className="space-y-6">
          <div>
            <h3 className="text-base font-extrabold text-white mb-3">🏪 Direktori Toko, Jam Buka & Pembayaran (Cash vs Bank)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {SHOP_DIRECTORY.filter(
                (s) => !q || `${s.name} ${s.district} ${s.sells.join(' ')} ${s.payment}`.toLowerCase().includes(q)
              ).map((shop) => (
                <div key={shop.slug} className="bandar-surface rounded-2xl p-4 sm:p-5 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{shop.icon}</span>
                      <div>
                        <h4 className="text-base font-extrabold text-white">{shop.name}</h4>
                        <div className="text-xs text-slate-400">{shop.district} • Penjaga: {shop.owner}</div>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-extrabold px-2.5 py-1 rounded-lg border shrink-0 flex items-center gap-1 ${
                        shop.payment === 'Cash'
                          ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                          : shop.payment === 'Bank / Card'
                            ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                            : 'bg-amber-500/15 border-amber-500/40 text-amber-300'
                      }`}
                    >
                      <CreditCard className="w-3.5 h-3.5" /> {shop.payment}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> Jam Buka: {shop.hours}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {shop.sells.map((item) => (
                      <span key={item} className="text-xs px-2.5 py-1 rounded-lg bg-[#070a0f] border border-[#1d293d] text-slate-200">
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="text-xs text-slate-300 bg-[#070a0f] border border-[#1d293d] rounded-xl px-3 py-2">
                    <b className="text-emerald-400">💡</b> {shop.tip}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-base font-extrabold text-white mb-3">🏰 Properti, Karyawan & Bisnis Cuci Uang</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {WIKI_BIZ_STAFF.filter(
                (x) => !q || `${x.name} ${x.shop} ${x.desc} ${x.price}`.toLowerCase().includes(q)
              ).map((item) => (
                <button
                  key={item.slug}
                  onClick={() => openWikiModal({ kind: 'generic', idOrSlug: item.slug, categoryLabel: 'Properti, Staf & Bisnis' })}
                  className="text-left bandar-surface hover:border-emerald-400/50 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <AssetImage slug={item.slug} fallbackEmoji={item.icon} boxClass="w-11 h-11 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl" />
                      <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400">{item.price}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-white">{item.name}</h3>
                    <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">{item.desc}</p>
                  </div>
                  <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#1d293d]">
                    <span className="text-cyan-300 font-bold">{item.payment || item.shop}</span>
                    <span className="text-slate-300">Infobox →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 6. VEHICLES, PACKAGING & WEAPONS */}
      {wikiSubTab === 'vehicles' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {WIKI_PACK_VEHICLES.filter(
            (x) => !q || `${x.name} ${x.shop} ${x.desc} ${x.price}`.toLowerCase().includes(q)
          ).map((item) => (
            <button
              key={item.slug}
              onClick={() => openWikiModal({ kind: 'generic', idOrSlug: item.slug, categoryLabel: 'Kendaraan, Kemasan & Senjata' })}
              className="text-left bandar-surface hover:border-emerald-400/50 rounded-2xl p-4 sm:p-5 transition flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <AssetImage slug={item.slug} fallbackEmoji={item.icon} boxClass="w-11 h-11 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl" />
                  <span className="font-mono text-sm font-extrabold px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-400">{item.price}</span>
                </div>
                <h3 className="text-base font-extrabold text-white">{item.name}</h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 line-clamp-2">{item.desc}</p>
              </div>
              <div className="flex items-center justify-between text-xs pt-2.5 border-t border-[#1d293d]">
                <span className="text-cyan-300 font-bold">{item.shop}</span>
                <span className="text-slate-300">Infobox →</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* 7. DEEP MECHANICS GUIDES */}
      {wikiSubTab === 'guides' && (
        <div className="space-y-4">
          {GAME_GUIDES.filter(
            (g) => !q || `${g.title} ${g.summary} ${g.badge}`.toLowerCase().includes(q)
          ).map((guide) => (
            <article key={guide.id} className="bandar-surface rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-start gap-3 pb-3 border-b border-[#1d293d]">
                <span className="text-3xl shrink-0">{guide.icon}</span>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full accent-soft-box border">
                    {guide.badge}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-white mt-1.5">{guide.title}</h3>
                  <p className="text-sm text-slate-300 mt-1">{guide.summary}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {guide.sections.map((sec) => (
                  <div key={sec.heading} className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-4 space-y-2.5">
                    <h4 className="text-sm font-extrabold text-amber-300">{sec.heading}</h4>
                    <ul className="space-y-2">
                      {sec.bullets.map((b) => (
                        <li key={b} className="text-xs sm:text-sm text-slate-200 leading-relaxed flex items-start gap-2">
                          <span className="text-emerald-400 font-bold mt-0.5">▸</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

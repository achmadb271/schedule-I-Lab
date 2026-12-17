import { useEffect } from 'react';
import { Dices, FlaskConical, X } from 'lucide-react';
import { BASE_PRODUCTS, CATEGORY_STYLES } from '../../data/products';
import { INGREDIENT_MAP, INGREDIENTS } from '../../data/ingredients';
import { EFFECTS } from '../../data/effects';
import { WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../../data/wiki';
import { useAppStore } from '../../store/useAppStore';
import { AssetImage } from '../ui/AssetImage';

export function WikiInfoboxModal() {
  const modal = useAppStore((s) => s.wikiModal);
  const openWikiModal = useAppStore((s) => s.openWikiModal);
  const selectBaseProduct = useAppStore((s) => s.selectBaseProduct);
  const resetMix = useAppStore((s) => s.resetMix);
  const addIngredient = useAppStore((s) => s.addIngredient);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setLabSubTab = useAppStore((s) => s.setLabSubTab);

  useEffect(() => {
    if (!modal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') openWikiModal(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [modal, openWikiModal]);

  const openRandom = () => {
    const pool = [
      ...BASE_PRODUCTS.map((p) => ({ kind: 'product' as const, idOrSlug: p.id })),
      ...INGREDIENTS.map((i) => ({ kind: 'ingredient' as const, idOrSlug: i.name })),
      ...WIKI_EQUIPMENT.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Peralatan & Mesin' })),
      ...WIKI_PACK_VEHICLES.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Alat & Kendaraan' })),
      ...WIKI_BIZ_STAFF.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Properti & Bisnis' })),
    ];
    openWikiModal(pool[Math.floor(Math.random() * pool.length)]);
  };

  if (!modal) return null;

  let slug = '';
  let icon = '📦';
  let category = '';
  let title = '';
  let body: React.ReactNode = null;
  let primaryAction: { label: string; onClick: () => void } | null = null;

  if (modal.kind === 'product') {
    const p = BASE_PRODUCTS.find((x) => x.id === modal.idOrSlug);
    if (!p) return null;
    const st = CATEGORY_STYLES[p.category];
    slug = p.slug;
    icon = st.icon;
    category = `Produk Dasar • ${p.category}`;
    title = p.name;
    body = (
      <div className="space-y-4">
        <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">{p.desc}</p>
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Harga Jual Dasar</div>
            <div className="font-mono font-bold text-amber-400 text-base mt-0.5 tabular-nums">${p.basePrice}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Est. Modal / Unit</div>
            <div className="font-mono font-bold text-emerald-400 text-base mt-0.5 tabular-nums">${p.defaultProdCost}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Efek Bawaan</div>
            <div className="font-bold text-slate-100 mt-0.5">{p.initialEffect || 'Polos'}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Tingkat Kecanduan</div>
            <div className="font-bold text-purple-300 mt-0.5">{p.addictiveness}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3 col-span-2">
            <div className="text-slate-400">Rincian Batch (×{p.batchSize})</div>
            <div className="text-slate-200 mt-0.5">{p.batchFormula}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3 col-span-2">
            <div className="text-slate-400">Cara Produksi</div>
            <div className="text-slate-200 mt-0.5">{p.how}</div>
          </div>
        </div>
      </div>
    );
    primaryAction = {
      label: 'Coba di Lab',
      onClick: () => {
        selectBaseProduct(p.id);
        resetMix();
        setLabSubTab('mix');
        setActiveTab('lab');
        openWikiModal(null);
      },
    };
  } else if (modal.kind === 'ingredient') {
    const ing = INGREDIENT_MAP[modal.idOrSlug];
    if (!ing) return null;
    const pct = Math.round((EFFECTS[ing.baseEffect]?.mult || 0) * 100);
    slug = ing.slug;
    icon = ing.icon;
    category = 'Bahan Campuran Gas-Mart';
    title = ing.name;
    body = (
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Harga Gas-Mart</div>
            <div className="font-mono font-bold text-amber-400 text-base mt-0.5 tabular-nums">${ing.cost}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Efek Dasar</div>
            <div className="font-bold text-emerald-400 text-sm mt-0.5">
              {ing.baseEffect} (+{pct}%)
            </div>
          </div>
        </div>
        <div>
          <div className="text-xs font-bold uppercase text-slate-400 mb-2">
            Reaksi Mutasi ({Object.keys(ing.reactions).length})
          </div>
          <div className="space-y-1.5">
            {Object.entries(ing.reactions).map(([from, to]) => {
              const tp = Math.round((EFFECTS[to]?.mult || 0) * 100);
              return (
                <div
                  key={from}
                  className="flex items-center justify-between text-xs bg-[#090d16] px-3 py-2 rounded-lg border border-[#1f2d42]"
                >
                  <span className="text-slate-300">{from}</span>
                  <span className="text-slate-500">→</span>
                  <span
                    className={`font-bold ${
                      tp === 0 ? 'text-rose-400' : tp >= 46 ? 'text-amber-300' : 'text-cyan-300'
                    }`}
                  >
                    {to} (+{tp}%)
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
    primaryAction = {
      label: 'Tambah ke Lab',
      onClick: () => {
        addIngredient(ing.name);
        setLabSubTab('mix');
        setActiveTab('lab');
        openWikiModal(null);
      },
    };
  } else {
    const allGeneric = [...WIKI_EQUIPMENT, ...WIKI_PACK_VEHICLES, ...WIKI_BIZ_STAFF];
    const item = allGeneric.find((x) => x.slug === modal.idOrSlug);
    if (!item) return null;
    slug = item.slug;
    icon = item.icon;
    category = modal.categoryLabel || 'Ensiklopedia Wiki';
    title = item.name;
    body = (
      <div className="space-y-4">
        <p className="text-slate-300 leading-relaxed text-xs sm:text-sm">{item.desc}</p>
        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Harga / Biaya</div>
            <div className="font-mono font-bold text-amber-400 text-sm mt-0.5">{item.price}</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">Lokasi / Toko</div>
            <div className="font-bold text-cyan-400 text-sm mt-0.5">{item.shop}</div>
          </div>
        </div>
        <div className="space-y-1.5">
          {Object.entries(item.stats || {}).map(([k, v]) => (
            <div
              key={k}
              className="flex items-center justify-between text-xs bg-[#090d16] px-3 py-2 rounded-lg border border-[#1f2d42]"
            >
              <span className="text-slate-400">{k}</span>
              <span className="font-bold text-slate-100">{v}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-fade"
      onClick={() => openWikiModal(null)}
    >
      <div
        className="bg-[#111827] border border-[#1f2d42] rounded-2xl max-w-xl w-full max-h-[88vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-4 sm:px-5 py-3.5 border-b border-[#1f2d42] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <AssetImage
              slug={slug}
              fallbackEmoji={icon}
              boxClass="w-11 h-11 rounded-xl bg-[#090d16] border border-[#1f2d42] text-2xl"
            />
            <div className="min-w-0">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                {category}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-100 truncate">{title}</h3>
            </div>
          </div>
          <button
            onClick={() => openWikiModal(null)}
            className="p-2 rounded-xl bg-[#090d16] hover:bg-[#1a2436] text-slate-400 hover:text-white transition shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto flex-1">{body}</div>

        <div className="px-4 sm:px-5 py-3 border-t border-[#1f2d42] bg-[#090d16]/60 flex items-center justify-between gap-2 shrink-0">
          <button
            onClick={openRandom}
            className="px-3.5 py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-300 text-xs font-bold transition flex items-center gap-1.5"
          >
            <Dices className="w-3.5 h-3.5" /> Acak Lagi
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => openWikiModal(null)}
              className="px-3.5 py-2 rounded-xl bg-[#1a2436] text-slate-200 text-xs font-semibold hover:bg-slate-700 transition"
            >
              Tutup
            </button>
            {primaryAction && (
              <button
                onClick={primaryAction.onClick}
                className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] text-xs font-extrabold transition flex items-center gap-1.5"
              >
                <FlaskConical className="w-3.5 h-3.5" /> {primaryAction.label}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

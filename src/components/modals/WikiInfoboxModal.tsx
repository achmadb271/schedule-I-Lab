import { useEffect } from 'react';
import { ArrowRight, Dices, FlaskConical, Link2, Shield, X } from 'lucide-react';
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

  const jumpToSlug = (slug: string) => {
    const prod = BASE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
    if (prod) {
      openWikiModal({ kind: 'product', idOrSlug: prod.id });
      return;
    }
    const ing = INGREDIENTS.find((i) => i.slug === slug);
    if (ing) {
      openWikiModal({ kind: 'ingredient', idOrSlug: ing.name });
      return;
    }
    if (WIKI_EQUIPMENT.some((e) => e.slug === slug)) {
      openWikiModal({ kind: 'generic', idOrSlug: slug, categoryLabel: 'Peralatan & Mesin' });
      return;
    }
    if (WIKI_PACK_VEHICLES.some((e) => e.slug === slug)) {
      openWikiModal({ kind: 'generic', idOrSlug: slug, categoryLabel: 'Kendaraan & Senjata' });
      return;
    }
    if (WIKI_BIZ_STAFF.some((e) => e.slug === slug)) {
      openWikiModal({ kind: 'generic', idOrSlug: slug, categoryLabel: 'Properti, Staf & Bisnis' });
    }
  };

  const resolveSlugTitle = (slug: string): { name: string; icon: string } | null => {
    const prod = BASE_PRODUCTS.find((p) => p.slug === slug || p.id === slug);
    if (prod) return { name: prod.name, icon: CATEGORY_STYLES[prod.category].icon };
    const ing = INGREDIENTS.find((i) => i.slug === slug);
    if (ing) return { name: ing.name, icon: ing.icon };
    const gen = [...WIKI_EQUIPMENT, ...WIKI_PACK_VEHICLES, ...WIKI_BIZ_STAFF].find((x) => x.slug === slug);
    if (gen) return { name: gen.name, icon: gen.icon };
    return null;
  };

  const openRandom = () => {
    const pool = [
      ...BASE_PRODUCTS.map((p) => ({ kind: 'product' as const, idOrSlug: p.id })),
      ...INGREDIENTS.map((i) => ({ kind: 'ingredient' as const, idOrSlug: i.name })),
      ...WIKI_EQUIPMENT.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Peralatan & Mesin' })),
      ...WIKI_PACK_VEHICLES.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Kendaraan & Senjata' })),
      ...WIKI_BIZ_STAFF.map((e) => ({ kind: 'generic' as const, idOrSlug: e.slug, categoryLabel: 'Properti & Bisnis' })),
    ];
    openWikiModal(pool[Math.floor(Math.random() * pool.length)]);
  };

  if (!modal) return null;

  let slug = '';
  let icon = '📦';
  let category = '';
  let title = '';
  let relatedSlugs: string[] = [];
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
    relatedSlugs = p.relatedSlugs || [];
    body = (
      <div className="space-y-4">
        <p className="text-slate-200 leading-relaxed text-sm">{p.desc}</p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Harga Jual Dasar</div>
            <div className="font-mono font-extrabold text-amber-400 text-lg mt-0.5 tabular-nums">${p.basePrice}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Est. Modal / Unit</div>
            <div className="font-mono font-extrabold text-emerald-400 text-lg mt-0.5 tabular-nums">${p.defaultProdCost}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Rank Terbuka</div>
            <div className="font-bold text-cyan-300 mt-0.5">{p.unlockRank}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Kecanduan</div>
            <div className="font-bold text-purple-300 mt-0.5">{p.addictiveness}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3 col-span-2">
            <div className="text-xs text-slate-400">Rincian Batch (×{p.batchSize})</div>
            <div className="text-slate-200 mt-0.5">{p.batchFormula}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3 col-span-2">
            <div className="text-xs text-slate-400">Cara Produksi</div>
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
        <div className="grid grid-cols-3 gap-2.5 text-sm">
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Harga</div>
            <div className="font-mono font-extrabold text-amber-400 text-lg mt-0.5 tabular-nums">${ing.cost}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Efek Dasar</div>
            <div className="font-bold text-emerald-400 text-xs sm:text-sm mt-1">
              {ing.baseEffect} (+{pct}%)
            </div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Rank</div>
            <div className="font-bold text-cyan-300 text-xs sm:text-sm mt-1">{ing.unlockRankLabel}</div>
          </div>
        </div>
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Reaksi Mutasi ({Object.keys(ing.reactions).length})
          </div>
          <div className="space-y-2">
            {Object.entries(ing.reactions).map(([from, to]) => {
              const tp = Math.round((EFFECTS[to]?.mult || 0) * 100);
              return (
                <div
                  key={from}
                  className="flex items-center justify-between text-sm bg-[#070a0f] px-3.5 py-2.5 rounded-xl border border-[#1d293d]"
                >
                  <span className="text-slate-300">{from}</span>
                  <ArrowRight className="w-4 h-4 text-slate-500 shrink-0" />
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
    relatedSlugs = item.relatedSlugs || [];
    body = (
      <div className="space-y-4">
        <p className="text-slate-200 leading-relaxed text-sm">{item.desc}</p>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Harga / Biaya</div>
            <div className="font-mono font-extrabold text-amber-400 text-base mt-0.5">{item.price}</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">Lokasi / Toko</div>
            <div className="font-bold text-cyan-300 text-sm mt-0.5">{item.shop}</div>
          </div>
          {item.payment && (
            <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
              <div className="text-xs text-slate-400">Pembayaran</div>
              <div className="font-bold text-emerald-400 text-sm mt-0.5">{item.payment}</div>
            </div>
          )}
          {item.unlockRank && (
            <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
              <div className="text-xs text-slate-400">Syarat Rank</div>
              <div className="font-bold text-purple-300 text-sm mt-0.5 flex items-center gap-1">
                <Shield className="w-3.5 h-3.5" /> {item.unlockRank}
              </div>
            </div>
          )}
        </div>
        <div className="space-y-2">
          {Object.entries(item.stats || {}).map(([k, v]) => (
            <div
              key={k}
              className="flex items-center justify-between text-sm bg-[#070a0f] px-3.5 py-2.5 rounded-xl border border-[#1d293d]"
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
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center sm:p-4 bg-black/80 backdrop-blur-xs animate-fade"
      onClick={() => openWikiModal(null)}
    >
      <div
        className="bg-[#0e1420] border-t sm:border border-[#26354d] rounded-t-3xl sm:rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden pb-safe"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 border-b border-[#1d293d] flex items-center justify-between gap-3 shrink-0 bg-[#131c2c]">
          <div className="flex items-center gap-3 min-w-0">
            <AssetImage
              slug={slug}
              fallbackEmoji={icon}
              boxClass="w-12 h-12 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl"
            />
            <div className="min-w-0">
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 block">
                {category}
              </span>
              <h3 className="text-lg font-extrabold text-slate-100 truncate">{title}</h3>
            </div>
          </div>
          <button
            onClick={() => openWikiModal(null)}
            className="p-2.5 rounded-xl bg-[#070a0f] hover:bg-[#1a2436] text-slate-300 hover:text-white transition shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1 space-y-5">
          {body}

          {/* Fandom Cross-Links */}
          {relatedSlugs.length > 0 && (
            <div className="pt-4 border-t border-[#1d293d] space-y-2.5">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-cyan-400" /> Artikel Terkait (Klik untuk lompat)
              </div>
              <div className="flex flex-wrap gap-2">
                {relatedSlugs.map((relSlug) => {
                  const info = resolveSlugTitle(relSlug);
                  if (!info) return null;
                  return (
                    <button
                      key={relSlug}
                      onClick={() => jumpToSlug(relSlug)}
                      className="px-3 py-2 rounded-xl bg-[#131c2c] hover:bg-[#1a263b] border border-[#26354d] hover:border-cyan-400/50 text-xs font-bold text-slate-100 transition flex items-center gap-1.5"
                    >
                      <span>{info.icon}</span>
                      <span>{info.name}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-cyan-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-[#1d293d] bg-[#070a0f]/80 flex items-center justify-between gap-2 shrink-0">
          <button
            onClick={openRandom}
            className="px-3.5 py-2.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-300 text-xs sm:text-sm font-bold transition flex items-center gap-1.5"
          >
            <Dices className="w-4 h-4" /> Acak
          </button>
          <div className="flex items-center gap-2">
            <button
              onClick={() => openWikiModal(null)}
              className="px-4 py-2.5 rounded-xl bg-[#131c2c] text-slate-200 text-xs sm:text-sm font-semibold hover:bg-[#1a263b] transition"
            >
              Tutup
            </button>
            {primaryAction && (
              <button
                onClick={primaryAction.onClick}
                className="px-4 py-2.5 rounded-xl accent-pill-active text-xs sm:text-sm font-extrabold transition flex items-center gap-1.5"
              >
                <FlaskConical className="w-4 h-4" /> {primaryAction.label}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

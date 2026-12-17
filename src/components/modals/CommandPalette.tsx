import { useEffect, useMemo, useRef, useState } from 'react';
import { RotateCcw, Search, Sparkles, Users, X, Zap } from 'lucide-react';
import { BASE_PRODUCTS, CATEGORY_STYLES } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECTS } from '../../data/effects';
import { CURATED_RECIPES } from '../../data/recipes';
import { SHOP_DIRECTORY, WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../../data/wiki';
import { MAP_LOCATIONS } from '../../data/map';
import { DEALERS_DATA, NPC_DIRECTORY } from '../../data/dealers';
import { GAME_GUIDES } from '../../data/guides';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

interface CommandItem {
  id: string;
  type: string;
  title: string;
  sub: string;
  icon: string;
  action: () => void;
}

export function CommandPalette() {
  const open = useAppStore((s) => s.commandPaletteOpen);
  const setOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setTerritorySubTab = useAppStore((s) => s.setTerritorySubTab);
  const setBusinessSubTab = useAppStore((s) => s.setBusinessSubTab);
  const setWikiSubTab = useAppStore((s) => s.setWikiSubTab);
  const setWikiSearch = useAppStore((s) => s.setWikiSearch);
  const setNpcSearch = useAppStore((s) => s.setNpcSearch);
  const setSelectedMapLocId = useAppStore((s) => s.setSelectedMapLocId);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const openWikiModal = useAppStore((s) => s.openWikiModal);
  const openSolverForEffects = useAppStore((s) => s.openSolverForEffects);
  const resetMix = useAppStore((s) => s.resetMix);
  const profile = useActiveProfile();

  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  const allItems = useMemo<CommandItem[]>(() => {
    const list: CommandItem[] = [
      {
        id: 'act-godmix',
        type: 'Aksi Cepat',
        title: 'Muat Cocaine God Mix ($735)',
        sub: 'Langsung buka resep Endgame 8 bahan di Lab Racik',
        icon: '❄️',
        action: () => {
          const r = CURATED_RECIPES.find((c) => c.id === 'c18');
          if (r) loadRecipeIntoLab(r.baseId, r.ingredients);
        },
      },
      {
        id: 'act-ninja',
        type: 'Aksi Cepat',
        title: 'Muat Granddaddy Purple "Ninja Parkour"',
        sub: 'Athletic + Anti-Gravity + Sneaky buat dipakai sendiri',
        icon: '🥷',
        action: () => {
          const r = CURATED_RECIPES.find((c) => c.id === 'c6');
          if (r) loadRecipeIntoLab(r.baseId, r.ingredients);
        },
      },
      {
        id: 'act-cartel',
        type: 'Aksi Cepat',
        title: 'Buka Tracker Cartel (The Benzies)',
        sub: 'Pantau pengaruh Benzies per distrik (<300 untuk buka area)',
        icon: '🏴‍☠️',
        action: () => {
          setTerritorySubTab('cartel');
          setActiveTab('territory');
        },
      },
      {
        id: 'act-reset-lab',
        type: 'Aksi Cepat',
        title: 'Reset Lab Racik',
        sub: 'Kosongkan seluruh urutan bahan saat ini',
        icon: '🗑️',
        action: () => {
          resetMix();
          setActiveTab('lab');
        },
      },
    ];

    BASE_PRODUCTS.forEach((p) =>
      list.push({
        id: `prod-${p.id}`,
        type: 'Produk Dasar',
        icon: CATEGORY_STYLES[p.category].icon,
        title: p.name,
        sub: `$${p.basePrice} • ${p.initialEffect || 'Polos'} • ${p.unlockRank}`,
        action: () => openWikiModal({ kind: 'product', idOrSlug: p.id }),
      })
    );

    INGREDIENTS.forEach((i) =>
      list.push({
        id: `ing-${i.slug}`,
        type: 'Bahan',
        icon: i.icon,
        title: i.name,
        sub: `$${i.cost} • ${i.baseEffect} • ${i.unlockRankLabel}`,
        action: () => openWikiModal({ kind: 'ingredient', idOrSlug: i.name }),
      })
    );

    [...profile.savedRecipes, ...CURATED_RECIPES].forEach((r) =>
      list.push({
        id: `rec-${r.id}`,
        type: r.isUser ? 'Resep Saya' : 'Resep',
        icon: '📖',
        title: r.name,
        sub: r.ingredients.join(' → '),
        action: () => loadRecipeIntoLab(r.baseId, r.ingredients),
      })
    );

    NPC_DIRECTORY.forEach((npc) =>
      list.push({
        id: `npc-${npc.name}`,
        type: npc.isVip ? 'VIP NPC' : 'NPC',
        icon: npc.isVip ? '⭐' : '👤',
        title: npc.name,
        sub: `${npc.district} • Suka: ${npc.favorites.join(', ')}`,
        action: () => {
          setTerritorySubTab('dealers');
          setActiveTab('territory');
          setNpcSearch(npc.name);
        },
      })
    );

    DEALERS_DATA.forEach((d) =>
      list.push({
        id: `dealer-${d.id}`,
        type: 'Dealer',
        icon: '🤝',
        title: d.name,
        sub: `${d.district} • ${d.base}`,
        action: () => {
          setTerritorySubTab('dealers');
          setActiveTab('territory');
          setNpcSearch('');
        },
      })
    );

    Object.entries(EFFECTS).forEach(([k, v]) =>
      list.push({
        id: `eff-${k}`,
        type: 'Efek',
        icon: '✨',
        title: k,
        sub: `+${Math.round(v.mult * 100)}% • ${v.desc}`,
        action: () => {
          setWikiSubTab('effects');
          setWikiSearch(k);
          setActiveTab('wiki');
        },
      })
    );

    [...MAP_LOCATIONS, ...profile.customMapPins].forEach((m) =>
      list.push({
        id: `map-${m.id}`,
        type: 'Lokasi Peta',
        icon: m.icon,
        title: m.name,
        sub: `${m.district} • ${m.price}`,
        action: () => {
          setSelectedMapLocId(m.id);
          setTerritorySubTab('map');
          setActiveTab('territory');
        },
      })
    );

    SHOP_DIRECTORY.forEach((s) =>
      list.push({
        id: `shop-${s.slug}`,
        type: 'Toko',
        icon: s.icon,
        title: s.name,
        sub: `${s.district} • ${s.hours} • Bayar: ${s.payment}`,
        action: () => {
          setWikiSubTab('properties');
          setWikiSearch(s.name);
          setActiveTab('wiki');
        },
      })
    );

    GAME_GUIDES.forEach((g) =>
      list.push({
        id: `guide-${g.id}`,
        type: 'Panduan',
        icon: g.icon,
        title: g.title,
        sub: g.summary,
        action: () => {
          setWikiSubTab('guides');
          setWikiSearch('');
          setActiveTab('wiki');
        },
      })
    );

    WIKI_EQUIPMENT.forEach((e) =>
      list.push({
        id: `eq-${e.slug}`,
        type: 'Peralatan',
        icon: e.icon,
        title: e.name,
        sub: `${e.price} • ${e.shop}`,
        action: () => openWikiModal({ kind: 'generic', idOrSlug: e.slug, categoryLabel: 'Peralatan & Mesin' }),
      })
    );

    WIKI_PACK_VEHICLES.forEach((e) =>
      list.push({
        id: `veh-${e.slug}`,
        type: 'Kendaraan/Senjata',
        icon: e.icon,
        title: e.name,
        sub: `${e.price} • ${e.shop}`,
        action: () => openWikiModal({ kind: 'generic', idOrSlug: e.slug, categoryLabel: 'Kendaraan & Senjata' }),
      })
    );

    WIKI_BIZ_STAFF.forEach((e) =>
      list.push({
        id: `biz-${e.slug}`,
        type: 'Properti/Bisnis',
        icon: e.icon,
        title: e.name,
        sub: `${e.price} • ${e.shop}`,
        action: () => openWikiModal({ kind: 'generic', idOrSlug: e.slug, categoryLabel: 'Properti & Bisnis' }),
      })
    );

    return list;
  }, [
    profile.savedRecipes,
    profile.customMapPins,
    loadRecipeIntoLab,
    resetMix,
    setActiveTab,
    setTerritorySubTab,
    openWikiModal,
    setNpcSearch,
    setWikiSubTab,
    setWikiSearch,
    setSelectedMapLocId,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 10);
    return allItems
      .filter((item) => `${item.title} ${item.sub} ${item.type}`.toLowerCase().includes(q))
      .slice(0, 18);
  }, [query, allItems]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!open) return null;

  const handleExecute = (item: CommandItem) => {
    setOpen(false);
    item.action();
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex items-start justify-center pt-[6vh] sm:pt-[10vh] px-3 bg-black/80 backdrop-blur-xs animate-fade"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-[#0e1420] border border-[#26354d] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#1d293d] bg-[#131c2c]">
          <Search className="w-5 h-5 text-emerald-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIndex((i) => Math.min(filtered.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIndex((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && filtered[selectedIndex]) {
                e.preventDefault();
                handleExecute(filtered[selectedIndex]);
              }
            }}
            placeholder="Cari NPC, efek, bahan, senjata, toko, panduan..."
            className="flex-1 bg-transparent text-sm sm:text-base text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-lg bg-[#070a0f] text-slate-300 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!query && (
          <div className="px-4 py-3 border-b border-[#1d293d] flex flex-wrap gap-2 bg-[#070a0f]/50">
            <button
              onClick={() => {
                setOpen(false);
                openSolverForEffects(['Athletic', 'Anti-Gravity', 'Sneaky'], 'Ninja Parkour');
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-xs font-bold flex items-center gap-1"
            >
              <Zap className="w-3.5 h-3.5" /> Solver Parkour
            </button>
            <button
              onClick={() => {
                setOpen(false);
                setBusinessSubTab('routine');
                setActiveTab('business');
              }}
              className="px-3 py-1.5 rounded-xl bg-purple-500/15 text-purple-300 border border-purple-500/30 text-xs font-bold flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Ritual 4:00 AM
            </button>
            <button
              onClick={() => setQuery('VIP')}
              className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1"
            >
              <Users className="w-3.5 h-3.5" /> Daftar VIP
            </button>
            <button
              onClick={() => setQuery('Shrooms')}
              className="px-3 py-1.5 rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-xs font-bold flex items-center gap-1"
            >
              <Sparkles className="w-3.5 h-3.5" /> Shrooms
            </button>
          </div>
        )}

        <div className="overflow-y-auto divide-y divide-[#1d293d]/70 flex-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-slate-400">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => handleExecute(item)}
                className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition ${
                  idx === selectedIndex ? 'bg-[#131c2c]' : 'hover:bg-[#131c2c]/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-lg shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-100 truncate">{item.title}</div>
                    <div className="text-xs text-slate-400 truncate mt-0.5">{item.sub}</div>
                  </div>
                </div>
                <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#070a0f] border border-[#26354d] text-emerald-400 shrink-0">
                  {item.type}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  FlaskConical,
  BookOpen,
  MapPin,
  Sparkles,
  Users,
  X,
  Zap,
  RotateCcw,
} from 'lucide-react';
import { BASE_PRODUCTS, CATEGORY_STYLES } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECTS } from '../../data/effects';
import { CURATED_RECIPES } from '../../data/recipes';
import { WIKI_BIZ_STAFF, WIKI_EQUIPMENT, WIKI_PACK_VEHICLES } from '../../data/wiki';
import { MAP_LOCATIONS } from '../../data/map';
import { DEALERS_DATA, NPC_DIRECTORY } from '../../data/dealers';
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
      // Quick Actions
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
        sub: `$${p.basePrice} • ${p.initialEffect || 'Polos'}`,
        action: () => openWikiModal({ kind: 'product', idOrSlug: p.id }),
      })
    );

    INGREDIENTS.forEach((i) =>
      list.push({
        id: `ing-${i.slug}`,
        type: 'Bahan',
        icon: i.icon,
        title: i.name,
        sub: `$${i.cost} • ${i.baseEffect}`,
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
          setActiveTab('dealers');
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
          setActiveTab('dealers');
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
          setActiveTab('map');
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
        type: 'Alat & Kendaraan',
        icon: e.icon,
        title: e.name,
        sub: `${e.price} • ${e.shop}`,
        action: () => openWikiModal({ kind: 'generic', idOrSlug: e.slug, categoryLabel: 'Alat & Kendaraan' }),
      })
    );

    WIKI_BIZ_STAFF.forEach((e) =>
      list.push({
        id: `biz-${e.slug}`,
        type: 'Properti & Bisnis',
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
      className="fixed inset-0 z-[65] flex items-start justify-center pt-[8vh] sm:pt-[12vh] px-3 bg-black/75 backdrop-blur-xs animate-fade"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl bg-[#111827] border border-[#1f2d42] rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[76vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[#1f2d42] bg-[#090d16]/70">
          <Search className="w-4 h-4 text-emerald-400 shrink-0" />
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
            placeholder="Cari NPC, efek, bahan, resep, peta, atau aksi cepat..."
            className="flex-1 bg-transparent text-sm text-slate-100 placeholder-slate-500 focus:outline-none"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-lg bg-[#1a2436] text-slate-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick shortcut chips when empty */}
        {!query && (
          <div className="px-4 py-2.5 border-b border-[#1f2d42] flex flex-wrap gap-1.5 bg-[#090d16]/40">
            <button
              onClick={() => {
                setOpen(false);
                openSolverForEffects(['Athletic', 'Anti-Gravity', 'Sneaky'], 'Ninja Parkour');
              }}
              className="px-2.5 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1 hover:bg-emerald-500/25"
            >
              <Zap className="w-3 h-3" /> Solver Parkour
            </button>
            <button
              onClick={() => {
                setOpen(false);
                setActiveTab('operations');
              }}
              className="px-2.5 py-1 rounded-lg bg-purple-500/15 text-purple-300 border border-purple-500/30 text-[11px] font-bold flex items-center gap-1 hover:bg-purple-500/25"
            >
              <RotateCcw className="w-3 h-3" /> Ritual 4:00 AM
            </button>
            <button
              onClick={() => setQuery('VIP')}
              className="px-2.5 py-1 rounded-lg bg-amber-500/15 text-amber-300 border border-amber-500/30 text-[11px] font-bold flex items-center gap-1 hover:bg-amber-500/25"
            >
              <Users className="w-3 h-3" /> Daftar VIP
            </button>
            <button
              onClick={() => setQuery('Shrinking')}
              className="px-2.5 py-1 rounded-lg bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 text-[11px] font-bold flex items-center gap-1 hover:bg-cyan-500/25"
            >
              <Sparkles className="w-3 h-3" /> Efek Sultan
            </button>
          </div>
        )}

        <div className="overflow-y-auto divide-y divide-[#1f2d42]/60 flex-1">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-xs text-slate-400">
              Tidak ditemukan hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                onMouseEnter={() => setSelectedIndex(idx)}
                onClick={() => handleExecute(item)}
                className={`w-full px-4 py-2.5 flex items-center justify-between gap-3 text-left transition ${
                  idx === selectedIndex ? 'bg-[#1a2436]' : 'hover:bg-[#1a2436]/60'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="text-base shrink-0">{item.icon}</span>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-slate-100 truncate">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-400 truncate">{item.sub}</div>
                  </div>
                </div>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#090d16] border border-[#1f2d42] text-emerald-400 shrink-0">
                  {item.type}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-[#1f2d42] bg-[#090d16]/70 flex items-center justify-between text-[10px] text-slate-500">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1"><FlaskConical className="w-3 h-3" /> Lab</span>
            <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> Resep</span>
            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> Peta</span>
          </div>
          <span className="hidden sm:inline font-mono">↑↓ pilih • Enter buka • Esc tutup</span>
        </div>
      </div>
    </div>
  );
}

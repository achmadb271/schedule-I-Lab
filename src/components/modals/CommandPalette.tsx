import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { BASE_PRODUCTS } from '../../data/products';
import { INGREDIENTS } from '../../data/ingredients';
import { EFFECT_LIST } from '../../data/effects';
import { EQUIPMENT_ITEMS, VEHICLE_ITEMS, WEAPON_ITEMS } from '../../data/equipment';
import { DISTRICTS, LAUNDERING_BUSINESSES, PROPERTIES, SHOPS } from '../../data/world';
import { DEALERS, EMPLOYEES, SPECIAL_CUSTOMER_GROUPS, SUPPLIERS } from '../../data/people';
import { CURATED_RECIPES, GUIDES } from '../../data/systems';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

interface SearchEntry {
  id: string;
  title: string;
  sub: string;
  badge: string;
  to?: string;
  onSelect?: () => void;
}

export function CommandPalette() {
  const navigate = useNavigate();
  const open = useAppStore((s) => s.commandPaletteOpen);
  const setOpen = useAppStore((s) => s.setCommandPaletteOpen);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const profile = useActiveProfile();

  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen(!open);
      } else if (e.key === 'Escape' && open) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, setOpen]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const index = useMemo<SearchEntry[]>(() => {
    const list: SearchEntry[] = [
      { id: 'play-lab', title: 'Buka PLAY — Mix Lab', sub: 'Racik manual, Auto-Solver, Bandingkan Resep', badge: 'PLAY', to: '/play/lab' },
      { id: 'play-deals', title: 'Buka PLAY — Deals & Nego', sub: 'Resep andalan, Nego cepat, Belanja Gas-Mart, NPC lookup', badge: 'PLAY', to: '/play/deals' },
      { id: 'play-map', title: 'Buka PLAY — Peta Hyland Point', sub: 'Pinch-to-zoom, overlay Cartel & custom pin', badge: 'PLAY', to: '/play/map' },
      { id: 'play-daily', title: 'Buka PLAY — Ritual 4:00 AM', sub: '5 Bisnis cuci uang, ATM, restock dealer, Special Customers', badge: 'PLAY', to: '/play/daily' },
      { id: 'play-ops', title: 'Buka PLAY — Pabrik & Cartel', sub: 'Perencana karyawan, tracker Benzies, Roadmap', badge: 'PLAY', to: '/play/ops' },
    ];

    BASE_PRODUCTS.forEach((p) =>
      list.push({ id: `p-${p.slug}`, title: p.name, sub: `Produk ${p.category} · $${p.basePrice} · ${p.unlockRank}`, badge: 'Produk', to: `/atlas/products/${p.slug}` })
    );
    INGREDIENTS.forEach((i) =>
      list.push({ id: `i-${i.slug}`, title: i.name, sub: `Bahan $${i.cost} · ${i.baseEffect} · ${i.unlockRankLabel}`, badge: 'Bahan', to: `/atlas/ingredients/${i.slug}` })
    );
    EFFECT_LIST.forEach((e) =>
      list.push({ id: `e-${e.slug}`, title: e.name, sub: `+${Math.round(e.mult * 100)}% · ${e.tier} · ${e.desc}`, badge: 'Efek', to: `/atlas/effects/${e.slug}` })
    );
    EQUIPMENT_ITEMS.forEach((eq) =>
      list.push({ id: `eq-${eq.slug}`, title: eq.name, sub: `${eq.group} · ${eq.price} · ${eq.shopName}`, badge: 'Alat', to: `/atlas/equipment/${eq.slug}` })
    );
    VEHICLE_ITEMS.forEach((v) =>
      list.push({ id: `v-${v.slug}`, title: v.name, sub: `${v.kind} · ${v.price} · ${v.slots} slot`, badge: 'Kendaraan', to: `/atlas/vehicles/${v.slug}` })
    );
    WEAPON_ITEMS.forEach((w) =>
      list.push({ id: `w-${w.slug}`, title: w.name, sub: `${w.kind} · ${w.price} · ${w.unlockRank}`, badge: 'Senjata', to: `/atlas/weapons/${w.slug}` })
    );
    DISTRICTS.forEach((d) => {
      list.push({ id: `d-${d.slug}`, title: d.name, sub: `Distrik · Min ${d.minQuality} · Dealer: ${d.dealerName}`, badge: 'Distrik', to: `/atlas/districts/${d.slug}` });
      d.npcs.forEach((npc) =>
        list.push({
          id: `npc-${d.slug}-${npc.name}`,
          title: npc.name,
          sub: `${d.name}${npc.isVip ? ' (VIP)' : ''} · Suka: ${npc.favorites.join(', ')}`,
          badge: npc.isVip ? 'VIP NPC' : 'NPC',
          to: `/atlas/districts/${d.slug}`,
        })
      );
    });
    PROPERTIES.forEach((p) =>
      list.push({ id: `prop-${p.slug}`, title: p.name, sub: `${p.price} · Max ${p.maxStaff} staf · ${p.loadingBays} Bay`, badge: 'Properti', to: `/atlas/properties/${p.slug}` })
    );
    LAUNDERING_BUSINESSES.forEach((b) =>
      list.push({ id: `biz-${b.slug}`, title: b.name, sub: `Cuci $${b.dailyLimit.toLocaleString()}/hari · Harga $${b.price.toLocaleString()}`, badge: 'Cuci Uang', to: `/atlas/businesses/${b.slug}` })
    );
    SHOPS.forEach((s) =>
      list.push({ id: `shop-${s.slug}`, title: s.name, sub: `${s.districtName} · ${s.hours} · ${s.payment}`, badge: 'Toko', to: `/atlas/shops/${s.slug}` })
    );
    SUPPLIERS.forEach((s) =>
      list.push({ id: `sup-${s.slug}`, title: s.name, sub: `Supplier · ${s.specialty}`, badge: 'Supplier', to: `/atlas/suppliers/${s.slug}` })
    );
    DEALERS.forEach((d) =>
      list.push({ id: `dl-${d.slug}`, title: d.name, sub: `Dealer ${d.districtName} · ${d.baseLocation}`, badge: 'Dealer', to: `/atlas/dealers/${d.slug}` })
    );
    SPECIAL_CUSTOMER_GROUPS.forEach((g) =>
      list.push({ id: `sp-${g.slug}`, title: g.name, sub: `Special Group v0.4.7 · Leader: ${g.leader}`, badge: 'Special', to: `/atlas/special-customers/${g.slug}` })
    );
    EMPLOYEES.forEach((e) =>
      list.push({ id: `emp-${e.slug}`, title: e.name, sub: `${e.dailyWage} · ${e.capacity}`, badge: 'Karyawan', to: `/atlas/employees/${e.slug}` })
    );
    GUIDES.forEach((g) =>
      list.push({ id: `g-${g.slug}`, title: g.title, sub: g.summary, badge: 'Panduan', to: `/atlas/guides/${g.slug}` })
    );
    [...profile.savedRecipes, ...CURATED_RECIPES].forEach((r) =>
      list.push({
        id: `rec-${r.id}`,
        title: r.name,
        sub: r.ingredients.join(' → '),
        badge: r.isUser ? 'Resep Saya' : 'Resep',
        onSelect: () => {
          loadRecipeIntoLab(r.baseId, r.ingredients);
          navigate('/play/lab');
        },
      })
    );

    return list;
  }, [profile.savedRecipes, loadRecipeIntoLab, navigate]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index
      .filter((x) => `${x.title} ${x.sub} ${x.badge}`.toLowerCase().includes(q))
      .slice(0, 20);
  }, [query, index]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  if (!open) return null;

  const trigger = (entry: SearchEntry) => {
    setOpen(false);
    if (entry.onSelect) entry.onSelect();
    else if (entry.to) navigate(entry.to);
  };

  return (
    <div
      className="fixed inset-0 z-[65] flex items-start justify-center pt-[7vh] sm:pt-[11vh] px-3 bg-black/65 backdrop-blur-xs"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-xl atlas-surface rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[78vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--border-hairline)]">
          <Search className="w-4 h-4 text-[var(--accent)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setSelectedIdx((i) => Math.min(results.length - 1, i + 1));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setSelectedIdx((i) => Math.max(0, i - 1));
              } else if (e.key === 'Enter' && results[selectedIdx]) {
                e.preventDefault();
                trigger(results[selectedIdx]);
              }
            }}
            placeholder="Cari artikel Atlas, toko, NPC, efek, atau lompat ke PLAY..."
            className="flex-1 bg-transparent text-sm sm:text-base atlas-text placeholder:text-[var(--text-muted)] focus:outline-none"
          />
          <button
            onClick={() => setOpen(false)}
            className="p-1.5 rounded-lg atlas-subtle atlas-text-2 hover:text-[var(--text-primary)]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto divide-y divide-[var(--border-hairline)] flex-1">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm atlas-muted">
              Tidak ada hasil untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                onMouseEnter={() => setSelectedIdx(idx)}
                onClick={() => trigger(item)}
                className={`w-full px-4 py-3 flex items-center justify-between gap-3 text-left transition ${
                  idx === selectedIdx ? 'bg-[var(--bg-elevated)]' : 'hover:bg-[var(--bg-subtle)]'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-sm font-semibold atlas-text truncate">{item.title}</div>
                  <div className="text-xs atlas-text-2 truncate mt-0.5">{item.sub}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[11px] font-mono font-semibold px-2 py-0.5 rounded-md atlas-subtle atlas-text-2">
                    {item.badge}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 atlas-muted" />
                </div>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

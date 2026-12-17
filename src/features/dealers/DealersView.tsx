import { useState } from 'react';
import { Handshake, MapPin, Search, Sparkles, Star, Users } from 'lucide-react';
import { DEALERS_DATA, NPC_DIRECTORY } from '../../data/dealers';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

const QUALITY_BADGE: Record<string, string> = {
  Trash: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  Poor: 'bg-orange-500/15 text-orange-300 border-orange-500/30',
  Standard: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  Premium: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  Heavenly: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
};

const DISTRICTS = ['Semua', 'Northtown', 'Westville', 'Downtown', 'Docks', 'Suburbia', 'Uptown'];

export function DealersView() {
  const npcSearch = useAppStore((s) => s.npcSearch);
  const setNpcSearch = useAppStore((s) => s.setNpcSearch);
  const toggleDealerUnlocked = useAppStore((s) => s.toggleDealerUnlocked);
  const toggleCustomerAssigned = useAppStore((s) => s.toggleCustomerAssigned);
  const openSolverForEffects = useAppStore((s) => s.openSolverForEffects);
  const profile = useActiveProfile();

  const [viewMode, setViewMode] = useState<'dealers' | 'directory'>(npcSearch ? 'directory' : 'dealers');
  const [districtFilter, setDistrictFilter] = useState('Semua');
  const [vipOnly, setVipOnly] = useState(false);

  const q = npcSearch.trim().toLowerCase();

  const filteredNpcs = NPC_DIRECTORY.filter((npc) => {
    if (districtFilter !== 'Semua' && npc.district !== districtFilter) return false;
    if (vipOnly && !npc.isVip) return false;
    if (q) {
      const hay = `${npc.name} ${npc.district} ${npc.favorites.join(' ')} ${npc.minQuality} ${npc.hangout}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  return (
    <section className="space-y-5 animate-fade">
      {/* Header + Search + Mode Switch */}
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
              <Handshake className="w-5 h-5 text-emerald-400" /> Dealer & Direktori Pelanggan NPC
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Pembagian 6 dealer satu wilayah + direktori {NPC_DIRECTORY.length} NPC lengkap dengan 3 efek favorit & tombol Cocokkan Resep.
            </p>
          </div>
          <div className="relative w-full md:w-80 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
            <input
              type="text"
              value={npcSearch}
              onChange={(e) => {
                setNpcSearch(e.target.value);
                if (e.target.value.trim()) setViewMode('directory');
              }}
              placeholder="Cari nama NPC, distrik, atau efek..."
              className="w-full bg-[#090d16] border border-[#1f2d42] rounded-xl pl-9 pr-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#1f2d42]">
          <div className="grid grid-cols-2 gap-1 bg-[#090d16] p-1 rounded-xl border border-[#1f2d42]">
            <button
              onClick={() => setViewMode('dealers')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewMode === 'dealers' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Handshake className="w-3.5 h-3.5" /> 6 Dealer & Slot
            </button>
            <button
              onClick={() => setViewMode('directory')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                viewMode === 'directory' ? 'bg-emerald-500 text-[#090d16]' : 'text-slate-400 hover:text-slate-100'
              }`}
            >
              <Users className="w-3.5 h-3.5" /> Direktori NPC ({NPC_DIRECTORY.length})
            </button>
          </div>

          {viewMode === 'directory' && (
            <label className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer">
              <input
                type="checkbox"
                checked={vipOnly}
                onChange={(e) => setVipOnly(e.target.checked)}
                className="accent-amber-400 w-3.5 h-3.5"
              />
              <Star className="w-3.5 h-3.5" /> Hanya VIP ({NPC_DIRECTORY.filter((n) => n.isVip).length})
            </label>
          )}
        </div>
      </div>

      {viewMode === 'dealers' ? (
        <>
          {/* 3 Golden Rules */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/15 border border-cyan-500/30 flex items-center justify-center text-base shrink-0">
                📍
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-slate-100">1. Wajib Satu Wilayah</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Tiap dealer maksimal 8 pelanggan (komisi 20%). Assign warga satu distrik agar pengantaran super cepat.
                </p>
              </div>
            </div>
            <div className="bg-[#111827] border border-emerald-500/30 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-base shrink-0">
                🧱
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-emerald-400">2. Kasih Stok Jar / Brick</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Dealer otomatis memecah Jar (5×) & Brick (20×) menjadi satuan tanpa plastik! 1× setor awet berhari-hari.
                </p>
              </div>
            </div>
            <div className="bg-[#111827] border border-amber-500/30 rounded-2xl p-4 flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-base shrink-0">
                ⭐
              </div>
              <div>
                <h3 className="text-sm font-extrabold text-amber-300">3. Simpan VIP Buat Sendiri</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Jangan kasih VIP berbudget besar ke dealer. Jual sendiri saat <b>Late Night</b> (+20% Curfew & bebas komisi 20%).
                </p>
              </div>
            </div>
          </div>

          {/* 6 Dealer Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {DEALERS_DATA.map((d) => {
              const unlocked = !!profile.dealerState.unlocked[d.id];
              const count = d.customers.filter((c) => profile.dealerState.assigned[`${d.id}:${c}`]).length;
              return (
                <div
                  key={d.id}
                  className={`bg-[#111827] border rounded-2xl p-4 sm:p-5 space-y-4 ${
                    unlocked ? 'border-emerald-500/40' : 'border-[#1f2d42]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#1f2d42]">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#1a2436] text-emerald-400 border border-[#1f2d42]">
                          {d.district}
                        </span>
                        <span className="font-mono text-xs text-amber-400 font-bold">{d.unlockCost}</span>
                      </div>
                      <h3 className="text-base font-extrabold text-slate-100 mt-1.5">{d.name}</h3>
                      <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-500" /> {d.base}
                      </p>
                    </div>
                    <label className="flex items-center gap-2 cursor-pointer bg-[#090d16] border border-[#1f2d42] px-3 py-1.5 rounded-xl shrink-0">
                      <input
                        type="checkbox"
                        checked={unlocked}
                        onChange={() => toggleDealerUnlocked(d.id)}
                        className="accent-emerald-500 w-4 h-4"
                      />
                      <span className={`text-xs font-bold ${unlocked ? 'text-emerald-400' : 'text-slate-400'}`}>
                        {unlocked ? 'Terbuka' : 'Belum'}
                      </span>
                    </label>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-2">
                      <span className="font-bold text-slate-300">8 Pelanggan Terdekat</span>
                      <span
                        className={`font-mono font-bold tabular-nums ${
                          count === 8 ? 'text-emerald-400' : 'text-slate-400'
                        }`}
                      >
                        {count}/8
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {d.customers.map((c) => {
                        const k = `${d.id}:${c}`;
                        const chk = !!profile.dealerState.assigned[k];
                        return (
                          <label
                            key={k}
                            className={`flex items-center gap-2 px-3 py-2 rounded-xl border cursor-pointer transition ${
                              chk
                                ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-200'
                                : 'bg-[#090d16] border-[#1f2d42] text-slate-200 hover:border-slate-500'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={chk}
                              onChange={() => toggleCustomerAssigned(k)}
                              className="accent-emerald-500 w-3.5 h-3.5 shrink-0"
                            />
                            <span className={`text-xs font-medium truncate ${chk ? 'line-through opacity-80' : ''}`}>
                              {c}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl p-3 space-y-1.5">
                    <div className="text-xs font-extrabold text-amber-300">
                      ⭐ Pelanggan VIP (Simpan Buat Sendiri)
                    </div>
                    {d.vips.map((v) => {
                      const npcProfile = NPC_DIRECTORY.find((n) => n.name === v.name);
                      return (
                        <div key={v.name} className="flex items-center justify-between gap-2 text-xs">
                          <div className="text-slate-200 min-w-0">
                            <b>{v.name}</b> — <span className="text-slate-400">{v.note}</span>
                          </div>
                          {npcProfile && (
                            <button
                              onClick={() => openSolverForEffects([...npcProfile.favorites], npcProfile.name)}
                              className="px-2 py-0.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 text-[10px] font-bold shrink-0"
                            >
                              Racik
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      ) : (
        /* Enriched NPC Directory */
        <div className="space-y-4">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
            {DISTRICTS.map((dist) => (
              <button
                key={dist}
                onClick={() => setDistrictFilter(dist)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-xl text-xs font-bold border transition ${
                  districtFilter === dist
                    ? 'bg-emerald-500 text-[#090d16] border-emerald-500'
                    : 'bg-[#111827] text-slate-300 border-[#1f2d42] hover:border-slate-500'
                }`}
              >
                {dist}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredNpcs.length === 0 ? (
              <div className="col-span-full bg-[#111827] border border-[#1f2d42] rounded-2xl p-10 text-center text-sm text-slate-400">
                Tidak ada NPC yang cocok dengan pencarianmu.
              </div>
            ) : (
              filteredNpcs.map((npc) => {
                const dealer = DEALERS_DATA.find((d) => d.id === npc.dealerId);
                return (
                  <div
                    key={npc.name}
                    className={`bg-[#111827] border rounded-2xl p-4 flex flex-col justify-between gap-3 ${
                      npc.isVip ? 'border-amber-500/45' : 'border-[#1f2d42]'
                    }`}
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <h3 className="text-sm font-extrabold text-slate-100">{npc.name}</h3>
                            {npc.isVip && (
                              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/35">
                                ⭐ VIP
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-slate-400 mt-0.5">
                            {npc.district} • {npc.isVip ? 'Layani Sendiri' : `Dealer: ${dealer?.name}`}
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-lg border shrink-0 ${
                            QUALITY_BADGE[npc.minQuality]
                          }`}
                        >
                          Min: {npc.minQuality}
                        </span>
                      </div>

                      {npc.vipNote && (
                        <div className="text-[11px] text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-lg px-2.5 py-1.5">
                          {npc.vipNote}
                        </div>
                      )}

                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                          3 Efek Favorit (Buat Sampel 100%)
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {npc.favorites.map((fav) => (
                            <span
                              key={fav}
                              className="px-2 py-0.5 rounded-md bg-[#090d16] border border-[#1f2d42] text-[11px] font-semibold text-emerald-300"
                            >
                              ✨ {fav}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-[11px] pt-1">
                        <div className="bg-[#090d16] border border-[#1f2d42] rounded-lg px-2.5 py-1.5">
                          <span className="text-slate-500 block text-[10px]">Budget Harian</span>
                          <span className="font-mono font-bold text-amber-400">{npc.dailyBudget}</span>
                        </div>
                        <div className="bg-[#090d16] border border-[#1f2d42] rounded-lg px-2.5 py-1.5">
                          <span className="text-slate-500 block text-[10px]">Lokasi Utama</span>
                          <span className="font-semibold text-slate-200 truncate block">{npc.hangout}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => openSolverForEffects([...npc.favorites], npc.name)}
                      className="w-full py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 font-bold text-xs transition flex items-center justify-center gap-1.5"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Cocokkan Resep di Solver
                    </button>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </section>
  );
}

import { CheckCircle2, Lock, Shield, TrendingUp } from 'lucide-react';
import { getRankOrder, RANK_TIERS } from '../../data/ranks';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

export function RanksView() {
  const profile = useActiveProfile();
  const setCurrentRank = useAppStore((s) => s.setCurrentRank);
  const currentOrder = getRankOrder(profile.currentRankId);

  return (
    <div className="space-y-5 animate-fade">
      <div className="bandar-surface rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-400 flex items-center gap-1.5">
            <Shield className="w-4 h-4" /> Sistem Rank, XP & Unlocks
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Pohon Progres Rank (Street Rat → Kingpin)
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Tap Rank kamu saat ini untuk menandai progres — juga bisa digunakan untuk memfilter bahan Gas-Mart di <b>Lab Racik</b>!
          </p>
        </div>
        <div className="bg-[#070a0f] border border-[#26354d] rounded-xl px-4 py-3 text-right shrink-0">
          <div className="text-xs text-slate-400">Rank Aktif Kamu</div>
          <div className="text-base font-extrabold text-emerald-400">
            {RANK_TIERS.find((r) => r.id === profile.currentRankId)?.name || 'Kingpin'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {RANK_TIERS.map((rank) => {
          const isCurrent = rank.id === profile.currentRankId;
          const isUnlocked = rank.order <= currentOrder;
          return (
            <div
              key={rank.id}
              className={`bandar-surface rounded-2xl p-4 sm:p-5 space-y-3 transition ${
                isCurrent
                  ? 'border-emerald-400 ring-1 ring-emerald-400/40'
                  : isUnlocked
                    ? 'border-[#26354d]'
                    : 'opacity-75'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${rank.badgeColor}`}>
                      #{rank.order} • {rank.name} ({rank.tiers})
                    </span>
                    <span className="text-xs font-mono text-slate-400">{rank.xpRange}</span>
                  </div>
                  <div className="text-xs text-amber-300 font-bold mt-1.5 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Budget Mingguan Pelanggan: {rank.spendMultiplier}
                  </div>
                </div>

                <button
                  onClick={() => setCurrentRank(rank.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border shrink-0 transition flex items-center gap-1 ${
                    isCurrent
                      ? 'accent-pill-active'
                      : isUnlocked
                        ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25'
                        : 'bg-[#070a0f] border-[#26354d] text-slate-300 hover:border-slate-400'
                  }`}
                >
                  {isCurrent ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Rank Saya
                    </>
                  ) : isUnlocked ? (
                    'Pilih'
                  ) : (
                    <>
                      <Lock className="w-3 h-3" /> Set
                    </>
                  )}
                </button>
              </div>

              <ul className="space-y-1.5 pt-2 border-t border-[#1d293d]">
                {rank.unlocks.map((u) => (
                  <li key={u} className="text-xs sm:text-sm text-slate-200 flex items-start gap-2">
                    <span className={isUnlocked ? 'text-emerald-400' : 'text-slate-500'}>•</span>
                    <span>{u}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

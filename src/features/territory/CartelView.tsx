import { CheckCircle2, RotateCcw, ShieldAlert, Skull } from 'lucide-react';
import { CARTEL_ACTIONS, CARTEL_DISTRICTS } from '../../data/cartel';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

export function CartelView() {
  const profile = useActiveProfile();
  const adjustCartelInfluence = useAppStore((s) => s.adjustCartelInfluence);
  const setCartelInfluenceValue = useAppStore((s) => s.setCartelInfluenceValue);

  const unlockedCount = CARTEL_DISTRICTS.filter(
    (d) => (profile.cartelInfluence[d.id] ?? 1000) < d.unlockThreshold
  ).length;

  return (
    <div className="space-y-5 animate-fade">
      {/* Header Banner */}
      <div className="bandar-surface border-rose-500/35 rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-rose-400">
            <Skull className="w-4 h-4" /> The Benzies Cartel Warfare
          </span>
          <h2 className="text-lg sm:text-xl font-extrabold text-white mt-1">
            Tracker Pengaruh Cartel & Buka Wilayah
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
            Tekan pengaruh Cartel Benzies di bawah <b>300 poin</b> pada tiap distrik untuk membuka wilayah & supplier baru.
          </p>
        </div>
        <div className="bg-[#070a0f] border border-rose-500/35 rounded-2xl px-4 py-3 text-center shrink-0 tabular-nums">
          <div className="text-xs text-slate-400">Wilayah Dikuasai</div>
          <div className="font-mono text-2xl font-extrabold text-emerald-400">
            {unlockedCount} / {CARTEL_DISTRICTS.length}
          </div>
        </div>
      </div>

      {/* Action Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
        {CARTEL_ACTIONS.map((a) => (
          <div key={a.label} className="bandar-surface rounded-xl p-3 space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-lg">{a.icon}</span>
              <span className="font-mono text-sm font-extrabold text-rose-400">{a.delta}</span>
            </div>
            <div className="text-xs sm:text-sm font-extrabold text-white">{a.label}</div>
            <div className="text-xs text-slate-400 leading-snug">{a.note}</div>
          </div>
        ))}
      </div>

      {/* 5 Contested Districts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {CARTEL_DISTRICTS.map((dist) => {
          const val = profile.cartelInfluence[dist.id] ?? 1000;
          const unlocked = val < dist.unlockThreshold;
          const pct = Math.round((val / dist.maxInfluence) * 100);

          return (
            <div
              key={dist.id}
              className={`bandar-surface rounded-2xl p-4 sm:p-5 space-y-4 ${
                unlocked ? 'border-emerald-500/50' : 'border-rose-500/35'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-extrabold text-white">{dist.name}</h3>
                    {unlocked ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-extrabold">
                        <CheckCircle2 className="w-3.5 h-3.5" /> TERBUKA
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 border border-rose-500/40 text-rose-300 text-xs font-extrabold">
                        <ShieldAlert className="w-3.5 h-3.5" /> DIKUASAI BENZIES
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    Dealer: <b className="text-slate-200">{dist.dealerName}</b> • {dist.keyUnlock}
                  </p>
                </div>
                <button
                  onClick={() => setCartelInfluenceValue(dist.id, 1000)}
                  className="p-2 rounded-xl bg-[#070a0f] border border-[#1d293d] text-slate-400 hover:text-white shrink-0"
                  title="Reset ke 1000"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Influence Progress Bar */}
              <div className="space-y-1.5 tabular-nums">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-slate-300 font-bold">Pengaruh Cartel</span>
                  <span
                    className={`font-mono font-extrabold text-base ${
                      unlocked ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {val} / 1000
                  </span>
                </div>
                <div className="relative w-full h-3.5 bg-[#070a0f] rounded-full overflow-hidden border border-[#26354d]">
                  {/* 300 threshold marker */}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-amber-400 z-10"
                    style={{ left: '30%' }}
                    title="Ambang Buka Wilayah (300)"
                  />
                  <div
                    className={`h-full transition-all duration-300 ${
                      unlocked ? 'bg-emerald-500' : 'bg-rose-500'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>0 (Bersih)</span>
                  <span className="text-amber-300 font-bold">Target &lt; 300</span>
                  <span>1000 (Penuh)</span>
                </div>
              </div>

              {/* Quick Action Buttons */}
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => adjustCartelInfluence(dist.id, -50)}
                  className="px-3 py-2 rounded-xl bg-[#070a0f] hover:bg-[#131c2c] border border-[#26354d] text-xs font-extrabold text-slate-100"
                >
                  🎨 Grafiti -50
                </button>
                <button
                  onClick={() => adjustCartelInfluence(dist.id, -75)}
                  className="px-3 py-2 rounded-xl bg-[#070a0f] hover:bg-[#131c2c] border border-[#26354d] text-xs font-extrabold text-slate-100"
                >
                  🤝 Customer -75
                </button>
                <button
                  onClick={() => adjustCartelInfluence(dist.id, -100)}
                  className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-xs font-extrabold text-rose-200"
                >
                  🥊 KO/Ambush -100
                </button>
                <button
                  onClick={() => adjustCartelInfluence(dist.id, -200)}
                  className="px-3 py-2 rounded-xl bg-rose-500/25 hover:bg-rose-500/35 border border-rose-500/50 text-xs font-extrabold text-rose-100"
                >
                  💀 KO+Kill -200
                </button>
              </div>

              <div className="p-3 rounded-xl bg-[#070a0f] border border-[#1d293d] text-xs sm:text-sm text-slate-300 leading-relaxed">
                <b className="text-amber-300">💡 Tips:</b> {dist.tip}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

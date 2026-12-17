import { useState } from 'react';
import { Rocket, RotateCcw } from 'lucide-react';
import { PRO_TIPS, ROADMAP_PHASES } from '../../data/roadmap';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

export function RoadmapView() {
  const profile = useActiveProfile();
  const toggleRoadmapTask = useAppStore((s) => s.toggleRoadmapTask);
  const resetRoadmap = useAppStore((s) => s.resetRoadmap);
  const [confirmReset, setConfirmReset] = useState(false);

  const allTasks = ROADMAP_PHASES.flatMap((p) => p.tasks);
  const doneCount = allTasks.filter((t) => profile.roadmapDone[t.id]).length;
  const pct = Math.round((doneCount / allTasks.length) * 100);

  return (
    <section className="space-y-6 animate-fade">
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
            <Rocket className="w-5 h-5 text-emerald-400" /> Roadmap New Run (Hari 1 → Endgame)
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Progres tersimpan khusus untuk profil <b className="text-slate-200">{profile.name}</b> & sinkron ke Topbar.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0 tabular-nums">
          <div className="text-right">
            <div className="text-sm font-mono font-bold text-emerald-400">
              {doneCount} / {allTasks.length} ({pct}%)
            </div>
            <div className="w-32 h-2 bg-[#090d16] rounded-full overflow-hidden border border-[#1f2d42] mt-1">
              <div
                className="h-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
          </div>

          {confirmReset ? (
            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  resetRoadmap();
                  setConfirmReset(false);
                }}
                className="px-3 py-2 rounded-xl bg-rose-500 text-white text-xs font-bold"
              >
                Yakin?
              </button>
              <button
                onClick={() => setConfirmReset(false)}
                className="px-2.5 py-2 rounded-xl bg-[#1a2436] text-slate-300 text-xs"
              >
                Batal
              </button>
            </div>
          ) : (
            <button
              onClick={() => setConfirmReset(true)}
              className="px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-xs font-semibold text-rose-400 transition flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          )}
        </div>
      </div>

      {/* 5 Phases */}
      <div className="space-y-4">
        {ROADMAP_PHASES.map((phase) => {
          const done = phase.tasks.filter((t) => profile.roadmapDone[t.id]).length;
          const phasePct = Math.round((done / phase.tasks.length) * 100);
          return (
            <div key={phase.id} className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[#1a2436] text-emerald-400 border border-[#1f2d42]">
                    {phase.badge}
                  </span>
                  <h3 className="text-sm sm:text-base font-extrabold text-slate-100">{phase.title}</h3>
                </div>
                <div className="flex items-center gap-2 shrink-0 tabular-nums">
                  <span
                    className={`font-mono text-xs font-bold ${
                      phasePct === 100 ? 'text-emerald-400' : 'text-slate-400'
                    }`}
                  >
                    {done}/{phase.tasks.length}
                  </span>
                  <div className="w-24 h-1.5 bg-[#090d16] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all"
                      style={{ width: `${phasePct}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                {phase.tasks.map((task) => {
                  const chk = !!profile.roadmapDone[task.id];
                  return (
                    <label
                      key={task.id}
                      className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                        chk
                          ? 'bg-emerald-500/10 border-emerald-500/35 text-slate-300'
                          : 'bg-[#090d16] border-[#1f2d42] text-slate-200 hover:border-slate-500'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={chk}
                        onChange={() => toggleRoadmapTask(task.id)}
                        className="mt-0.5 accent-emerald-500 w-4 h-4 shrink-0"
                      />
                      <span className={`text-xs sm:text-sm ${chk ? 'line-through opacity-75' : ''}`}>
                        {task.text}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* 6 Pro Tips */}
      <div>
        <h2 className="text-base sm:text-lg font-extrabold text-slate-100 mb-3 flex items-center gap-2">
          <span>💎</span> 6 Rahasia Pro Biar Cepat Kaya
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {PRO_TIPS.map((tip) => (
            <div key={tip.title} className={`bg-[#111827] border rounded-2xl p-4 ${tip.color}`}>
              <div className="text-xl mb-1">{tip.icon}</div>
              <h3 className="text-sm font-extrabold">{tip.title}</h3>
              <p className="text-xs text-slate-300 mt-1">{tip.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

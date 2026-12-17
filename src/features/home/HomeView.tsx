import {
  ArrowRight,
  Clock,
  Crown,
  FlaskConical,
  Landmark,
  Map as MapIcon,
  Pin,
  Scale,
  Shield,
  ShoppingCart,
  Skull,
  Sparkles,
} from 'lucide-react';
import { CARTEL_DISTRICTS } from '../../data/cartel';
import { CATEGORY_STYLES, getBaseProduct } from '../../data/products';
import { RANK_TIERS } from '../../data/ranks';
import { CURATED_RECIPES } from '../../data/recipes';
import { LAUNDERING_BUSINESSES, ROADMAP_PHASES } from '../../data/roadmap';
import { fmtMoney, simulateMix } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

export function HomeView() {
  const profile = useActiveProfile();
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const setLabSubTab = useAppStore((s) => s.setLabSubTab);
  const setTerritorySubTab = useAppStore((s) => s.setTerritorySubTab);
  const setBusinessSubTab = useAppStore((s) => s.setBusinessSubTab);
  const loadRecipeIntoLab = useAppStore((s) => s.loadRecipeIntoLab);
  const togglePinRecipe = useAppStore((s) => s.togglePinRecipe);

  const currentRank =
    RANK_TIERS.find((r) => r.id === profile.currentRankId) || RANK_TIERS[RANK_TIERS.length - 1];

  const launderedToday = LAUNDERING_BUSINESSES.reduce(
    (sum, b) => sum + (profile.dailyRoutine.laundered[b.id] ? b.dailyLimit : 0),
    0
  );

  const allRoadmapTasks = ROADMAP_PHASES.flatMap((p) => p.tasks);
  const doneTasks = allRoadmapTasks.filter((t) => profile.roadmapDone[t.id]).length;
  const roadmapPct = Math.round((doneTasks / allRoadmapTasks.length) * 100);

  const unlockedRegions = CARTEL_DISTRICTS.filter(
    (d) => (profile.cartelInfluence[d.id] ?? 1000) < d.unlockThreshold
  ).length;

  const allRecipes = [...profile.savedRecipes, ...CURATED_RECIPES];
  const pinnedRecipes = profile.pinnedRecipeIds
    .map((id) => allRecipes.find((r) => r.id === id))
    .filter((r): r is NonNullable<typeof r> => !!r);

  return (
    <section className="space-y-6 animate-fade">
      {/* Kingpin Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bandar-elevated p-5 sm:p-7">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold accent-soft-box border">
                <Crown className="w-3.5 h-3.5" /> {profile.name}
              </span>
              <button
                onClick={() => {
                  setBusinessSubTab('ranks');
                  setActiveTab('business');
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold border ${currentRank.badgeColor}`}
              >
                <Shield className="w-3.5 h-3.5" /> {currentRank.name} ({currentRank.spendMultiplier})
              </button>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#070a0f] border border-[#26354d] text-slate-300">
                Hari #{profile.dailyRoutine.dayNumber}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Markas Komando Hyland Point
            </h1>
            <p className="text-sm text-slate-300 max-w-2xl">
              Pusat kontrol harian: pantau arus kas cuci uang, nego cepat di HP, resep aktif yang sedang diproduksi, dan dominasi Cartel Benzies.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0">
            <button
              onClick={() => {
                setLabSubTab('mix');
                setActiveTab('lab');
              }}
              className="px-4 py-3 rounded-2xl accent-pill-active font-extrabold text-sm flex items-center gap-2 transition"
            >
              <FlaskConical className="w-4 h-4" /> Buka Lab Racik
            </button>
            <button
              onClick={() => {
                setLabSubTab('nego');
                setActiveTab('lab');
              }}
              className="px-4 py-3 rounded-2xl bg-[#070a0f] hover:bg-[#19253a] border border-[#26354d] text-slate-100 font-bold text-sm flex items-center gap-2 transition"
            >
              <Scale className="w-4 h-4 text-purple-400" /> Nego Cepat
            </button>
          </div>
        </div>
      </div>

      {/* 4 Live Kingpin Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 tabular-nums">
        <button
          onClick={() => {
            setBusinessSubTab('routine');
            setActiveTab('business');
          }}
          className="text-left bandar-surface hover:border-amber-500/50 rounded-2xl p-4 transition"
        >
          <div className="flex items-center justify-between text-xs font-bold text-amber-300">
            <span>Cuci Uang Hari Ini</span>
            <Landmark className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-2">
            ${launderedToday.toLocaleString()}
          </div>
          <div className="text-xs text-slate-400 mt-1">dari $20.000 / hari</div>
          <div className="w-full h-1.5 bg-[#070a0f] rounded-full overflow-hidden mt-2.5">
            <div
              className="h-full bg-amber-400 rounded-full transition-all"
              style={{ width: `${Math.min(100, (launderedToday / 20000) * 100)}%` }}
            />
          </div>
        </button>

        <button
          onClick={() => {
            setBusinessSubTab('routine');
            setActiveTab('business');
          }}
          className="text-left bandar-surface hover:border-cyan-500/50 rounded-2xl p-4 transition"
        >
          <div className="flex items-center justify-between text-xs font-bold text-cyan-300">
            <span>Setor ATM Minggu Ini</span>
            <Clock className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-2">
            ${profile.dailyRoutine.atmWeeklyDeposited.toLocaleString()}
          </div>
          <div className="text-xs text-slate-400 mt-1">batas $10.000 / minggu</div>
          <div className="w-full h-1.5 bg-[#070a0f] rounded-full overflow-hidden mt-2.5">
            <div
              className="h-full bg-cyan-400 rounded-full transition-all"
              style={{ width: `${Math.min(100, (profile.dailyRoutine.atmWeeklyDeposited / 10000) * 100)}%` }}
            />
          </div>
        </button>

        <button
          onClick={() => {
            setTerritorySubTab('cartel');
            setActiveTab('territory');
          }}
          className="text-left bandar-surface hover:border-rose-500/50 rounded-2xl p-4 transition"
        >
          <div className="flex items-center justify-between text-xs font-bold text-rose-300">
            <span>Wilayah Bebas Cartel</span>
            <Skull className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-2">
            {unlockedRegions} / {CARTEL_DISTRICTS.length}
          </div>
          <div className="text-xs text-slate-400 mt-1">distrik influence &lt;300</div>
          <div className="w-full h-1.5 bg-[#070a0f] rounded-full overflow-hidden mt-2.5">
            <div
              className="h-full bg-rose-400 rounded-full transition-all"
              style={{ width: `${(unlockedRegions / CARTEL_DISTRICTS.length) * 100}%` }}
            />
          </div>
        </button>

        <button
          onClick={() => {
            setBusinessSubTab('roadmap');
            setActiveTab('business');
          }}
          className="text-left bandar-surface hover:border-emerald-500/50 rounded-2xl p-4 transition"
        >
          <div className="flex items-center justify-between text-xs font-bold text-emerald-300">
            <span>Progres Roadmap</span>
            <Crown className="w-4 h-4" />
          </div>
          <div className="text-xl sm:text-2xl font-mono font-extrabold text-white mt-2">
            {roadmapPct}%
          </div>
          <div className="text-xs text-slate-400 mt-1">
            {doneTasks} dari {allRoadmapTasks.length} target
          </div>
          <div className="w-full h-1.5 bg-[#070a0f] rounded-full overflow-hidden mt-2.5">
            <div
              className="h-full bg-emerald-400 rounded-full transition-all"
              style={{ width: `${roadmapPct}%` }}
            />
          </div>
        </button>
      </div>

      {/* Pinned Active Lineup Recipes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Pin className="w-5 h-5 text-amber-400" /> Resep Andalan Aktif (Pinned Lineup)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              Akses 1-tap ke produk utama yang sedang kamu jual — langsung buka di Nego, Belanja, atau Lab.
            </p>
          </div>
          <button
            onClick={() => {
              setLabSubTab('recipes');
              setActiveTab('lab');
            }}
            className="text-xs sm:text-sm font-bold text-emerald-400 hover:underline flex items-center gap-1 shrink-0"
          >
            Semua Resep <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {pinnedRecipes.length === 0 ? (
          <div className="bandar-surface rounded-2xl p-6 text-center text-sm text-slate-400">
            Belum ada resep di-Pin. Buka <b>Lab → Buku Resep</b> dan tap ikon Pin pada resep favoritmu!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {pinnedRecipes.map((r) => {
              const base = getBaseProduct(r.baseId);
              const st = CATEGORY_STYLES[base.category];
              const sim = simulateMix(base, r.ingredients);
              const hp14 = Math.round(sim.suggestedPrice * 1.4);
              const net14 = hp14 - (base.defaultProdCost + sim.totalIngCost);

              return (
                <div
                  key={r.id}
                  className="bandar-surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${st.badge}`}>
                          {st.icon} {base.name}
                        </span>
                        <h3 className="text-base font-extrabold text-white mt-2 leading-snug">
                          {r.name}
                        </h3>
                      </div>
                      <button
                        onClick={() => togglePinRecipe(r.id)}
                        className="p-2 rounded-xl bg-amber-500/15 text-amber-300 hover:bg-amber-500/25 shrink-0"
                        title="Lepas Pin"
                      >
                        <Pin className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-2 text-center tabular-nums">
                      <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-2.5">
                        <div className="text-xs text-slate-400">Harga Saran</div>
                        <div className="font-mono text-lg font-extrabold text-white">
                          ${sim.suggestedPrice}
                        </div>
                      </div>
                      <div className="bg-[#070a0f] border border-emerald-500/30 rounded-xl p-2.5">
                        <div className="text-xs text-emerald-300">HP 1.4× (Net)</div>
                        <div className="font-mono text-lg font-extrabold text-emerald-400">
                          {fmtMoney(net14, true)}
                        </div>
                      </div>
                    </div>

                    <div className="text-xs text-slate-300 bg-[#070a0f] border border-[#1d293d] rounded-xl px-3 py-2 leading-relaxed">
                      {r.ingredients.join(' → ')}
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients, 'nego')}
                      className="py-2 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 text-purple-200 text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <Scale className="w-3.5 h-3.5" /> Nego
                    </button>
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients, 'shopping')}
                      className="py-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/35 text-cyan-200 text-xs font-bold flex items-center justify-center gap-1"
                    >
                      <ShoppingCart className="w-3.5 h-3.5" /> Belanja
                    </button>
                    <button
                      onClick={() => loadRecipeIntoLab(r.baseId, r.ingredients, 'mix')}
                      className="py-2 rounded-xl accent-pill-active text-xs font-extrabold flex items-center justify-center gap-1"
                    >
                      <FlaskConical className="w-3.5 h-3.5" /> Lab
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Quick Launch Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        <button
          onClick={() => {
            setLabSubTab('solver');
            setActiveTab('lab');
          }}
          className="text-left bandar-surface hover:border-emerald-500/45 rounded-2xl p-4 flex items-center gap-3.5 transition"
        >
          <div className="w-11 h-11 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center text-emerald-400 shrink-0">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">Auto-Recipe Solver</div>
            <div className="text-xs text-slate-400 mt-0.5">Cari resep profit max atau efek favorit NPC.</div>
          </div>
        </button>

        <button
          onClick={() => {
            setTerritorySubTab('map');
            setActiveTab('territory');
          }}
          className="text-left bandar-surface hover:border-cyan-500/45 rounded-2xl p-4 flex items-center gap-3.5 transition"
        >
          <div className="w-11 h-11 rounded-xl bg-cyan-500/15 border border-cyan-500/35 flex items-center justify-center text-cyan-400 shrink-0">
            <MapIcon className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">Peta Hyland Point</div>
            <div className="text-xs text-slate-400 mt-0.5">Pinch-to-zoom, overlay Cartel & pin pribadimu.</div>
          </div>
        </button>

        <button
          onClick={() => {
            setBusinessSubTab('routine');
            setActiveTab('business');
          }}
          className="text-left bandar-surface hover:border-purple-500/45 rounded-2xl p-4 flex items-center gap-3.5 transition"
        >
          <div className="w-11 h-11 rounded-xl bg-purple-500/15 border border-purple-500/35 flex items-center justify-center text-purple-300 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold text-white">Ritual Jam 4:00 AM</div>
            <div className="text-xs text-slate-400 mt-0.5">Ceklis cuci uang, restock Brick, & utang supplier.</div>
          </div>
        </button>
      </div>
    </section>
  );
}

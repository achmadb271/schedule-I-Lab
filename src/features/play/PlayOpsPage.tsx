import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  Award,
  Check,
  ExternalLink,
  Factory,
  ListChecks,
  Minus,
  Package,
  Plus,
  RotateCcw,
  ShieldAlert,
  Sprout,
} from 'lucide-react';
import { CARTEL_ACTIONS, RANK_TIERS, ROADMAP_PHASES } from '../../data/systems';
import { DISTRICTS, PROPERTIES } from '../../data/world';
import { fmtMoney } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import type { FactoryPlan } from '../../types';

type OpsTab = 'factory' | 'cartel' | 'grow' | 'roadmap';

const STAFFED_PROPERTY_IDS: FactoryPlan['propertyId'][] = [
  'sweatshop',
  'stash-and-dash',
  'bungalow',
  'barn',
  'docks-warehouse',
  'hyland-manor',
];

const CONTESTED_DISTRICT_SLUGS = ['westville', 'downtown', 'docks', 'suburbia', 'uptown'];

export function PlayOpsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawTab = searchParams.get('tab');
  const activeTab: OpsTab =
    rawTab === 'cartel' || rawTab === 'grow' || rawTab === 'roadmap' ? rawTab : 'factory';

  const setActiveTab = (tab: OpsTab) => {
    if (tab === 'factory') setSearchParams({}, { replace: true });
    else setSearchParams({ tab }, { replace: true });
  };

  const profile = useActiveProfile();
  const growSim = useAppStore((s) => s.growSim);
  const updateFactoryPlan = useAppStore((s) => s.updateFactoryPlan);
  const adjustCartelInfluence = useAppStore((s) => s.adjustCartelInfluence);
  const setCartelInfluenceValue = useAppStore((s) => s.setCartelInfluenceValue);
  const updateGrowSim = useAppStore((s) => s.updateGrowSim);
  const setCurrentRank = useAppStore((s) => s.setCurrentRank);
  const toggleRoadmapTask = useAppStore((s) => s.toggleRoadmapTask);
  const resetRoadmap = useAppStore((s) => s.resetRoadmap);

  const [packDailyUnits, setPackDailyUnits] = useState<number>(100);
  const [confirmResetRoadmap, setConfirmResetRoadmap] = useState(false);

  // =========================================================================
  // FACTORY & STAFF CALCULATIONS
  // =========================================================================
  const plan = profile.factoryPlan;
  const activeProperty =
    PROPERTIES.find((p) => p.slug === plan.propertyId) || PROPERTIES[3];

  const botanistStations = plan.pots + plan.dryingRacks + plan.mushroomBeds;
  const chemistMachines =
    plan.chemStations + plan.labOvens + plan.cauldrons + plan.mixingStations;
  const packingStations = plan.packStations + plan.brickPresses;

  const botanistsNeeded = Math.ceil(botanistStations / 8);
  const chemistsNeeded = Math.ceil(chemistMachines / 4);
  const handlersNeeded =
    packingStations === 0 && plan.handlerRoutes === 0
      ? 0
      : Math.max(Math.ceil(plan.handlerRoutes / 5), Math.ceil(packingStations / 2));
  const cleanersNeeded = Math.ceil(plan.trashCans / 6);

  const totalStaffNeeded =
    botanistsNeeded + chemistsNeeded + handlersNeeded + cleanersNeeded;
  const overCapacity = totalStaffNeeded > activeProperty.maxStaff;

  const dailyPayroll =
    botanistsNeeded * 200 +
    chemistsNeeded * 300 +
    handlersNeeded * 200 +
    cleanersNeeded * 100;

  const totalHireCost =
    botanistsNeeded * 1000 +
    chemistsNeeded * 1500 +
    handlersNeeded * 1000 +
    cleanersNeeded * 1000;

  const dailyGrossProfit = plan.estimatedDailyUnits * plan.estimatedProfitPerUnit;
  const dailyNetAfterPayroll = dailyGrossProfit - dailyPayroll;
  const sprinklerCoverage = plan.bigSprinklers * 8;

  const stepFactoryField = (field: keyof FactoryPlan, delta: number, max = 64) => {
    const cur = Number(plan[field]) || 0;
    updateFactoryPlan({ [field]: Math.max(0, Math.min(max, cur + delta)) } as Partial<FactoryPlan>);
  };

  // =========================================================================
  // GROW SIMULATOR CALCULATIONS
  // =========================================================================
  const growMetrics = useMemo(() => {
    const yieldBuds = growSim.pgr ? 12 : 8;

    let speedPct = 100;
    if (growSim.pot === 'air') speedPct += 15;
    if (growSim.light === 'led') speedPct += 15;
    if (growSim.light === 'full') speedPct += 30;
    if (growSim.speed) speedPct += 50;

    const waterLabel =
      growSim.pot === 'moisture'
        ? 'Tinggi (-40% kering)'
        : growSim.pot === 'air'
          ? 'Cepat Kering (Wajib Sprinkler / Botanist)'
          : 'Standar';

    const soilUses = growSim.soil === 'extralong' ? 3 : growSim.soil === 'long' ? 2 : 1;
    const soilPrice = growSim.soil === 'extralong' ? 60 : growSim.soil === 'long' ? 30 : 10;
    const soilCostPerHarvest = soilPrice / soilUses;

    // Quality tier score: 0=Poor, 1=Standard, 2=Premium, 3=Heavenly
    let qScore = 1;
    if (growSim.pgr) qScore -= 1;
    if (growSim.speed) qScore -= 1;
    if (growSim.fert) qScore += 1;
    if (growSim.rack) qScore += 2;
    qScore = Math.max(0, Math.min(3, qScore));
    const qualityTiers = ['Poor', 'Standard', 'Premium', 'Heavenly'] as const;
    const finalQuality = qualityTiers[qScore];

    const additiveCost =
      (growSim.pgr ? 30 : 0) + (growSim.speed ? 30 : 0) + (growSim.fert ? 30 : 0);
    // Reference using Green Crack Seed ($40)
    const totalBatchCost = 40 + soilCostPerHarvest + additiveCost;
    const costPerBud = totalBatchCost / yieldBuds;

    return {
      yieldBuds,
      speedPct,
      waterLabel,
      soilUses,
      soilCostPerHarvest,
      finalQuality,
      costPerBud,
    };
  }, [growSim]);

  // Packaging Savings
  const baggieDaily = packDailyUnits * 1;
  const jarDaily = Math.ceil(packDailyUnits / 5) * 3;
  const brickDaily = 0;
  const brickBreakEvenVsBaggie = Math.ceil(800 / Math.max(1, baggieDaily));
  const brickBreakEvenVsJar = Math.ceil(800 / Math.max(1, jarDaily));

  // =========================================================================
  // ROADMAP & RANK CALCULATIONS
  // =========================================================================
  const totalTasks = ROADMAP_PHASES.reduce((s, p) => s + p.tasks.length, 0);
  const completedTasks = ROADMAP_PHASES.reduce(
    (s, p) => s + p.tasks.filter((t) => profile.roadmapDone[t.id]).length,
    0
  );
  const roadmapPct = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const activeRankObj =
    RANK_TIERS.find((r) => r.id === profile.currentRankId) || RANK_TIERS[RANK_TIERS.length - 1];

  const renderCounter = (
    label: string,
    sub: string,
    field: keyof FactoryPlan,
    max = 48
  ) => {
    const val = Number(plan[field]) || 0;
    return (
      <div className="p-2.5 rounded-xl atlas-subtle flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-xs font-semibold atlas-text truncate">{label}</div>
          <div className="text-[10px] atlas-muted truncate">{sub}</div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => stepFactoryField(field, -1, max)}
            disabled={val <= 0}
            className="w-9 h-9 rounded-lg atlas-surface hover:border-[var(--border-strong)] disabled:opacity-35 flex items-center justify-center atlas-text transition"
            aria-label={`Kurangi ${label}`}
          >
            <Minus className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
          <span className="w-7 text-center font-mono text-sm font-bold tabular-nums atlas-text">
            {val}
          </span>
          <button
            type="button"
            onClick={() => stepFactoryField(field, 1, max)}
            disabled={val >= max}
            className="w-9 h-9 rounded-lg atlas-surface hover:border-[var(--accent-border)] disabled:opacity-35 flex items-center justify-center atlas-text transition"
            aria-label={`Tambah ${label}`}
          >
            <Plus className="w-3.5 h-3.5" strokeWidth={2} />
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-5">
      {/* Header + 4 Sub-tabs */}
      <div className="space-y-3">
        <div>
          <h1 className="font-display font-bold text-xl sm:text-2xl atlas-text">
            Operasi Pabrik, Cartel & Progresi
          </h1>
          <p className="text-xs sm:text-sm atlas-text-2">
            Kalkulator staf 6 properti, tracker Cartel Benzies, simulator budidaya/kemasan, & Roadmap 25 langkah.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Sub-menu Operasi"
          className="grid grid-cols-2 sm:inline-flex p-1 rounded-xl atlas-elevated gap-1"
        >
          {[
            { id: 'factory', label: 'Pabrik & Staf', icon: Factory },
            { id: 'cartel', label: 'Cartel Benzies', icon: ShieldAlert },
            { id: 'grow', label: 'Tanam & Kemasan', icon: Sprout },
            { id: 'roadmap', label: 'Roadmap & Rank', icon: ListChecks },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setActiveTab(tab.id as OpsTab)}
                className={`min-h-[42px] px-3.5 rounded-lg text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition ${
                  active
                    ? 'atlas-btn-accent'
                    : 'atlas-text-2 hover:text-[var(--text-primary)]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" strokeWidth={1.75} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* =================================================================== */}
      {/* SUB-TAB 1: PABRIK & STAF */}
      {/* =================================================================== */}
      {activeTab === 'factory' && (
        <div className="space-y-5">
          {/* 6 Property Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {STAFFED_PROPERTY_IDS.map((pid) => {
              const prop = PROPERTIES.find((p) => p.slug === pid);
              if (!prop) return null;
              const active = plan.propertyId === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => updateFactoryPlan({ propertyId: pid })}
                  className={`p-3 rounded-xl text-left transition min-h-[76px] flex flex-col justify-between ${
                    active
                      ? 'bg-[var(--accent-soft)] border border-[var(--accent-border)]'
                      : 'atlas-surface hover:border-[var(--border-strong)]'
                  }`}
                >
                  <div className="font-display font-bold text-sm atlas-text leading-tight">
                    {prop.name.replace(' (Storage Unit)', '')}
                  </div>
                  <div className="space-y-0.5 mt-1.5">
                    <div className="font-mono text-xs font-semibold text-[var(--accent)]">
                      Maks {prop.maxStaff} Staf
                    </div>
                    <div className="text-[11px] atlas-muted">
                      {prop.loadingBays} Loading Bay • {prop.price}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="grid lg:grid-cols-12 gap-4 items-start">
            {/* Left: Station Counters */}
            <div className="lg:col-span-7 space-y-4">
              <div className="p-4 rounded-2xl atlas-surface space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
                    Zona Budidaya (Botanist: 8 Stasiun / Orang)
                  </h2>
                  <span className="font-mono text-xs atlas-text-2">
                    Total {botanistStations} stasiun
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {renderCounter('Pot Tanaman', 'Weed / Coca Pot', 'pots')}
                  {renderCounter('Big Sprinkler (v0.4.5)', `Menyiram ${sprinklerCoverage} pot`, 'bigSprinklers', 12)}
                  {renderCounter('Drying Rack', 'Naik kualitas Heavenly', 'dryingRacks', 24)}
                  {renderCounter('Mushroom Bed', 'Shrooms ber-AC <15°C', 'mushroomBeds', 32)}
                </div>
              </div>

              <div className="p-4 rounded-2xl atlas-surface space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
                    Zona Lab & Mixing (Chemist: 4 Mesin / Orang)
                  </h2>
                  <span className="font-mono text-xs atlas-text-2">
                    Total {chemistMachines} mesin
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {renderCounter('Chemistry Station', 'Masak Liquid Meth', 'chemStations', 16)}
                  {renderCounter('Lab Oven', 'Panggang Meth / Coca', 'labOvens', 16)}
                  {renderCounter('Cauldron', 'Ekstraksi Coca Leaf', 'cauldrons', 12)}
                  {renderCounter('Mixing Station Mk1/2', 'Racik bahan Gas-Mart', 'mixingStations', 24)}
                </div>
              </div>

              <div className="p-4 rounded-2xl atlas-surface space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
                    Logistik & Kebersihan (Handler & Cleaner)
                  </h2>
                  <Link
                    to={`/atlas/properties/${activeProperty.slug}`}
                    className="text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1"
                  >
                    <span>Layout {activeProperty.name}</span>
                    <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                  </Link>
                </div>
                <div className="grid sm:grid-cols-2 gap-2.5">
                  {renderCounter('Packaging Station', 'Baggie / Jar', 'packStations', 12)}
                  {renderCounter('Brick Press', '20 unit -> 1 Brick', 'brickPresses', 12)}
                  {renderCounter('Rute Transfer Handler', 'Maks 5 rute / Handler', 'handlerRoutes', 30)}
                  {renderCounter('Trash Can', 'Maks 6 tong / Cleaner', 'trashCans', 24)}
                </div>
              </div>
            </div>

            {/* Right: Auto-Calculated Staffing + Payroll vs Profit */}
            <aside className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl atlas-surface space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display font-bold text-base atlas-text">
                    Kebutuhan Staf — {activeProperty.name}
                  </h2>
                  <span
                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold tabular-nums ${
                      overCapacity ? 'atlas-pill-danger' : 'atlas-pill-profit'
                    }`}
                  >
                    {totalStaffNeeded} / {activeProperty.maxStaff} Slot
                  </span>
                </div>

                {overCapacity && (
                  <div
                    className="atlas-callout flex items-start gap-2 text-xs"
                    style={{
                      borderLeftColor: 'var(--danger)',
                      backgroundColor: 'var(--danger-soft)',
                    }}
                  >
                    <AlertTriangle className="w-4 h-4 text-[var(--danger)] shrink-0 mt-0.5" strokeWidth={1.75} />
                    <span className="atlas-text">
                      Melebihi kapasitas {activeProperty.maxStaff} karyawan di {activeProperty.name}! Kurangi mesin atau pindah ke properti lebih besar.
                    </span>
                  </div>
                )}

                <div className="space-y-2 text-sm">
                  {[
                    { name: 'Botanist', count: botanistsNeeded, wage: 200, hire: 1000, rule: '8 pot/rack/bed' },
                    { name: 'Chemist', count: chemistsNeeded, wage: 300, hire: 1500, rule: '4 mesin lab/mix' },
                    { name: 'Handler', count: handlersNeeded, wage: 200, hire: 1000, rule: '5 rute / packing' },
                    { name: 'Cleaner', count: cleanersNeeded, wage: 100, hire: 1000, rule: '6 tong sampah' },
                  ].map((s) => (
                    <div
                      key={s.name}
                      className="p-2.5 rounded-xl atlas-subtle flex items-center justify-between gap-2"
                    >
                      <div>
                        <div className="font-semibold atlas-text text-sm">{s.name}</div>
                        <div className="text-[11px] atlas-muted">
                          {s.rule} • ${s.wage}/hari
                        </div>
                      </div>
                      <div className="text-right font-mono tabular-nums">
                        <div className="text-sm font-bold atlas-text">{s.count} orang</div>
                        <div className="text-xs atlas-muted">
                          ${(s.count * s.wage).toLocaleString('id-ID')}/hari
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-2.5 border-t border-[var(--border-hairline)] space-y-1 text-xs font-mono tabular-nums">
                  <div className="flex justify-between atlas-text-2">
                    <span>Total Gaji Harian (Payroll)</span>
                    <span className="font-bold text-[var(--danger)]">
                      -${dailyPayroll.toLocaleString('id-ID')}/hari
                    </span>
                  </div>
                  <div className="flex justify-between atlas-muted">
                    <span>Biaya Rekrut Awal (Manny)</span>
                    <span>${totalHireCost.toLocaleString('id-ID')} tunai</span>
                  </div>
                </div>
              </div>

              {/* Payroll vs Daily Net Profit */}
              <div className="p-4 rounded-2xl atlas-surface space-y-3">
                <h3 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
                  Payroll vs Estimasi Profit Harian
                </h3>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="space-y-1">
                    <label className="text-xs font-semibold atlas-text-2 block">
                      Output / Hari (Unit)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={2000}
                      value={plan.estimatedDailyUnits}
                      onChange={(e) =>
                        updateFactoryPlan({
                          estimatedDailyUnits: Math.max(0, parseInt(e.target.value, 10) || 0),
                        })
                      }
                      className="w-full min-h-[40px] px-3 rounded-xl atlas-subtle font-mono text-sm font-bold tabular-nums atlas-text focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-semibold atlas-text-2 block">
                      Profit / Unit ($)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={2000}
                      value={plan.estimatedProfitPerUnit}
                      onChange={(e) =>
                        updateFactoryPlan({
                          estimatedProfitPerUnit: Math.max(0, parseInt(e.target.value, 10) || 0),
                        })
                      }
                      className="w-full min-h-[40px] px-3 rounded-xl atlas-subtle font-mono text-sm font-bold tabular-nums atlas-text focus:outline-none focus:border-[var(--accent)]"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-xl atlas-subtle space-y-1.5 font-mono text-xs tabular-nums">
                  <div className="flex justify-between atlas-text-2">
                    <span>Profit Kotor Pabrik</span>
                    <span>{fmtMoney(dailyGrossProfit)}</span>
                  </div>
                  <div className="flex justify-between text-[var(--danger)]">
                    <span>Potongan Gaji Staf</span>
                    <span>-{fmtMoney(dailyPayroll)}</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-2 border-t border-[var(--border-hairline)]">
                    <span className="font-sans font-semibold atlas-text">Profit Bersih / Hari</span>
                    <span
                      className={`text-lg font-bold ${
                        dailyNetAfterPayroll >= 0 ? 'text-[var(--profit)]' : 'text-[var(--danger)]'
                      }`}
                    >
                      {fmtMoney(dailyNetAfterPayroll, true)}
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 2: CARTEL BENZIES */}
      {/* =================================================================== */}
      {activeTab === 'cartel' && (
        <div className="space-y-5">
          <div className="atlas-callout flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs sm:text-sm atlas-text-2">
              <strong className="atlas-text">Aturan Cartel The Benzies (v0.4.0+):</strong> Turunkan Influence distrik hingga di bawah <strong className="font-mono text-[var(--profit)]">300</strong> untuk membuka akses distrik berikutnya dan mendekati misi RDX (Hyland Manor).
            </div>
            <Link
              to="/atlas/guides/cartel-warfare"
              className="text-xs font-semibold text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              <span>Panduan Perang Cartel</span>
              <ExternalLink className="w-3.5 h-3.5" strokeWidth={1.75} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {CONTESTED_DISTRICT_SLUGS.map((slug) => {
              const dist = DISTRICTS.find((d) => d.slug === slug);
              if (!dist) return null;
              const inf = profile.cartelInfluence[slug] ?? 1000;
              const unlocked = inf < 300;
              const pct = Math.min(100, Math.max(0, Math.round((inf / 1000) * 100)));

              return (
                <div
                  key={slug}
                  className={`p-4 rounded-2xl atlas-surface space-y-3.5 ${
                    unlocked ? 'border-[var(--profit-border)]' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <h2 className="font-display font-bold text-base atlas-text">{dist.name}</h2>
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                            unlocked ? 'atlas-pill-profit' : 'atlas-pill-danger'
                          }`}
                        >
                          {unlocked ? 'Terbuka (<300)' : 'Dikuasai Benzies'}
                        </span>
                      </div>
                      <div className="text-xs atlas-muted mt-0.5">
                        Dealer: {dist.dealerName} • Min Kualitas: {dist.minQuality}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setCartelInfluenceValue(slug, 1000)}
                      className="h-8 px-2.5 rounded-lg atlas-subtle text-xs font-semibold atlas-muted hover:text-[var(--text-primary)] inline-flex items-center gap-1 transition"
                      title="Reset Influence ke 1000"
                    >
                      <RotateCcw className="w-3 h-3" strokeWidth={1.75} />
                      <span>Reset</span>
                    </button>
                  </div>

                  {/* Progress Bar with 300 Unlock Threshold Marker */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-xs tabular-nums">
                      <span className="font-bold atlas-text">{inf} / 1.000</span>
                      <span className={unlocked ? 'text-[var(--profit)] font-semibold' : 'atlas-muted'}>
                        {unlocked
                          ? 'Target <300 tercapai!'
                          : `Butuh -${inf - 299} poin lagi`}
                      </span>
                    </div>

                    <div className="relative h-3 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{
                          width: `${pct}%`,
                          backgroundColor: unlocked ? 'var(--profit)' : 'var(--danger)',
                        }}
                      />
                      {/* 300 Threshold Marker Line (30%) */}
                      <div
                        className="absolute top-0 bottom-0 w-0.5 bg-[var(--accent)]"
                        style={{ left: '30%' }}
                        title="Batas Buka Distrik: 300"
                      />
                    </div>
                    <div className="flex justify-between text-[10px] font-mono atlas-muted">
                      <span>0 (Bersih)</span>
                      <span className="text-[var(--accent)] font-semibold">300 (Buka)</span>
                      <span>1000</span>
                    </div>
                  </div>

                  {/* Quick Influence Buttons */}
                  <div className="grid grid-cols-5 gap-1.5">
                    {[
                      { label: '-50', sub: 'Grafiti', delta: -50 },
                      { label: '-75', sub: 'NPC', delta: -75 },
                      { label: '-100', sub: 'Dealer', delta: -100 },
                      { label: '-200', sub: 'Sweep', delta: -200 },
                      { label: '+100', sub: 'Undo', delta: 100 },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        type="button"
                        onClick={() => adjustCartelInfluence(slug, btn.delta)}
                        className={`min-h-[44px] rounded-xl text-center transition ${
                          btn.delta < 0
                            ? 'atlas-subtle hover:border-[var(--profit-border)] atlas-text'
                            : 'atlas-elevated atlas-muted hover:text-[var(--text-primary)]'
                        }`}
                      >
                        <div className="font-mono text-xs font-bold tabular-nums">{btn.label}</div>
                        <div className="text-[10px] atlas-muted leading-none mt-0.5">{btn.sub}</div>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Reference Actions */}
          <div className="p-4 rounded-2xl atlas-surface space-y-2.5">
            <h3 className="font-display font-bold text-sm uppercase tracking-wider atlas-muted">
              Aksi Pemotong Pengaruh Cartel
            </h3>
            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {CARTEL_ACTIONS.map((a) => (
                <div key={a.id} className="p-3 rounded-xl atlas-subtle space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold atlas-text">{a.label}</span>
                    <span className="font-mono text-xs font-bold text-[var(--profit)]">
                      {a.delta}
                    </span>
                  </div>
                  <p className="text-[11px] atlas-muted leading-relaxed">{a.note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 3: TANAM & KEMASAN */}
      {/* =================================================================== */}
      {activeTab === 'grow' && (
        <div className="grid lg:grid-cols-12 gap-5 items-start">
          {/* Grow Setup Simulator */}
          <section className="lg:col-span-7 p-4 rounded-2xl atlas-surface space-y-4">
            <div className="flex items-center gap-2">
              <Sprout className="w-5 h-5 text-[var(--profit)]" strokeWidth={1.75} />
              <div>
                <h2 className="font-display font-bold text-base atlas-text">
                  Simulator Setup Budidaya (Pot, Lampu, Tanah, & Aditif)
                </h2>
                <p className="text-xs atlas-muted">
                  Uji kombinasi alat tanam dan lihat dampaknya terhadap hasil panen & kualitas akhir.
                </p>
              </div>
            </div>

            {/* Pot Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold atlas-text-2 block">Jenis Pot</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'plastic', label: 'Plastic Pot', desc: '$20 • Standar' },
                  { id: 'moisture', label: 'Moisture Pot', desc: '$50 • Hemat air' },
                  { id: 'air', label: 'Air Pot', desc: '$120 • +15% cepat' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateGrowSim({ pot: opt.id as typeof growSim.pot })}
                    className={`p-2.5 rounded-xl text-left min-h-[56px] transition ${
                      growSim.pot === opt.id
                        ? 'atlas-pill-accent font-semibold'
                        : 'atlas-subtle atlas-text-2 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[10px] opacity-80 mt-0.5">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Light Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold atlas-text-2 block">Lampu Grow Light</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'halogen', label: 'Halogen', desc: '$40 • Dasar' },
                  { id: 'led', label: 'LED Light', desc: '$80 • +15% cepat' },
                  { id: 'full', label: 'Full-Spectrum', desc: '$200 • +30% cepat' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateGrowSim({ light: opt.id as typeof growSim.light })}
                    className={`p-2.5 rounded-xl text-left min-h-[56px] transition ${
                      growSim.light === opt.id
                        ? 'atlas-pill-accent font-semibold'
                        : 'atlas-subtle atlas-text-2 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[10px] opacity-80 mt-0.5">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Soil Selector */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold atlas-text-2 block">Jenis Tanah (Soil)</span>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'normal', label: 'Soil Biasa', desc: '$10 • 1x pakai' },
                  { id: 'long', label: 'Long-Life', desc: '$30 • 2x pakai' },
                  { id: 'extralong', label: 'Extra Long-Life', desc: '$60 • 3x pakai' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => updateGrowSim({ soil: opt.id as typeof growSim.soil })}
                    className={`p-2.5 rounded-xl text-left min-h-[56px] transition ${
                      growSim.soil === opt.id
                        ? 'atlas-pill-accent font-semibold'
                        : 'atlas-subtle atlas-text-2 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-xs font-bold">{opt.label}</div>
                    <div className="text-[10px] opacity-80 mt-0.5">{opt.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Additives & Drying Rack */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold atlas-text-2 block">Aditif & Pasca-Panen</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'pgr', label: 'PGR ($30)', desc: '+50% hasil (12 bud), turun kualitas' },
                  { key: 'speed', label: 'Speed Grow ($30)', desc: '+50% cepat tumbuh, turun kualitas' },
                  { key: 'fert', label: 'Fertilizer ($30)', desc: 'Naik +1 tingkat kualitas panen' },
                  { key: 'rack', label: 'Drying Rack', desc: 'Jemur otomatis -> kualitas Heavenly' },
                ].map((ad) => {
                  const active = growSim[ad.key as 'pgr' | 'speed' | 'fert' | 'rack'];
                  return (
                    <button
                      key={ad.key}
                      type="button"
                      onClick={() => updateGrowSim({ [ad.key]: !active })}
                      className={`p-3 rounded-xl border text-left flex items-start justify-between gap-2 min-h-[60px] transition ${
                        active
                          ? 'bg-[var(--profit-soft)] border-[var(--profit-border)]'
                          : 'atlas-subtle hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <div>
                        <div className="text-xs font-bold atlas-text">{ad.label}</div>
                        <div className="text-[11px] atlas-muted mt-0.5">{ad.desc}</div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                          active
                            ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grow Output Summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-2 border-t border-[var(--border-hairline)]">
              <div className="p-3 rounded-xl atlas-elevated">
                <div className="text-[11px] atlas-muted">Hasil Panen</div>
                <div className="font-mono font-bold text-lg tabular-nums atlas-text mt-0.5">
                  {growMetrics.yieldBuds} bud
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-elevated">
                <div className="text-[11px] atlas-muted">Kecepatan</div>
                <div className="font-mono font-bold text-lg tabular-nums text-[var(--accent)] mt-0.5">
                  {growMetrics.speedPct}%
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-elevated">
                <div className="text-[11px] atlas-muted">Kualitas Akhir</div>
                <div
                  className={`font-display font-bold text-base mt-1 ${
                    growMetrics.finalQuality === 'Heavenly'
                      ? 'text-[var(--accent)]'
                      : growMetrics.finalQuality === 'Premium'
                        ? 'text-[var(--profit)]'
                        : growMetrics.finalQuality === 'Poor'
                          ? 'text-[var(--danger)]'
                          : 'atlas-text'
                  }`}
                >
                  {growMetrics.finalQuality}
                </div>
              </div>
              <div className="p-3 rounded-xl atlas-elevated">
                <div className="text-[11px] atlas-muted">Est. Modal/Bud*</div>
                <div className="font-mono font-bold text-lg tabular-nums atlas-text mt-0.5">
                  {fmtMoney(growMetrics.costPerBud)}
                </div>
              </div>
            </div>
            <p className="text-[11px] atlas-muted">
              *Estimasi modal per bud memakai acuan Green Crack Seed ($40) + tanah {growMetrics.soilUses}x pakai ({fmtMoney(growMetrics.soilCostPerHarvest)}/panen). Retensi air: {growMetrics.waterLabel}.
            </p>
          </section>

          {/* Packaging Savings Calculator */}
          <section className="lg:col-span-5 p-4 rounded-2xl atlas-surface space-y-4">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-[var(--accent)]" strokeWidth={1.75} />
              <div>
                <h2 className="font-display font-bold text-base atlas-text">
                  Kalkulator Penghematan Kemasan
                </h2>
                <p className="text-xs atlas-muted">
                  Bandingkan biaya harian Baggie ($1/u), Jar ($3/5u), vs Brick Press ($800 sekali beli).
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold atlas-text-2">Volume Produksi Harian</span>
                <span className="font-mono font-bold text-base tabular-nums text-[var(--accent)]">
                  {packDailyUnits} unit / hari
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={500}
                step={20}
                value={packDailyUnits}
                onChange={(e) => setPackDailyUnits(Number(e.target.value))}
                className="w-full"
                aria-label="Volume produksi harian"
              />
              <div className="flex justify-between font-mono text-[10px] atlas-muted">
                <span>20 (1 Brick)</span>
                <span>200 (10 Brick)</span>
                <span>500 (25 Brick)</span>
              </div>
            </div>

            <div className="space-y-2.5">
              <div className="p-3 rounded-xl atlas-subtle flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold atlas-text">Baggie (Plastik)</div>
                  <div className="text-[11px] atlas-muted">$1 per unit • {packDailyUnits} plastik/hari</div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-bold text-[var(--danger)]">
                    {fmtMoney(baggieDaily)}/hari
                  </div>
                  <div className="text-[11px] atlas-muted">{fmtMoney(baggieDaily * 7)}/minggu</div>
                </div>
              </div>

              <div className="p-3 rounded-xl atlas-subtle flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold atlas-text">Jar (Toples 5 unit)</div>
                  <div className="text-[11px] atlas-muted">
                    $3 per 5 unit • {Math.ceil(packDailyUnits / 5)} toples/hari
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-bold text-[var(--accent)]">
                    {fmtMoney(jarDaily)}/hari
                  </div>
                  <div className="text-[11px] atlas-muted">{fmtMoney(jarDaily * 7)}/minggu</div>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[var(--profit-soft)] border border-[var(--profit-border)] flex items-center justify-between">
                <div>
                  <div className="text-sm font-bold atlas-text">Brick Press (20 unit)</div>
                  <div className="text-[11px] atlas-text-2">
                    $0/kemasan • {Math.ceil(packDailyUnits / 20)} Brick/hari untuk Dealer
                  </div>
                </div>
                <div className="text-right font-mono tabular-nums">
                  <div className="text-sm font-bold text-[var(--profit)]">
                    {fmtMoney(brickDaily)}/hari
                  </div>
                  <div className="text-[11px] text-[var(--profit)] font-semibold">
                    Hemat {fmtMoney(baggieDaily * 7)}/minggu
                  </div>
                </div>
              </div>
            </div>

            <div className="atlas-callout text-xs space-y-1">
              <div className="font-semibold atlas-text">Balik Modal Brick Press ($800):</div>
              <p className="atlas-text-2">
                Dengan output <strong className="font-mono">{packDailyUnits} unit/hari</strong>, Brick Press balik modal dalam{' '}
                <strong className="font-mono text-[var(--profit)]">{brickBreakEvenVsBaggie} hari</strong> dibanding Baggie atau{' '}
                <strong className="font-mono text-[var(--profit)]">{brickBreakEvenVsJar} hari</strong> dibanding Jar!
              </p>
            </div>
          </section>
        </div>
      )}

      {/* =================================================================== */}
      {/* SUB-TAB 4: ROADMAP & RANK */}
      {/* =================================================================== */}
      {activeTab === 'roadmap' && (
        <div className="space-y-6">
          {/* Active Rank Picker (Syncs with Lab Rank Filter!) */}
          <section className="p-4 rounded-2xl atlas-surface space-y-3.5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                  <Award className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
                  <span>Rank Save Aktif: {activeRankObj.name} ({activeRankObj.tiers})</span>
                </h2>
                <p className="text-xs atlas-muted mt-0.5">
                  Pemilihan Rank otomatis tersinkronisasi dengan tombol "Filter sesuai Rank" di Mix Lab.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold atlas-pill-accent px-2.5 py-1 rounded-lg self-start">
                Spending Mult: {activeRankObj.spendMultiplier}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
              {RANK_TIERS.map((r) => {
                const active = r.id === profile.currentRankId;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setCurrentRank(r.id)}
                    className={`p-2.5 rounded-xl text-left min-h-[54px] transition ${
                      active
                        ? 'atlas-btn-accent font-semibold'
                        : 'atlas-subtle atlas-text-2 hover:border-[var(--border-strong)]'
                    }`}
                  >
                    <div className="text-xs font-bold leading-tight">{r.name}</div>
                    <div className="text-[10px] font-mono opacity-80 mt-0.5">{r.xpRange}</div>
                  </button>
                );
              })}
            </div>

            <div className="p-3 rounded-xl atlas-subtle space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-wider atlas-muted">
                Terbuka di {activeRankObj.name}:
              </div>
              <ul className="list-disc pl-4 space-y-0.5 text-xs atlas-text-2">
                {activeRankObj.unlocks.map((u) => (
                  <li key={u}>{u}</li>
                ))}
              </ul>
            </div>
          </section>

          {/* 5-Phase 25-Task Roadmap Checklist */}
          <section className="space-y-4">
            <div className="p-4 rounded-2xl atlas-surface space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-display font-bold text-base atlas-text">
                    Roadmap Progresi 5 Fase ({completedTasks}/{totalTasks} Selesai)
                  </h2>
                  <p className="text-xs atlas-muted mt-0.5">
                    Panduan langkah-demi-langkah dari Hari 1 di Motel hingga Kingpin di Hyland Manor.
                  </p>
                </div>

                {confirmResetRoadmap ? (
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs text-[var(--danger)] font-semibold">Reset semua?</span>
                    <button
                      type="button"
                      onClick={() => {
                        resetRoadmap();
                        setConfirmResetRoadmap(false);
                      }}
                      className="min-h-[36px] px-3 rounded-lg atlas-pill-danger text-xs font-bold"
                    >
                      Ya, Reset
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmResetRoadmap(false)}
                      className="min-h-[36px] px-3 rounded-lg atlas-subtle text-xs font-semibold atlas-text-2"
                    >
                      Batal
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmResetRoadmap(true)}
                    disabled={completedTasks === 0}
                    className="min-h-[38px] px-3 rounded-xl atlas-subtle hover:border-[var(--danger-border)] disabled:opacity-40 text-xs font-semibold atlas-text-2 hover:text-[var(--danger)] inline-flex items-center gap-1.5 self-start transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
                    <span>Reset Roadmap</span>
                  </button>
                )}
              </div>

              <div className="space-y-1">
                <div className="h-2.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${roadmapPct}%`, backgroundColor: 'var(--profit)' }}
                  />
                </div>
                <div className="flex justify-between font-mono text-[11px] atlas-muted">
                  <span>Progres Total</span>
                  <span className="font-bold text-[var(--profit)]">{roadmapPct}%</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              {ROADMAP_PHASES.map((phase) => {
                const phaseDone = phase.tasks.filter((t) => profile.roadmapDone[t.id]).length;
                const allDone = phaseDone === phase.tasks.length;
                return (
                  <div key={phase.id} className="p-4 rounded-2xl atlas-surface space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase shrink-0 ${
                            allDone ? 'atlas-pill-profit' : 'atlas-pill-accent'
                          }`}
                        >
                          {phase.badge}
                        </span>
                        <h3 className="font-display font-bold text-sm sm:text-base atlas-text truncate">
                          {phase.title}
                        </h3>
                      </div>
                      <span className="font-mono text-xs font-semibold tabular-nums atlas-muted shrink-0">
                        {phaseDone}/{phase.tasks.length}
                      </span>
                    </div>

                    <div className="space-y-1.5">
                      {phase.tasks.map((task) => {
                        const checked = !!profile.roadmapDone[task.id];
                        return (
                          <button
                            key={task.id}
                            type="button"
                            onClick={() => toggleRoadmapTask(task.id)}
                            className={`w-full p-3 rounded-xl border text-left flex items-start gap-3 min-h-[46px] transition ${
                              checked
                                ? 'bg-[var(--profit-soft)] border-[var(--profit-border)]'
                                : 'atlas-subtle hover:border-[var(--border-strong)]'
                            }`}
                          >
                            <span
                              className={`w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 transition ${
                                checked
                                  ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                            </span>
                            <span
                              className={`text-xs sm:text-sm leading-relaxed ${
                                checked ? 'line-through atlas-muted' : 'atlas-text'
                              }`}
                            >
                              {task.text}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

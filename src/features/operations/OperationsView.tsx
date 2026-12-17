import { useState } from 'react';
import {
  AlertTriangle,
  Factory,
  Landmark,
  Moon,
  Package,
  RotateCcw,
  Sprout,
  Truck,
} from 'lucide-react';
import { DEALERS_DATA } from '../../data/dealers';
import { FACTORY_PROPERTIES, LAUNDERING_BUSINESSES, SUPPLIERS } from '../../data/roadmap';
import { WIKI_BIZ_STAFF } from '../../data/wiki';
import { fmtMoney } from '../../lib/mixEngine';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';
import { AssetImage } from '../../components/ui/AssetImage';

/* ==================== 1. DAILY ROUTINE & MONEY LAUNDERING TRACKER ==================== */
export function DailyRoutinePanel() {
  const profile = useActiveProfile();
  const updateDailyRoutine = useAppStore((s) => s.updateDailyRoutine);
  const resetDailyRoutineDay = useAppStore((s) => s.resetDailyRoutineDay);
  const resetWeeklyAtm = useAppStore((s) => s.resetWeeklyAtm);

  const routine = profile.dailyRoutine;
  const atmPct = Math.min(100, Math.round((routine.atmWeeklyDeposited / 10000) * 100));
  const launderedToday = LAUNDERING_BUSINESSES.reduce(
    (sum, b) => sum + (routine.laundered[b.id] ? b.dailyLimit : 0),
    0
  );

  return (
    <div className="space-y-5 animate-fade">
      {/* Day Banner */}
      <div className="bandar-elevated border-purple-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-3 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-200 text-xs font-mono font-extrabold">
              HARI KE-{routine.dayNumber}
            </span>
            <span className="text-xs text-slate-300">⏳ Waktu Beku: 4:00 AM</span>
          </div>
          <h3 className="text-lg font-extrabold text-white mt-1.5">
            Ritual Harian & Cuci Uang (${launderedToday.toLocaleString()} / $20.000)
          </h3>
        </div>
        <button
          onClick={resetDailyRoutineDay}
          className="px-4 py-3 rounded-xl accent-pill-active font-extrabold text-xs sm:text-sm transition flex items-center justify-center gap-1.5 shrink-0"
        >
          <RotateCcw className="w-4 h-4" /> Mulai Hari Baru (H-{routine.dayNumber + 1})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-5">
          {/* Weekly ATM Tracker */}
          <div className="bandar-surface rounded-2xl p-4 sm:p-5 space-y-3 tabular-nums">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold text-white flex items-center gap-2">
                <Landmark className="w-5 h-5 text-cyan-400" /> Limit ATM Mingguan
              </h4>
              <button
                onClick={resetWeeklyAtm}
                className="text-xs px-3 py-1.5 rounded-xl bg-[#070a0f] border border-[#26354d] text-slate-300 hover:text-white font-bold"
              >
                Reset Minggu
              </button>
            </div>
            <div className="flex items-end justify-between">
              <div className="text-3xl font-mono font-extrabold text-cyan-400">
                ${routine.atmWeeklyDeposited.toLocaleString()}
              </div>
              <div className="text-xs font-mono text-slate-400">/ $10.000 ({atmPct}%)</div>
            </div>
            <div className="w-full h-3 bg-[#070a0f] rounded-full overflow-hidden border border-[#1d293d]">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  atmPct >= 100 ? 'bg-rose-500' : 'bg-cyan-400'
                }`}
                style={{ width: `${atmPct}%` }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2 pt-1">
              {[500, 1000, 2000, 5000].map((amt) => (
                <button
                  key={amt}
                  onClick={() =>
                    updateDailyRoutine({
                      atmWeeklyDeposited: Math.min(10000, routine.atmWeeklyDeposited + amt),
                    })
                  }
                  className="py-2 rounded-xl bg-[#070a0f] hover:bg-[#131c2c] border border-[#26354d] text-xs sm:text-sm font-mono font-extrabold text-emerald-400"
                >
                  +${amt >= 1000 ? `${amt / 1000}k` : amt}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Laundering Businesses */}
          <div className="bandar-surface border-amber-500/35 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-base font-extrabold text-amber-300">
                🏦 4 Bisnis Cuci Uang ($20k/Hari)
              </h4>
              <span className="font-mono text-sm font-extrabold text-emerald-400 tabular-nums">
                ${launderedToday.toLocaleString()}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LAUNDERING_BUSINESSES.map((biz) => {
                const done = !!routine.laundered[biz.id];
                return (
                  <label
                    key={biz.id}
                    className={`p-3.5 rounded-xl border cursor-pointer transition flex items-start gap-3 ${
                      done
                        ? 'bg-emerald-500/15 border-emerald-500/50'
                        : 'bg-[#070a0f] border-[#1d293d] hover:border-slate-500'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={done}
                      onChange={() =>
                        updateDailyRoutine({
                          laundered: { ...routine.laundered, [biz.id]: !done },
                        })
                      }
                      className="mt-1 accent-emerald-500 w-4 h-4 shrink-0"
                    />
                    <div className="min-w-0">
                      <div className="text-sm font-extrabold text-white">
                        {biz.icon} {biz.name}
                      </div>
                      <div className="font-mono text-xs text-emerald-400 font-extrabold mt-0.5">
                        +${biz.dailyLimit.toLocaleString()} / hari
                      </div>
                      <div className="text-xs text-slate-400">
                        {biz.district} • ${biz.price.toLocaleString()}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 space-y-5">
          {/* Late Night VIP */}
          <label
            className={`block p-4 rounded-2xl border cursor-pointer transition ${
              routine.lateNightDone
                ? 'bg-purple-500/20 border-purple-400'
                : 'bandar-surface border-purple-500/35 hover:border-purple-400'
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={routine.lateNightDone}
                onChange={(e) => updateDailyRoutine({ lateNightDone: e.target.checked })}
                className="mt-1 accent-purple-500 w-4 h-4 shrink-0"
              />
              <div>
                <div className="text-base font-extrabold text-purple-200 flex items-center gap-1.5">
                  <Moon className="w-4 h-4" /> Transaksi VIP Late Night (+20% Curfew)
                </div>
                <p className="text-xs sm:text-sm text-slate-300 mt-1">
                  Jadwalkan pesanan VIP (Jessi, George, Tobias, dll) ke slot malam & antar santai pas 4:00 AM freeze.
                </p>
              </div>
            </div>
          </label>

          {/* 6 Dealer Restock */}
          <div className="bandar-surface rounded-2xl p-4 sm:p-5 space-y-3">
            <h4 className="text-base font-extrabold text-white">🧱 Restock Brick & Ambil Kas 6 Dealer</h4>
            <div className="space-y-2">
              {DEALERS_DATA.map((d) => {
                const done = !!routine.dealerRestocked[d.id];
                const note = routine.dealerNotes[d.id] || '';
                return (
                  <div
                    key={d.id}
                    className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-2.5 ${
                      done ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-[#070a0f] border-[#1d293d]'
                    }`}
                  >
                    <label className="flex items-center gap-2.5 cursor-pointer sm:w-44 shrink-0">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() =>
                          updateDailyRoutine({
                            dealerRestocked: { ...routine.dealerRestocked, [d.id]: !done },
                          })
                        }
                        className="accent-emerald-500 w-4 h-4 shrink-0"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-bold text-white truncate">{d.name}</div>
                        <div className="text-xs text-slate-400">{d.district}</div>
                      </div>
                    </label>
                    <input
                      type="text"
                      value={note}
                      onChange={(e) =>
                        updateDailyRoutine({
                          dealerNotes: { ...routine.dealerNotes, [d.id]: e.target.value },
                        })
                      }
                      placeholder="Catatan stok (misal: 2 Brick Meth)..."
                      className="flex-1 bg-[#131c2c] border border-[#26354d] rounded-xl px-3 py-2 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* 4 Suppliers Debt */}
          <div className="bandar-surface rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 className="text-base font-extrabold text-white flex items-center gap-2">
              <Truck className="w-5 h-5 text-amber-400" /> Lunasi Utang Stash 4 Supplier
            </h4>
            {SUPPLIERS.map((sup) => {
              const paid = !!routine.suppliersPaid[sup.id];
              return (
                <label
                  key={sup.id}
                  className={`flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition ${
                    paid ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-[#070a0f] border-[#1d293d]'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={paid}
                    onChange={() =>
                      updateDailyRoutine({
                        suppliersPaid: { ...routine.suppliersPaid, [sup.id]: !paid },
                      })
                    }
                    className="mt-1 accent-emerald-500 w-4 h-4 shrink-0"
                  />
                  <div>
                    <div className="text-sm font-extrabold text-white">
                      {sup.name} <span className="text-amber-300 font-semibold text-xs">• {sup.item}</span>
                    </div>
                    <div className="text-xs text-slate-400 mt-0.5">{sup.tip}</div>
                  </div>
                </label>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== 2. FACTORY + GROW + PACK HUB ==================== */
export function FactoryAndCalculatorsHub() {
  const [sub, setSub] = useState<'factory' | 'grow' | 'pack'>('factory');

  return (
    <div className="space-y-4 animate-fade">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setSub('factory')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border flex items-center gap-1.5 ${
            sub === 'factory' ? 'accent-soft-box' : 'bg-[#0e1420] border-[#1d293d] text-slate-300'
          }`}
        >
          <Factory className="w-4 h-4" /> Perencana Pabrik & Staf
        </button>
        <button
          onClick={() => setSub('grow')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border flex items-center gap-1.5 ${
            sub === 'grow' ? 'accent-soft-box' : 'bg-[#0e1420] border-[#1d293d] text-slate-300'
          }`}
        >
          <Sprout className="w-4 h-4" /> Simulator Tanam
        </button>
        <button
          onClick={() => setSub('pack')}
          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border flex items-center gap-1.5 ${
            sub === 'pack' ? 'accent-soft-box' : 'bg-[#0e1420] border-[#1d293d] text-slate-300'
          }`}
        >
          <Package className="w-4 h-4" /> Kalkulator Kemasan
        </button>
      </div>

      {sub === 'factory' && <FactoryPlannerPanel />}
      {sub === 'grow' && <GrowSimulatorPanel />}
      {sub === 'pack' && <PackagingAndStaffPanel />}
    </div>
  );
}

function FactoryPlannerPanel() {
  const profile = useActiveProfile();
  const updateFactoryPlan = useAppStore((s) => s.updateFactoryPlan);
  const plan = profile.factoryPlan;

  const prop = FACTORY_PROPERTIES.find((p) => p.id === plan.propertyId) || FACTORY_PROPERTIES[2];

  // Updated Schedule I capacities:
  // Botanist: 8 Pots / Racks / Mushroom Beds ($200/day)
  // Chemist: 4 Machines ($300/day)
  // Handler: Packing/Brick + 5 Routes ($200/day)
  // Cleaner: Up to 6 Trash Cans (updated!) ($100/day)
  const botanists = Math.ceil((plan.pots + plan.dryingRacks + (plan.mushroomBeds || 0)) / 8);
  const totalChemMachines = plan.chemStations + plan.labOvens + plan.cauldrons + plan.mixingStations;
  const chemists = Math.ceil(totalChemMachines / 4);
  const handlers = Math.max(
    plan.packStations + plan.brickPresses > 0 ? Math.ceil((plan.packStations + plan.brickPresses) / 2) : 0,
    Math.ceil(plan.handlerRoutes / 5)
  );
  const cleaners = Math.ceil(plan.trashCans / 6);

  const totalStaff = botanists + chemists + handlers + cleaners;
  const overLimit = totalStaff > prop.maxStaff;
  const dailyPayroll = botanists * 200 + chemists * 300 + handlers * 200 + cleaners * 100;
  const recruitCost = botanists * 1000 + chemists * 1500 + handlers * 1000 + cleaners * 1000;
  const dailyGrossProfit = plan.estimatedDailyUnits * plan.estimatedProfitPerUnit;
  const dailyNetProfit = dailyGrossProfit - dailyPayroll;

  const counters: { key: keyof typeof plan; label: string; sub: string; max: number }[] = [
    { key: 'pots', label: 'Pot Tanaman', sub: 'Botanist (8/staf)', max: 32 },
    { key: 'dryingRacks', label: 'Drying Rack', sub: 'Botanist (8/staf)', max: 16 },
    { key: 'mushroomBeds', label: 'Mushroom Bed (Shrooms)', sub: 'Botanist + AC', max: 16 },
    { key: 'chemStations', label: 'Chemistry Station', sub: 'Chemist (4 mesin)', max: 12 },
    { key: 'labOvens', label: 'Lab Oven', sub: 'Chemist (4 mesin)', max: 12 },
    { key: 'cauldrons', label: 'Cauldron (Cocaine)', sub: 'Chemist (4 mesin)', max: 8 },
    { key: 'mixingStations', label: 'Mixing Station Mk2', sub: 'Chemist (4 mesin)', max: 16 },
    { key: 'packStations', label: 'Packaging Station', sub: 'Handler', max: 6 },
    { key: 'brickPresses', label: 'Brick Press', sub: 'Handler', max: 6 },
    { key: 'handlerRoutes', label: 'Rute Pindah Rak/Mesin', sub: 'Handler (5 rute/staf)', max: 25 },
    { key: 'trashCans', label: 'Tong Sampah', sub: 'Cleaner (hingga 6/staf)', max: 12 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 bandar-surface rounded-2xl p-4 sm:p-5 space-y-5">
        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
            1. Pilih Properti Pabrik (6 Pilihan)
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {FACTORY_PROPERTIES.map((fp) => {
              const active = fp.id === plan.propertyId;
              return (
                <button
                  key={fp.id}
                  onClick={() => updateFactoryPlan({ propertyId: fp.id })}
                  className={`p-3 rounded-xl border text-left transition ${
                    active ? 'accent-soft-box' : 'bg-[#070a0f] border-[#1d293d] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="text-sm font-extrabold text-white">{fp.name}</div>
                  <div className="text-xs font-mono text-emerald-400 mt-0.5 font-bold">
                    Max {fp.maxStaff} Staf • {fp.loadingBays} Bay
                  </div>
                  <div className="text-xs text-amber-400 font-mono">{fp.price}</div>
                </button>
              );
            })}
          </div>
          <p className="text-xs sm:text-sm text-slate-300 mt-2.5">{prop.desc}</p>
        </div>

        <div>
          <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-2">
            2. Jumlah Mesin & Stasiun
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {counters.map((c) => {
              const val = Number(plan[c.key]) || 0;
              return (
                <div
                  key={c.key}
                  className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-white truncate">{c.label}</div>
                    <div className="text-xs text-slate-400">{c.sub}</div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => updateFactoryPlan({ [c.key]: Math.max(0, val - 1) })}
                      className="w-8 h-8 rounded-lg bg-[#131c2c] border border-[#26354d] text-white font-extrabold"
                    >
                      -
                    </button>
                    <span className="w-7 text-center font-mono text-base font-extrabold text-emerald-400 tabular-nums">
                      {val}
                    </span>
                    <button
                      onClick={() => updateFactoryPlan({ [c.key]: Math.min(c.max, val + 1) })}
                      className="w-8 h-8 rounded-lg bg-[#131c2c] border border-[#26354d] text-white font-extrabold"
                    >
                      +
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Analysis */}
      <div className="lg:col-span-5 bandar-surface rounded-2xl p-4 sm:p-5 space-y-4 tabular-nums">
        <div className="flex items-center justify-between pb-3 border-b border-[#1d293d]">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">Analisis Pabrik</span>
            <h3 className="text-lg font-extrabold text-white">{prop.name}</h3>
          </div>
          <div
            className={`px-3 py-1.5 rounded-xl font-mono text-sm font-extrabold border ${
              overLimit
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
            }`}
          >
            {totalStaff} / {prop.maxStaff} Staf
          </div>
        </div>

        {overLimit && (
          <div className="p-3.5 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs sm:text-sm text-rose-200 flex items-start gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
            <div>
              Kelebihan <b>{totalStaff - prop.maxStaff} karyawan</b> untuk {prop.name}!
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 text-sm">
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">🌱 Botanist</div>
            <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-0.5">{botanists}</div>
            <div className="text-xs text-slate-400">${botanists * 200}/hari</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">🧪 Chemist</div>
            <div className="text-2xl font-mono font-extrabold text-cyan-400 mt-0.5">{chemists}</div>
            <div className="text-xs text-slate-400">${chemists * 300}/hari</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">📦 Handler</div>
            <div className="text-2xl font-mono font-extrabold text-amber-400 mt-0.5">{handlers}</div>
            <div className="text-xs text-slate-400">${handlers * 200}/hari</div>
          </div>
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3">
            <div className="text-xs text-slate-400">🧹 Cleaner</div>
            <div className="text-2xl font-mono font-extrabold text-purple-400 mt-0.5">{cleaners}</div>
            <div className="text-xs text-slate-400">${cleaners * 100}/hari</div>
          </div>
        </div>

        <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3.5 space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-400">Biaya Rekrut (Manny)</span>
            <span className="font-mono font-bold text-white">${recruitCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Total Gaji / Hari</span>
            <span className="font-mono font-bold text-amber-400">-${dailyPayroll.toLocaleString()}</span>
          </div>
        </div>

        <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-3.5 space-y-3 text-sm">
          <div className="font-extrabold text-white">Estimasi Profit Pabrik / Hari</div>
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="text-xs text-slate-400 block mb-1">Output Unit / Hari</label>
              <input
                type="number"
                min={0}
                value={plan.estimatedDailyUnits}
                onChange={(e) =>
                  updateFactoryPlan({ estimatedDailyUnits: Math.max(0, parseInt(e.target.value, 10) || 0) })
                }
                className="w-full bg-[#131c2c] border border-[#26354d] rounded-xl px-3 py-2 font-mono font-bold text-white"
              />
            </div>
            <div>
              <label className="text-xs text-slate-400 block mb-1">Profit / Unit ($)</label>
              <input
                type="number"
                min={0}
                value={plan.estimatedProfitPerUnit}
                onChange={(e) =>
                  updateFactoryPlan({ estimatedProfitPerUnit: Math.max(0, parseInt(e.target.value, 10) || 0) })
                }
                className="w-full bg-[#131c2c] border border-[#26354d] rounded-xl px-3 py-2 font-mono font-bold text-white"
              />
            </div>
          </div>
          <div className="p-3 rounded-xl bg-[#131c2c] border border-emerald-500/40 flex items-center justify-between">
            <span className="font-extrabold text-white">Net Profit / Hari</span>
            <span className={`font-mono text-lg font-extrabold ${dailyNetProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
              {fmtMoney(dailyNetProfit, true)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function GrowSimulatorPanel() {
  const growSim = useAppStore((s) => s.growSim);
  const updateGrowSim = useAppStore((s) => s.updateGrowSim);

  const pots = { plastic: { c: 20, s: 0 }, moisture: { c: 50, s: 0 }, air: { c: 120, s: 15 } };
  const lights = { halogen: { c: 40, s: 0 }, led: { c: 80, s: 15 }, full: { c: 200, s: 30 } };
  const soils = { normal: { c: 10, u: '1× Panen' }, long: { c: 30, u: '2× Panen' }, extralong: { c: 60, u: '3× Panen' } };

  const spd = 100 + pots[growSim.pot].s + lights[growSim.light].s + (growSim.speed ? 50 : 0);
  const cost =
    pots[growSim.pot].c +
    lights[growSim.light].c +
    soils[growSim.soil].c +
    (growSim.pgr ? 30 : 0) +
    (growSim.speed ? 30 : 0) +
    (growSim.fert ? 30 : 0) +
    (growSim.rack ? 250 : 0);

  let q = 2;
  if (growSim.pgr) q--;
  if (growSim.speed) q--;
  if (growSim.fert) q++;
  if (growSim.rack) q = 4;
  q = Math.max(0, Math.min(4, q));

  const tiers = [
    { n: 'Trash', c: 'bg-rose-500/15 text-rose-300' },
    { n: 'Poor', c: 'bg-orange-500/15 text-orange-300' },
    { n: 'Standard', c: 'bg-cyan-500/15 text-cyan-300' },
    { n: 'Premium', c: 'bg-purple-500/15 text-purple-300' },
    { n: 'Heavenly ★', c: 'bg-amber-500/20 text-amber-300' },
  ];

  const advice =
    q <= 1
      ? 'Kualitas turun ke Trash/Poor! Tambahkan Fertilizer atau jemur di Drying Rack.'
      : growSim.pot === 'air'
        ? 'Air Pot + Full-Spectrum adalah kombo tercepat! Wajib didampingi Botanist.'
        : 'Setup solid untuk Early–Mid game. Upgrade ke Air Pot + Full-Spectrum saat sudah punya Botanist.';

  return (
    <div className="space-y-5">
      <div className="bandar-surface rounded-2xl p-4 sm:p-6">
        <h3 className="text-lg font-extrabold text-white mb-4">🌱 Simulator Setup Tanam & Kualitas</h3>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'plastic', name: 'Plastic Pot', price: '$20', sub: 'Standar' },
                  { id: 'moisture', name: 'Moisture Pot', price: '$50', sub: 'Air +40% awet' },
                  { id: 'air', name: 'Air Pot', price: '$120', sub: '+15% Cepat' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => updateGrowSim({ pot: item.id })}
                  className={`text-left p-3.5 rounded-xl border transition ${
                    growSim.pot === item.id ? 'accent-soft-box' : 'bg-[#070a0f] border-[#1d293d]'
                  }`}
                >
                  <div className="flex justify-between font-extrabold text-white text-sm">
                    <span>{item.name}</span>
                    <span className="font-mono text-amber-400">{item.price}</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">{item.sub}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'halogen', name: 'Halogen', price: '$40', sub: 'Standar' },
                  { id: 'led', name: 'LED Grow', price: '$80', sub: '+15% Cepat' },
                  { id: 'full', name: 'Full-Spectrum', price: '$200', sub: '+30% Tercepat' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => updateGrowSim({ light: item.id })}
                  className={`text-left p-3.5 rounded-xl border transition ${
                    growSim.light === item.id ? 'accent-soft-box' : 'bg-[#070a0f] border-[#1d293d]'
                  }`}
                >
                  <div className="flex justify-between font-extrabold text-white text-sm">
                    <span>{item.name}</span>
                    <span className="font-mono text-amber-400">{item.price}</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">{item.sub}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(
                [
                  { id: 'normal', name: 'Soil', price: '$10', sub: '1× Panen' },
                  { id: 'long', name: 'Long-Life', price: '$30', sub: '2× Panen' },
                  { id: 'extralong', name: 'Extra Long-Life', price: '$60', sub: '3× Panen' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  onClick={() => updateGrowSim({ soil: item.id })}
                  className={`text-left p-3.5 rounded-xl border transition ${
                    growSim.soil === item.id ? 'accent-soft-box' : 'bg-[#070a0f] border-[#1d293d]'
                  }`}
                >
                  <div className="flex justify-between font-extrabold text-white text-sm">
                    <span>{item.name}</span>
                    <span className="font-mono text-amber-400">{item.price}</span>
                  </div>
                  <div className="text-xs text-slate-300 mt-1">{item.sub}</div>
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#070a0f] border border-[#1d293d] cursor-pointer">
                <input type="checkbox" checked={growSim.pgr} onChange={(e) => updateGrowSim({ pgr: e.target.checked })} className="mt-1 accent-emerald-500 w-4 h-4" />
                <div>
                  <div className="text-sm font-bold text-white">PGR <span className="font-mono text-amber-400">$30</span></div>
                  <div className="text-xs text-slate-400">+Hasil 12–16 buds, -1 Kualitas</div>
                </div>
              </label>
              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#070a0f] border border-[#1d293d] cursor-pointer">
                <input type="checkbox" checked={growSim.speed} onChange={(e) => updateGrowSim({ speed: e.target.checked })} className="mt-1 accent-emerald-500 w-4 h-4" />
                <div>
                  <div className="text-sm font-bold text-white">Speed Grow <span className="font-mono text-amber-400">$30</span></div>
                  <div className="text-xs text-slate-400">+50% Cepat, -1 Kualitas</div>
                </div>
              </label>
              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#070a0f] border border-[#1d293d] cursor-pointer">
                <input type="checkbox" checked={growSim.fert} onChange={(e) => updateGrowSim({ fert: e.target.checked })} className="mt-1 accent-emerald-500 w-4 h-4" />
                <div>
                  <div className="text-sm font-bold text-white">Fertilizer <span className="font-mono text-amber-400">$30</span></div>
                  <div className="text-xs text-emerald-400">+1 Kualitas (netralkan PGR)</div>
                </div>
              </label>
              <label className="flex items-start gap-2.5 p-3.5 rounded-xl bg-[#070a0f] border border-[#1d293d] cursor-pointer">
                <input type="checkbox" checked={growSim.rack} onChange={(e) => updateGrowSim({ rack: e.target.checked })} className="mt-1 accent-emerald-500 w-4 h-4" />
                <div>
                  <div className="text-sm font-bold text-white">Drying Rack <span className="font-mono text-amber-400">$250</span></div>
                  <div className="text-xs text-amber-300">Naik ke Heavenly ★</div>
                </div>
              </label>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#070a0f] border border-[#1d293d] rounded-2xl p-4 sm:p-5 space-y-4 tabular-nums">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#131c2c] border border-[#26354d] rounded-xl p-3.5">
                <div className="text-xs text-slate-400">Kecepatan</div>
                <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">{spd}%</div>
              </div>
              <div className="bg-[#131c2c] border border-[#26354d] rounded-xl p-3.5">
                <div className="text-xs text-slate-400">Biaya / Pot</div>
                <div className="text-2xl font-mono font-extrabold text-amber-400 mt-1">${cost}</div>
              </div>
            </div>
            <div className="bg-[#131c2c] border border-[#26354d] rounded-xl p-4 space-y-2.5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Hasil Panen</span>
                <span className="font-bold text-white">{growSim.pgr ? '12–16 buds' : '8 buds'}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1d293d]">
                <span className="text-slate-400">Kualitas Akhir</span>
                <span className={`font-bold px-2.5 py-0.5 rounded-full text-xs ${tiers[q].c}`}>{tiers[q].n}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1d293d]">
                <span className="text-slate-400">Tanah</span>
                <span className="font-bold text-slate-200">{soils[growSim.soil].u}</span>
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-sm text-slate-200">
              <b className="text-emerald-400">💡 Saran:</b> {advice}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function PackagingAndStaffPanel() {
  const [units, setUnits] = useState(200);
  const bagC = units;
  const bagS = Math.ceil(units / 20);
  const jarN = Math.ceil(units / 5);
  const jarC = jarN * 3;
  const jarS = Math.ceil(jarN / 20);
  const brkN = Math.ceil(units / 20);
  const brkS = Math.ceil(brkN / 20);

  const staffOnly = WIKI_BIZ_STAFF.filter((x) =>
    ['botanist', 'chemist', 'handler', 'cleaner'].includes(x.slug)
  );

  return (
    <div className="space-y-5">
      <div className="bandar-surface rounded-2xl p-4 sm:p-6 tabular-nums">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <h3 className="text-lg font-extrabold text-white">📊 Kalkulator Hemat Kemasan</h3>
          <div className="bg-[#070a0f] border border-[#26354d] px-4 py-2 rounded-xl flex items-center gap-3">
            <span className="text-xs text-slate-400 font-bold">Produksi:</span>
            <span className="text-xl font-mono font-extrabold text-emerald-400">{units} unit</span>
          </div>
        </div>
        <input
          type="range"
          min={20}
          max={600}
          step={20}
          value={units}
          onChange={(e) => setUnits(parseInt(e.target.value, 10))}
          className="w-full mb-5"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div className="bg-[#070a0f] border border-[#1d293d] rounded-xl p-4 space-y-2">
            <div className="font-extrabold text-white text-base">🛍️ Baggie (Plastik)</div>
            <div className="flex justify-between"><span className="text-slate-400">Biaya:</span><span className="font-mono font-bold text-amber-400">${bagC}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot Tas:</span><span className="font-mono text-rose-400 font-bold">{bagS} slot</span></div>
          </div>
          <div className="bg-[#070a0f] border border-cyan-500/40 rounded-xl p-4 space-y-2">
            <div className="font-extrabold text-cyan-300 text-base">🫙 Jar (Toples 5×)</div>
            <div className="flex justify-between"><span className="text-slate-400">Biaya:</span><span className="font-mono font-bold text-cyan-300">${jarC} (Hemat ${bagC - jarC})</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot Tas:</span><span className="font-mono text-cyan-300 font-bold">{jarS} slot</span></div>
          </div>
          <div className="bg-[#070a0f] border border-emerald-500/45 rounded-xl p-4 space-y-2">
            <div className="font-extrabold text-emerald-400 text-base">🧱 Brick (20× • Dealer)</div>
            <div className="flex justify-between"><span className="text-slate-400">Biaya:</span><span className="font-mono font-bold text-emerald-400">$0 (Hemat ${bagC}!)</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot Tas:</span><span className="font-mono text-emerald-400 font-bold">{brkS} slot</span></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {staffOnly.map((item) => (
          <div key={item.slug} className="bandar-surface rounded-2xl p-4 flex items-start gap-3">
            <AssetImage slug={item.slug} fallbackEmoji={item.icon} boxClass="w-11 h-11 rounded-xl bg-[#070a0f] border border-[#26354d] text-2xl" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-base font-extrabold text-white">{item.name}</h4>
                <span className="font-mono text-xs font-bold text-amber-400">{item.price}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

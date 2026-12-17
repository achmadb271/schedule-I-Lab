import { useState } from 'react';
import {
  AlertTriangle,
  Clock,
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
import type { OperationsSubTabId } from '../../types';
import { AssetImage } from '../../components/ui/AssetImage';

const OPS_TABS: { id: OperationsSubTabId; label: string; icon: typeof Clock }[] = [
  { id: 'routine', label: 'Ritual 4:00 AM & Cuci Uang', icon: Clock },
  { id: 'factory', label: 'Perencana Pabrik & Staf', icon: Factory },
  { id: 'grow', label: 'Simulator Tanam', icon: Sprout },
  { id: 'pack', label: 'Kemasan & Karyawan', icon: Package },
];

export function OperationsView() {
  const opsSubTab = useAppStore((s) => s.operationsSubTab);
  const setOpsSubTab = useAppStore((s) => s.setOperationsSubTab);

  return (
    <section className="space-y-5 animate-fade">
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-3">
        <div>
          <h2 className="text-lg font-extrabold text-slate-100 flex items-center gap-2">
            <Factory className="w-5 h-5 text-emerald-400" /> Operasi Harian, Pabrik & Kalkulator
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            Ceklis ritual harian jam 4:00 AM, tracker cuci uang $20k/hari, perencana otomatisasi karyawan, simulator tanam, & kemasan.
          </p>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {OPS_TABS.map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setOpsSubTab(t.id)}
                className={`whitespace-nowrap px-3.5 py-2 rounded-xl text-xs font-bold transition border flex items-center gap-1.5 ${
                  opsSubTab === t.id
                    ? 'bg-emerald-500 text-[#090d16] border-emerald-500'
                    : 'bg-[#090d16] text-slate-300 border-[#1f2d42] hover:border-slate-500'
                }`}
              >
                <Icon className="w-3.5 h-3.5" /> {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {opsSubTab === 'routine' && <DailyRoutinePanel />}
      {opsSubTab === 'factory' && <FactoryPlannerPanel />}
      {opsSubTab === 'grow' && <GrowSimulatorPanel />}
      {opsSubTab === 'pack' && <PackagingAndStaffPanel />}
    </section>
  );
}

/* ==================== 1. DAILY ROUTINE & MONEY LAUNDERING TRACKER ==================== */
function DailyRoutinePanel() {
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
    <div className="space-y-5">
      {/* Day Banner */}
      <div className="bg-gradient-to-r from-purple-500/15 via-[#111827] to-emerald-500/15 border border-purple-500/35 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-[11px] font-mono font-bold">
              HARI KE-{routine.dayNumber}
            </span>
            <span className="text-xs text-slate-400">Waktu Beku: 4:00 AM</span>
          </div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-100 mt-1">
            Ritual Harian & Cuci Uang (${launderedToday.toLocaleString()} / $20.000)
          </h3>
        </div>
        <button
          onClick={resetDailyRoutineDay}
          className="px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#090d16] font-extrabold text-xs transition flex items-center justify-center gap-1.5 shrink-0"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Mulai Hari Baru (H-{routine.dayNumber + 1})
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: ATM Weekly + 4 Laundering Businesses */}
        <div className="lg:col-span-6 space-y-5">
          {/* Weekly ATM Tracker */}
          <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-3 tabular-nums">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-slate-100 flex items-center gap-2">
                <Landmark className="w-4 h-4 text-cyan-400" /> Limit Setor ATM Mingguan
              </h4>
              <button
                onClick={resetWeeklyAtm}
                className="text-[11px] px-2.5 py-1 rounded-lg bg-[#090d16] border border-[#1f2d42] text-slate-300 hover:text-white"
              >
                Reset Minggu
              </button>
            </div>
            <div className="flex items-end justify-between">
              <div className="text-2xl font-mono font-extrabold text-cyan-400">
                ${routine.atmWeeklyDeposited.toLocaleString()}
              </div>
              <div className="text-xs font-mono text-slate-400">/ $10.000 ({atmPct}%)</div>
            </div>
            <div className="w-full h-2.5 bg-[#090d16] rounded-full overflow-hidden border border-[#1f2d42]">
              <div
                className={`h-full transition-all duration-300 rounded-full ${
                  atmPct >= 100 ? 'bg-rose-500' : 'bg-cyan-400'
                }`}
                style={{ width: `${atmPct}%` }}
              />
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {[500, 1000, 2000, 5000].map((amt) => (
                <button
                  key={amt}
                  onClick={() =>
                    updateDailyRoutine({
                      atmWeeklyDeposited: Math.min(10000, routine.atmWeeklyDeposited + amt),
                    })
                  }
                  className="px-2.5 py-1.5 rounded-lg bg-[#090d16] hover:bg-[#1a2436] border border-[#1f2d42] text-xs font-mono font-bold text-emerald-400"
                >
                  +${amt.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Laundering Businesses */}
          <div className="bg-[#111827] border border-amber-500/35 rounded-2xl p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-extrabold text-amber-300">
                🏦 Checklist 4 Bisnis Cuci Uang ($20k/Hari)
              </h4>
              <span className="font-mono text-xs font-bold text-emerald-400 tabular-nums">
                ${launderedToday.toLocaleString()}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {LAUNDERING_BUSINESSES.map((biz) => {
                const done = !!routine.laundered[biz.id];
                return (
                  <label
                    key={biz.id}
                    className={`p-3 rounded-xl border cursor-pointer transition flex items-start gap-2.5 ${
                      done
                        ? 'bg-emerald-500/15 border-emerald-500/45'
                        : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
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
                      <div className="text-xs font-extrabold text-slate-100">
                        {biz.icon} {biz.name}
                      </div>
                      <div className="font-mono text-xs text-emerald-400 font-bold mt-0.5">
                        +${biz.dailyLimit.toLocaleString()} / hari
                      </div>
                      <div className="text-[10px] text-slate-400">
                        {biz.district} • Harga ${biz.price.toLocaleString()}
                      </div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Dealer Restock + Supplier Debt + Late Night */}
        <div className="lg:col-span-6 space-y-5">
          {/* Late Night VIP Banner */}
          <label
            className={`block p-4 rounded-2xl border cursor-pointer transition ${
              routine.lateNightDone
                ? 'bg-purple-500/20 border-purple-400'
                : 'bg-[#111827] border-purple-500/35 hover:border-purple-400'
            }`}
          >
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                checked={routine.lateNightDone}
                onChange={(e) => updateDailyRoutine({ lateNightDone: e.target.checked })}
                className="mt-0.5 accent-purple-500 w-4 h-4 shrink-0"
              />
              <div>
                <div className="text-sm font-extrabold text-purple-300 flex items-center gap-1.5">
                  <Moon className="w-4 h-4" /> Transaksi VIP Late Night (+20% Curfew)
                </div>
                <p className="text-xs text-slate-300 mt-0.5">
                  Jadwalkan semua pesanan VIP (Jessi, George, Tobias, dll) ke jam malam & antar santai pas jam beku 4:00 AM.
                </p>
              </div>
            </div>
          </label>

          {/* 6 Dealer Restock Tracker */}
          <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-3">
            <h4 className="text-sm font-extrabold text-slate-100">🧱 Ceklis Restock Brick & Ambil Kas Dealer</h4>
            <div className="space-y-2">
              {DEALERS_DATA.map((d) => {
                const done = !!routine.dealerRestocked[d.id];
                const note = routine.dealerNotes[d.id] || '';
                return (
                  <div
                    key={d.id}
                    className={`p-2.5 rounded-xl border flex flex-col sm:flex-row sm:items-center gap-2 ${
                      done ? 'bg-emerald-500/10 border-emerald-500/35' : 'bg-[#090d16] border-[#1f2d42]'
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
                        <div className="text-xs font-bold text-slate-100 truncate">{d.name}</div>
                        <div className="text-[10px] text-slate-400">{d.district}</div>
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
                      className="flex-1 bg-[#111827] border border-[#1f2d42] rounded-lg px-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                );
              })}
            </div>
          </div>

          {/* Supplier Dead Drop Debt */}
          <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-2.5">
            <h4 className="text-sm font-extrabold text-slate-100 flex items-center gap-2">
              <Truck className="w-4 h-4 text-amber-400" /> Lunasi Utang Stash Supplier
            </h4>
            {SUPPLIERS.map((sup) => {
              const paid = !!routine.suppliersPaid[sup.id];
              return (
                <label
                  key={sup.id}
                  className={`flex items-start gap-2.5 p-2.5 rounded-xl border cursor-pointer transition ${
                    paid ? 'bg-emerald-500/10 border-emerald-500/35' : 'bg-[#090d16] border-[#1f2d42]'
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
                    className="mt-0.5 accent-emerald-500 w-4 h-4 shrink-0"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-100">
                      {sup.name} <span className="text-amber-300 font-normal">• {sup.item}</span>
                    </div>
                    <div className="text-[11px] text-slate-400">{sup.tip}</div>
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

/* ==================== 2. FACTORY & EMPLOYEE AUTOMATION PLANNER ==================== */
function FactoryPlannerPanel() {
  const profile = useActiveProfile();
  const updateFactoryPlan = useAppStore((s) => s.updateFactoryPlan);
  const plan = profile.factoryPlan;

  const prop = FACTORY_PROPERTIES.find((p) => p.id === plan.propertyId) || FACTORY_PROPERTIES[1];

  // Capacity math (Schedule I exact staff limits):
  // Botanist: 8 Pots / Drying Racks ($200/day)
  // Chemist: 4 Machines (Chemistry Station + Lab Oven + Cauldron + Mixing Station) ($300/day)
  // Handler: max(Packing + Brick Press, ceil(Routes / 5)) ($200/day)
  // Cleaner: 3 Trash Cans ($100/day)
  const botanists = Math.ceil((plan.pots + plan.dryingRacks) / 8);
  const totalChemMachines = plan.chemStations + plan.labOvens + plan.cauldrons + plan.mixingStations;
  const chemists = Math.ceil(totalChemMachines / 4);
  const handlers = Math.max(
    plan.packStations + plan.brickPresses > 0 ? Math.ceil((plan.packStations + plan.brickPresses) / 2) : 0,
    Math.ceil(plan.handlerRoutes / 5)
  );
  const cleaners = Math.ceil(plan.trashCans / 3);

  const totalStaff = botanists + chemists + handlers + cleaners;
  const overLimit = totalStaff > prop.maxStaff;
  const dailyPayroll = botanists * 200 + chemists * 300 + handlers * 200 + cleaners * 100;
  const recruitCost = botanists * 1000 + chemists * 1500 + handlers * 1000 + cleaners * 1000;
  const dailyGrossProfit = plan.estimatedDailyUnits * plan.estimatedProfitPerUnit;
  const dailyNetProfit = dailyGrossProfit - dailyPayroll;

  const counters: { key: keyof typeof plan; label: string; sub: string; max: number }[] = [
    { key: 'pots', label: 'Pot Tanaman (Air/Moisture)', sub: 'Botanist (8/staf)', max: 32 },
    { key: 'dryingRacks', label: 'Drying Rack', sub: 'Botanist (8/staf)', max: 16 },
    { key: 'chemStations', label: 'Chemistry Station', sub: 'Chemist (4 mesin)', max: 12 },
    { key: 'labOvens', label: 'Lab Oven', sub: 'Chemist (4 mesin)', max: 12 },
    { key: 'cauldrons', label: 'Cauldron (Cocaine)', sub: 'Chemist (4 mesin)', max: 8 },
    { key: 'mixingStations', label: 'Mixing Station Mk2', sub: 'Chemist (4 mesin)', max: 16 },
    { key: 'packStations', label: 'Packaging Station', sub: 'Handler', max: 6 },
    { key: 'brickPresses', label: 'Brick Press', sub: 'Handler', max: 6 },
    { key: 'handlerRoutes', label: 'Rute Pindah Rak/Mesin', sub: 'Handler (5 rute/staf)', max: 25 },
    { key: 'trashCans', label: 'Tong Sampah', sub: 'Cleaner (3/staf)', max: 9 },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
      <div className="lg:col-span-7 bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-5">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            1. Pilih Properti Pabrik
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {FACTORY_PROPERTIES.map((fp) => {
              const active = fp.id === plan.propertyId;
              return (
                <button
                  key={fp.id}
                  onClick={() => updateFactoryPlan({ propertyId: fp.id })}
                  className={`p-3 rounded-xl border text-left transition ${
                    active
                      ? 'bg-emerald-500/15 border-emerald-500 text-slate-100'
                      : 'bg-[#090d16] border-[#1f2d42] text-slate-300 hover:border-slate-500'
                  }`}
                >
                  <div className="text-xs font-extrabold">{fp.name}</div>
                  <div className="text-[11px] font-mono text-emerald-400 mt-0.5">
                    Max {fp.maxStaff} Staf
                  </div>
                  <div className="text-[10px] text-slate-500">{fp.loadingBays} Loading Bay</div>
                </button>
              );
            })}
          </div>
          <p className="text-xs text-slate-400 mt-2">{prop.desc}</p>
        </div>

        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            2. Atur Jumlah Mesin & Stasiun
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {counters.map((c) => {
              const val = Number(plan[c.key]) || 0;
              return (
                <div
                  key={c.key}
                  className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-slate-100 truncate">{c.label}</div>
                    <div className="text-[10px] text-slate-500">{c.sub}</div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => updateFactoryPlan({ [c.key]: Math.max(0, val - 1) })}
                      className="w-7 h-7 rounded-lg bg-[#111827] hover:bg-[#1a2436] border border-[#1f2d42] text-slate-200 font-bold"
                    >
                      -
                    </button>
                    <span className="w-7 text-center font-mono text-sm font-extrabold text-emerald-400 tabular-nums">
                      {val}
                    </span>
                    <button
                      onClick={() => updateFactoryPlan({ [c.key]: Math.min(c.max, val + 1) })}
                      className="w-7 h-7 rounded-lg bg-[#111827] hover:bg-[#1a2436] border border-[#1f2d42] text-slate-200 font-bold"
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

      {/* Right Analysis Panel */}
      <div className="lg:col-span-5 bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4 tabular-nums">
        <div className="flex items-center justify-between pb-3 border-b border-[#1f2d42]">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400">
              Analisis Otomatisasi
            </span>
            <h3 className="text-base font-extrabold text-slate-100">{prop.name}</h3>
          </div>
          <div
            className={`px-3 py-1 rounded-xl font-mono text-sm font-extrabold border ${
              overLimit
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-300'
                : 'bg-emerald-500/15 border-emerald-500/35 text-emerald-400'
            }`}
          >
            {totalStaff} / {prop.maxStaff} Staf
          </div>
        </div>

        {overLimit && (
          <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-xs text-rose-200 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <div>
              Kelebihan <b>{totalStaff - prop.maxStaff} karyawan</b> untuk {prop.name}! Kurangi mesin/pot atau upgrade ke properti lebih besar.
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 text-xs">
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">🌱 Botanist</div>
            <div className="text-xl font-mono font-extrabold text-emerald-400 mt-0.5">{botanists}</div>
            <div className="text-[10px] text-slate-500">${botanists * 200}/hari</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">🧪 Chemist</div>
            <div className="text-xl font-mono font-extrabold text-cyan-400 mt-0.5">{chemists}</div>
            <div className="text-[10px] text-slate-500">${chemists * 300}/hari</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">📦 Handler</div>
            <div className="text-xl font-mono font-extrabold text-amber-400 mt-0.5">{handlers}</div>
            <div className="text-[10px] text-slate-500">${handlers * 200}/hari</div>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3">
            <div className="text-slate-400">🧹 Cleaner</div>
            <div className="text-xl font-mono font-extrabold text-purple-400 mt-0.5">{cleaners}</div>
            <div className="text-[10px] text-slate-500">${cleaners * 100}/hari</div>
          </div>
        </div>

        <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3.5 space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-slate-400">Biaya Rekrut Awal (Manny)</span>
            <span className="font-mono font-bold text-slate-200">${recruitCost.toLocaleString()}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-400">Total Gaji Karyawan / Hari</span>
            <span className="font-mono font-bold text-amber-400">-${dailyPayroll.toLocaleString()}</span>
          </div>
        </div>

        {/* Daily ROI Estimator */}
        <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-3.5 space-y-3 text-xs">
          <div className="font-bold text-slate-200">Estimasi Profit Pabrik / Hari</div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Output Unit / Hari</label>
              <input
                type="number"
                min={0}
                value={plan.estimatedDailyUnits}
                onChange={(e) =>
                  updateFactoryPlan({ estimatedDailyUnits: Math.max(0, parseInt(e.target.value, 10) || 0) })
                }
                className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg px-2.5 py-1.5 font-mono font-bold text-slate-100"
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-400 block mb-1">Profit / Unit ($)</label>
              <input
                type="number"
                min={0}
                value={plan.estimatedProfitPerUnit}
                onChange={(e) =>
                  updateFactoryPlan({ estimatedProfitPerUnit: Math.max(0, parseInt(e.target.value, 10) || 0) })
                }
                className="w-full bg-[#111827] border border-[#1f2d42] rounded-lg px-2.5 py-1.5 font-mono font-bold text-slate-100"
              />
            </div>
          </div>
          <div className="p-2.5 rounded-xl bg-[#111827] border border-emerald-500/35 flex items-center justify-between">
            <span className="font-extrabold text-slate-100">Net Profit Pabrik / Hari</span>
            <span
              className={`font-mono text-base font-extrabold ${
                dailyNetProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
              }`}
            >
              {fmtMoney(dailyNetProfit, true)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ==================== 3. GROW SETUP SIMULATOR ==================== */
function GrowSimulatorPanel() {
  const growSim = useAppStore((s) => s.growSim);
  const updateGrowSim = useAppStore((s) => s.updateGrowSim);

  const pots = { plastic: { c: 20, s: 0 }, moisture: { c: 50, s: 0 }, air: { c: 120, s: 15 } };
  const lights = { halogen: { c: 40, s: 0 }, led: { c: 80, s: 15 }, full: { c: 200, s: 30 } };
  const soils = { normal: { c: 10, u: '1x Panen' }, long: { c: 30, u: '2x Panen' }, extralong: { c: 60, u: '3x Panen' } };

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
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-6">
        <div className="mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Simulator Interaktif
          </span>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-100 mt-0.5">
            🌱 Simulator Setup Tanam & Kualitas
          </h3>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                1. Pilih Pot
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'plastic', name: 'Plastic Pot', price: '$20', sub: 'Standar', subCls: 'text-slate-400' },
                    { id: 'moisture', name: 'Moisture Pot', price: '$50', sub: 'Air +40% awet', subCls: 'text-cyan-400' },
                    { id: 'air', name: 'Air Pot', price: '$120', sub: '+15% Cepat', subCls: 'text-emerald-400' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => updateGrowSim({ pot: item.id })}
                    className={`text-left p-3 rounded-xl border transition ${
                      growSim.pot === item.id
                        ? 'bg-emerald-500/15 border-emerald-500'
                        : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex justify-between font-bold text-slate-100 text-xs">
                      <span>{item.name}</span>
                      <span className="font-mono text-amber-400">{item.price}</span>
                    </div>
                    <div className={`text-[11px] mt-1 ${item.subCls}`}>{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                2. Pilih Lampu (Grow Light)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'halogen', name: 'Halogen', price: '$40', sub: 'Standar (100%)', subCls: 'text-slate-400' },
                    { id: 'led', name: 'LED Grow', price: '$80', sub: '+15% Cepat', subCls: 'text-cyan-400' },
                    { id: 'full', name: 'Full-Spectrum', price: '$200', sub: '+30% Tercepat', subCls: 'text-emerald-400' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => updateGrowSim({ light: item.id })}
                    className={`text-left p-3 rounded-xl border transition ${
                      growSim.light === item.id
                        ? 'bg-emerald-500/15 border-emerald-500'
                        : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex justify-between font-bold text-slate-100 text-xs">
                      <span>{item.name}</span>
                      <span className="font-mono text-amber-400">{item.price}</span>
                    </div>
                    <div className={`text-[11px] mt-1 ${item.subCls}`}>{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                3. Pilih Tanah (Soil)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {(
                  [
                    { id: 'normal', name: 'Soil', price: '$10', sub: '1x Panen', subCls: 'text-slate-400' },
                    { id: 'long', name: 'Long-Life', price: '$30', sub: '2x Panen', subCls: 'text-cyan-400' },
                    { id: 'extralong', name: 'Extra Long-Life', price: '$60', sub: '3x Panen', subCls: 'text-emerald-400' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    onClick={() => updateGrowSim({ soil: item.id })}
                    className={`text-left p-3 rounded-xl border transition ${
                      growSim.soil === item.id
                        ? 'bg-emerald-500/15 border-emerald-500'
                        : 'bg-[#090d16] border-[#1f2d42] hover:border-slate-500'
                    }`}
                  >
                    <div className="flex justify-between font-bold text-slate-100 text-xs">
                      <span>{item.name}</span>
                      <span className="font-mono text-amber-400">{item.price}</span>
                    </div>
                    <div className={`text-[11px] mt-1 ${item.subCls}`}>{item.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-2">
                4. Pupuk & Drying Rack
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#090d16] border border-[#1f2d42] hover:border-slate-500 cursor-pointer">
                  <input type="checkbox" checked={growSim.pgr} onChange={(e) => updateGrowSim({ pgr: e.target.checked })} className="mt-0.5 accent-emerald-500 w-4 h-4" />
                  <div>
                    <div className="text-xs font-bold text-slate-100">PGR <span className="font-mono text-amber-400 ml-1">$30</span></div>
                    <div className="text-[11px] text-slate-400">+Hasil Panen (12–16), <span className="text-rose-400">-1 Kualitas</span></div>
                  </div>
                </label>
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#090d16] border border-[#1f2d42] hover:border-slate-500 cursor-pointer">
                  <input type="checkbox" checked={growSim.speed} onChange={(e) => updateGrowSim({ speed: e.target.checked })} className="mt-0.5 accent-emerald-500 w-4 h-4" />
                  <div>
                    <div className="text-xs font-bold text-slate-100">Speed Grow <span className="font-mono text-amber-400 ml-1">$30</span></div>
                    <div className="text-[11px] text-slate-400">+50% Cepat, <span className="text-rose-400">-1 Kualitas</span></div>
                  </div>
                </label>
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#090d16] border border-[#1f2d42] hover:border-slate-500 cursor-pointer">
                  <input type="checkbox" checked={growSim.fert} onChange={(e) => updateGrowSim({ fert: e.target.checked })} className="mt-0.5 accent-emerald-500 w-4 h-4" />
                  <div>
                    <div className="text-xs font-bold text-slate-100">Fertilizer <span className="font-mono text-amber-400 ml-1">$30</span></div>
                    <div className="text-[11px] text-slate-400"><span className="text-emerald-400">+1 Kualitas</span> (netralkan PGR)</div>
                  </div>
                </label>
                <label className="flex items-start gap-2.5 p-3 rounded-xl bg-[#090d16] border border-[#1f2d42] hover:border-slate-500 cursor-pointer">
                  <input type="checkbox" checked={growSim.rack} onChange={(e) => updateGrowSim({ rack: e.target.checked })} className="mt-0.5 accent-emerald-500 w-4 h-4" />
                  <div>
                    <div className="text-xs font-bold text-slate-100">Drying Rack <span className="font-mono text-amber-400 ml-1">$250</span></div>
                    <div className="text-[11px] text-slate-400">Kualitas naik ke <span className="text-amber-300 font-semibold">Heavenly ★</span></div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#090d16] border border-[#1f2d42] rounded-2xl p-4 sm:p-5 space-y-4 tabular-nums">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Hasil Analisis Setup</h4>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#111827] border border-[#1f2d42] rounded-xl p-3">
                <div className="text-[11px] text-slate-400">Kecepatan Tumbuh</div>
                <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">{spd}%</div>
              </div>
              <div className="bg-[#111827] border border-[#1f2d42] rounded-xl p-3">
                <div className="text-[11px] text-slate-400">Biaya Setup / Pot</div>
                <div className="text-2xl font-mono font-extrabold text-amber-400 mt-1">${cost}</div>
              </div>
            </div>
            <div className="bg-[#111827] border border-[#1f2d42] rounded-xl p-3.5 space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Hasil Panen</span>
                <span className="font-bold text-slate-100">{growSim.pgr ? 'Melimpah (12–16 buds)' : 'Standar (8 buds)'}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1f2d42]">
                <span className="text-slate-400">Kualitas Akhir</span>
                <span className={`font-bold px-2.5 py-0.5 rounded-full ${tiers[q].c}`}>{tiers[q].n}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#1f2d42]">
                <span className="text-slate-400">Ketahanan Tanah</span>
                <span className="font-semibold text-slate-200">{soils[growSim.soil].u}</span>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-xs text-slate-200 leading-relaxed">
              <div className="font-bold text-emerald-400 mb-1">💡 Rekomendasi:</div>
              <p>{advice}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[#111827] border border-amber-500/30 rounded-2xl p-4">
          <h4 className="text-sm font-extrabold text-amber-300 mb-1">❄️ Catatan Khusus Coca Plant</h4>
          <p className="text-xs text-slate-300">
            Tanaman Coca tumbuh jauh lebih lambat dari Weed. Wajib gunakan <b>Air Pot + Full-Spectrum Grow Light + Extra Long-Life Soil</b> dan Botanist agar panen daun tetap lancar memasok Cauldron.
          </p>
        </div>
        <div className="bg-[#111827] border border-purple-500/30 rounded-2xl p-4">
          <h4 className="text-sm font-extrabold text-purple-300 mb-1">🍄 Catatan Khusus Shrooms</h4>
          <p className="text-xs text-slate-300">
            Shrooms ditanam di <b>Mushroom Bed + Substrate</b> dalam ruangan sejuk (ber-AC) dan perlu disemprot rutin. Efek bawaannya <i>Euphoric (+18%)</i> bisa langsung diubah ke <i>Zombifying (+58%)</i> dengan 1 Battery.
          </p>
        </div>
      </div>
    </div>
  );
}

/* ==================== 4. PACKAGING CALCULATOR & STAFF REFERENCE ==================== */
function PackagingAndStaffPanel() {
  const [units, setUnits] = useState(200);
  const bagC = units;
  const bagS = Math.ceil(units / 20);
  const jarN = Math.ceil(units / 5);
  const jarC = jarN * 3;
  const jarS = Math.ceil(jarN / 20);
  const brkN = Math.ceil(units / 20);
  const brkS = Math.ceil(brkN / 20);

  const staffAndProps = WIKI_BIZ_STAFF.filter(
    (x) => !['laundromat', 'post-office', 'car-wash', 'taco-ticklers'].includes(x.slug)
  );

  return (
    <div className="space-y-5">
      <div className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 sm:p-6 tabular-nums">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">Kalkulator Interaktif</span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-100 mt-0.5">
              📊 Kalkulator Hemat Kemasan (Plastik vs Toples vs Brick)
            </h3>
          </div>
          <div className="bg-[#090d16] border border-[#1f2d42] px-4 py-2 rounded-xl flex items-center gap-3 shrink-0">
            <span className="text-xs text-slate-400 font-semibold">Produksi:</span>
            <span className="text-lg font-mono font-extrabold text-emerald-400">{units} unit</span>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#090d16] border border-[#1f2d42] rounded-xl p-4 space-y-1.5 text-xs">
            <div className="font-bold text-slate-100 text-sm mb-2">🛍️ Baggie (Plastik)</div>
            <div className="flex justify-between"><span className="text-slate-400">Biaya:</span><span className="font-mono font-bold text-amber-400">${bagC}</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Paket:</span><span className="font-mono text-slate-200">{units} bungkus</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot Tas:</span><span className="font-mono text-rose-400 font-bold">{bagS} slot</span></div>
          </div>
          <div className="bg-[#090d16] border border-cyan-500/35 rounded-xl p-4 space-y-1.5 text-xs">
            <div className="font-bold text-cyan-300 text-sm mb-2">🫙 Jar (Toples 5×)</div>
            <div className="flex justify-between"><span className="text-slate-400">Biaya:</span><span className="font-mono font-bold text-cyan-300">${jarC} (Hemat ${bagC - jarC})</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Paket:</span><span className="font-mono text-slate-200">{jarN} toples</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot Tas:</span><span className="font-mono text-cyan-300 font-bold">{jarS} slot</span></div>
          </div>
          <div className="bg-[#090d16] border border-emerald-500/40 rounded-xl p-4 space-y-1.5 text-xs">
            <div className="font-bold text-emerald-400 text-sm mb-2">🧱 Brick (20× • Dealer)</div>
            <div className="flex justify-between"><span className="text-slate-400">Biaya:</span><span className="font-mono font-bold text-emerald-400">$0 (Hemat ${bagC}!)</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Paket:</span><span className="font-mono text-slate-200">{brkN} bata</span></div>
            <div className="flex justify-between"><span className="text-slate-400">Slot Tas:</span><span className="font-mono text-emerald-400 font-bold">{brkS} slot</span></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {staffAndProps.map((item) => (
          <div key={item.slug} className="bg-[#111827] border border-[#1f2d42] rounded-2xl p-4 flex items-start gap-3">
            <AssetImage
              slug={item.slug}
              fallbackEmoji={item.icon}
              boxClass="w-10 h-10 rounded-xl bg-[#090d16] border border-[#1f2d42] text-xl"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-slate-100">{item.name}</h4>
                <span className="font-mono text-xs font-bold text-amber-400">{item.price}</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

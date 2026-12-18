import { Link } from 'react-router-dom';
import {
  Building2,
  CalendarDays,
  Check,
  CreditCard,
  ExternalLink,
  Moon,
  Package,
  RotateCcw,
  Sun,
  Truck,
  Users,
} from 'lucide-react';
import { DEALERS, SPECIAL_CUSTOMER_GROUPS, SUPPLIERS } from '../../data/people';
import { LAUNDERING_BUSINESSES } from '../../data/world';
import { useActiveProfile, useAppStore } from '../../store/useAppStore';

const ATM_WEEKLY_LIMIT = 10000;

export function PlayDailyPage() {
  const profile = useActiveProfile();
  const updateDailyRoutine = useAppStore((s) => s.updateDailyRoutine);
  const resetDailyRoutineDay = useAppStore((s) => s.resetDailyRoutineDay);
  const resetWeeklyAtm = useAppStore((s) => s.resetWeeklyAtm);

  const routine = profile.dailyRoutine;

  const atmPct = Math.min(100, Math.round((routine.atmWeeklyDeposited / ATM_WEEKLY_LIMIT) * 100));
  const atmRemaining = Math.max(0, ATM_WEEKLY_LIMIT - routine.atmWeeklyDeposited);

  const totalLaunderCapacity = LAUNDERING_BUSINESSES.reduce((s, b) => s + b.dailyLimit, 0);
  const launderedToday = LAUNDERING_BUSINESSES.reduce(
    (s, b) => s + (routine.laundered[b.id] ? b.dailyLimit : 0),
    0
  );

  const dealersDone = DEALERS.filter((d) => routine.dealerRestocked[d.id]).length;
  const suppliersDone = SUPPLIERS.filter((s) => routine.suppliersPaid[s.id]).length;
  const specialsDone = SPECIAL_CUSTOMER_GROUPS.filter((g) => routine.specialVisited[g.id]).length;

  const addAtmDeposit = (amount: number) => {
    updateDailyRoutine({
      atmWeeklyDeposited: Math.min(ATM_WEEKLY_LIMIT, routine.atmWeeklyDeposited + amount),
    });
  };

  const toggleLaunder = (id: string) => {
    updateDailyRoutine({
      laundered: { ...routine.laundered, [id]: !routine.laundered[id] },
    });
  };

  const toggleDealer = (id: string) => {
    updateDailyRoutine({
      dealerRestocked: { ...routine.dealerRestocked, [id]: !routine.dealerRestocked[id] },
    });
  };

  const setDealerNote = (id: string, note: string) => {
    updateDailyRoutine({
      dealerNotes: { ...routine.dealerNotes, [id]: note },
    });
  };

  const toggleSupplier = (id: string) => {
    updateDailyRoutine({
      suppliersPaid: { ...routine.suppliersPaid, [id]: !routine.suppliersPaid[id] },
    });
  };

  const toggleSpecial = (id: string) => {
    updateDailyRoutine({
      specialVisited: { ...routine.specialVisited, [id]: !routine.specialVisited[id] },
    });
  };

  return (
    <div className="space-y-6">
      {/* Header + Day Counter + Start New Day */}
      <div className="p-4 sm:p-5 rounded-2xl atlas-surface flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[var(--accent)]">
            <CalendarDays className="w-4 h-4" strokeWidth={1.75} />
            <span>Hari In-Game ke-{routine.dayNumber}</span>
          </div>
          <h1 className="font-display font-bold text-xl sm:text-2xl atlas-text">
            Rutinitas Harian & Cuci Uang
          </h1>
          <p className="text-xs sm:text-sm atlas-text-2">
            Pantau limit ATM mingguan, 5 bisnis cuci uang ($30k/hari), 4 grup v0.4.7, 6 dealer, & 4 supplier.
          </p>
        </div>

        <button
          type="button"
          onClick={resetDailyRoutineDay}
          className="min-h-[44px] px-4 rounded-xl atlas-btn-accent text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shrink-0 transition"
        >
          <Sun className="w-4 h-4" strokeWidth={2} />
          <span>Mulai Hari Baru (+1)</span>
        </button>
      </div>

      {/* Top Row: Weekly ATM Tracker + Late Night 4:00 AM VIP Ritual */}
      <div className="grid lg:grid-cols-12 gap-4">
        {/* Weekly ATM Deposit Tracker */}
        <section className="lg:col-span-7 p-4 rounded-2xl atlas-surface space-y-3.5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                <CreditCard className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
                <span>Limit Setor ATM Mingguan</span>
              </h2>
              <p className="text-xs atlas-muted mt-0.5">
                Batas setor tunai ke Bank melalui ATM adalah $10.000 per minggu in-game.
              </p>
            </div>
            <button
              type="button"
              onClick={resetWeeklyAtm}
              className="min-h-[36px] px-2.5 rounded-lg atlas-subtle hover:border-[var(--border-strong)] text-xs font-semibold atlas-text-2 inline-flex items-center gap-1.5 shrink-0 transition"
            >
              <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span>Reset Minggu</span>
            </button>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between font-mono tabular-nums">
              <span className="text-xl font-bold atlas-text">
                ${routine.atmWeeklyDeposited.toLocaleString('id-ID')}{' '}
                <span className="text-xs font-normal atlas-muted">/ $10.000</span>
              </span>
              <span
                className={`text-xs font-semibold ${
                  atmRemaining === 0 ? 'text-[var(--danger)]' : 'text-[var(--profit)]'
                }`}
              >
                {atmRemaining === 0
                  ? 'Limit Minggu Penuh'
                  : `Sisa $${atmRemaining.toLocaleString('id-ID')}`}
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${atmPct}%`,
                  backgroundColor: atmPct >= 100 ? 'var(--danger)' : 'var(--accent)',
                }}
              />
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[500, 1000, 2000, 5000].map((amt) => (
              <button
                key={amt}
                type="button"
                disabled={atmRemaining === 0}
                onClick={() => addAtmDeposit(amt)}
                className="min-h-[42px] rounded-xl atlas-subtle hover:border-[var(--accent-border)] disabled:opacity-40 font-mono text-xs sm:text-sm font-bold tabular-nums atlas-text transition"
              >
                +${amt >= 1000 ? `${amt / 1000}k` : amt}
              </button>
            ))}
          </div>
        </section>

        {/* Late Night 4:00 AM VIP Ritual */}
        <section className="lg:col-span-5 p-4 rounded-2xl atlas-surface flex flex-col justify-between gap-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                <Moon className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
                <span>Ritual Late Night 4:00 AM</span>
              </h2>
              <Link
                to="/atlas/guides/police-curfew-survival"
                className="text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1"
              >
                <span>Panduan</span>
                <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
              </Link>
            </div>
            <p className="text-xs atlas-text-2 leading-relaxed">
              Waktu berhenti di pukul 4:00 AM sampai kamu tidur. Jadwalkan semua transaksi VIP (Jessi,
              Geraldine, George, Tobias, Michael, Pearl) di slot Late Night untuk bonus Curfew +20% tanpa batas waktu.
            </p>
          </div>

          <button
            type="button"
            onClick={() => updateDailyRoutine({ lateNightDone: !routine.lateNightDone })}
            className={`w-full min-h-[48px] px-4 rounded-xl border flex items-center justify-between gap-3 transition ${
              routine.lateNightDone
                ? 'bg-[var(--profit-soft)] border-[var(--profit-border)] text-[var(--profit)]'
                : 'atlas-subtle atlas-text hover:border-[var(--accent-border)]'
            }`}
          >
            <span className="text-xs sm:text-sm font-semibold">
              {routine.lateNightDone
                ? 'Sesi VIP 4:00 AM Hari Ini Selesai'
                : 'Tandai Sesi VIP 4:00 AM Selesai'}
            </span>
            <span
              className={`w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 ${
                routine.lateNightDone
                  ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                  : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
              }`}
            >
              {routine.lateNightDone && <Check className="w-4 h-4" strokeWidth={2.5} />}
            </span>
          </button>
        </section>
      </div>

      {/* 5 Money Laundering Businesses Checklist ($30,000 / day!) */}
      <section className="p-4 rounded-2xl atlas-surface space-y-3.5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[var(--profit)]" strokeWidth={1.75} />
              <span>5 Bisnis Cuci Uang Harian</span>
            </h2>
            <p className="text-xs atlas-muted mt-0.5">
              Termasuk Hyland Medical (v0.4.7) dengan total kapasitas hingga $30.000 per 24 jam.
            </p>
          </div>
          <div className="font-mono tabular-nums text-right">
            <span className="text-lg font-bold text-[var(--profit)]">
              ${launderedToday.toLocaleString('id-ID')}
            </span>
            <span className="text-xs atlas-muted">
              {' '}
              / ${totalLaunderCapacity.toLocaleString('id-ID')} hari ini
            </span>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
          {LAUNDERING_BUSINESSES.map((biz) => {
            const done = !!routine.laundered[biz.id];
            return (
              <div
                key={biz.id}
                className={`p-3 rounded-xl border flex flex-col justify-between gap-2.5 transition ${
                  done
                    ? 'bg-[var(--profit-soft)] border-[var(--profit-border)]'
                    : 'atlas-subtle hover:border-[var(--border-strong)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleLaunder(biz.id)}
                  className="text-left space-y-1.5 w-full"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display font-bold text-sm atlas-text leading-snug">
                      {biz.name}
                    </span>
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="font-mono text-sm font-bold tabular-nums text-[var(--profit)]">
                      ${biz.dailyLimit.toLocaleString('id-ID')}/hari
                    </span>
                    {biz.patchBadge && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono font-bold atlas-pill-accent">
                        {biz.patchBadge}
                      </span>
                    )}
                  </div>
                  <div className="text-[11px] atlas-muted">{biz.districtName}</div>
                </button>

                <Link
                  to={`/atlas/businesses/${biz.slug}`}
                  className="text-[11px] font-medium text-[var(--accent)] hover:underline inline-flex items-center gap-1 pt-1.5 border-t border-[var(--border-hairline)]"
                >
                  <span>Detail bisnis</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* 4 Special Customer Groups Visit Tracker (v0.4.7) */}
      <section className="p-4 rounded-2xl atlas-surface space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
              <Users className="w-4 h-4 text-[var(--accent)]" strokeWidth={1.75} />
              <span>Special Customer Groups (v0.4.7)</span>
            </h2>
            <p className="text-xs atlas-muted mt-0.5">
              Catat kunjungan borongan harian (40–120+ unit per grup).
            </p>
          </div>
          <span className="font-mono text-xs font-bold tabular-nums atlas-pill-accent px-2.5 py-1 rounded-lg">
            {specialsDone}/{SPECIAL_CUSTOMER_GROUPS.length} Dilayani
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {SPECIAL_CUSTOMER_GROUPS.map((grp) => {
            const done = !!routine.specialVisited[grp.id];
            return (
              <div
                key={grp.id}
                className={`p-3.5 rounded-xl border flex flex-col justify-between gap-2.5 transition ${
                  done
                    ? 'bg-[var(--profit-soft)] border-[var(--profit-border)]'
                    : 'atlas-subtle hover:border-[var(--border-strong)]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleSpecial(grp.id)}
                  className="text-left space-y-1.5 w-full"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-display font-bold text-sm atlas-text leading-snug">
                      {grp.name}
                    </span>
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                        done
                          ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                          : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                      }`}
                    >
                      {done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                    </span>
                  </div>
                  <div className="text-xs font-mono text-[var(--accent)] font-semibold">
                    {grp.bulkVolume}
                  </div>
                  <div className="text-[11px] atlas-text-2">Leader: {grp.leader}</div>
                  <div className="text-[11px] atlas-muted">
                    Favorit: {grp.preferredProducts.join(', ')}
                  </div>
                </button>

                <Link
                  to={`/atlas/special-customers/${grp.slug}`}
                  className="text-[11px] font-medium text-[var(--accent)] hover:underline inline-flex items-center gap-1 pt-2 border-t border-[var(--border-hairline)]"
                >
                  <span>Strategi di Atlas</span>
                  <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                </Link>
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Row: 6 Dealer Brick Restock + 4 Supplier Debt */}
      <div className="grid lg:grid-cols-12 gap-4">
        {/* 6 Dealer Brick Restock Checklist */}
        <section className="lg:col-span-7 p-4 rounded-2xl atlas-surface space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                <Package className="w-4 h-4 text-[var(--purple)]" strokeWidth={1.75} />
                <span>Restock Brick 6 Dealer</span>
              </h2>
              <p className="text-xs atlas-muted mt-0.5">
                Ceklis suplai harian + catatan stok Brick/produk tiap dealer (persisten lintas hari).
              </p>
            </div>
            <span className="font-mono text-xs font-bold tabular-nums atlas-pill-purple px-2.5 py-1 rounded-lg">
              {dealersDone}/{DEALERS.length}
            </span>
          </div>

          <div className="space-y-2">
            {DEALERS.map((d) => {
              const done = !!routine.dealerRestocked[d.id];
              return (
                <div
                  key={d.id}
                  className={`p-3 rounded-xl border space-y-2 transition ${
                    done
                      ? 'bg-[var(--profit-soft)] border-[var(--profit-border)]'
                      : 'atlas-subtle'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleDealer(d.id)}
                      className="flex items-center gap-2.5 text-left min-w-0 flex-1"
                    >
                      <span
                        className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm atlas-text truncate">
                          {d.name}{' '}
                          <span className="font-normal text-xs atlas-muted">
                            ({d.districtName})
                          </span>
                        </div>
                        <div className="text-[11px] atlas-muted truncate">{d.baseLocation}</div>
                      </div>
                    </button>

                    <Link
                      to={`/atlas/dealers/${d.slug}`}
                      className="text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Atlas</span>
                      <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                    </Link>
                  </div>

                  <input
                    type="text"
                    value={routine.dealerNotes[d.id] || ''}
                    onChange={(e) => setDealerNote(d.id, e.target.value)}
                    placeholder={`Catatan stok ${d.name} (cth. 2 Brick Meth / 1 Brick Cocaine)...`}
                    className="w-full min-h-[36px] px-2.5 rounded-lg atlas-surface text-xs atlas-text placeholder:text-[var(--text-muted)] focus:outline-none focus:border-[var(--accent)]"
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* 4 Supplier Debt Checklist (incl. Fungal Phil) */}
        <section className="lg:col-span-5 p-4 rounded-2xl atlas-surface space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="font-display font-bold text-base atlas-text flex items-center gap-2">
                <Truck className="w-4 h-4 text-[var(--info)]" strokeWidth={1.75} />
                <span>Utang Dead Drop 4 Supplier</span>
              </h2>
              <p className="text-xs atlas-muted mt-0.5">
                Tandai setelah melunasi Stash Box supplier agar kredit lancar.
              </p>
            </div>
            <span className="font-mono text-xs font-bold tabular-nums atlas-pill-info px-2.5 py-1 rounded-lg">
              {suppliersDone}/{SUPPLIERS.length}
            </span>
          </div>

          <div className="space-y-2">
            {SUPPLIERS.map((sup) => {
              const done = !!routine.suppliersPaid[sup.id];
              return (
                <div
                  key={sup.id}
                  className={`p-3 rounded-xl border space-y-1.5 transition ${
                    done
                      ? 'bg-[var(--profit-soft)] border-[var(--profit-border)]'
                      : 'atlas-subtle'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => toggleSupplier(sup.id)}
                      className="flex items-start gap-2.5 text-left min-w-0 flex-1"
                    >
                      <span
                        className={`w-5 h-5 mt-0.5 rounded-md border flex items-center justify-center shrink-0 ${
                          done
                            ? 'bg-[var(--profit)] border-[var(--profit)] text-white'
                            : 'border-[var(--border-strong)] bg-[var(--bg-surface)]'
                        }`}
                      >
                        {done && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                      </span>
                      <div className="min-w-0">
                        <div className="font-display font-bold text-sm atlas-text">
                          {sup.name}
                        </div>
                        <div className="text-xs atlas-text-2">{sup.specialty}</div>
                        <div className="text-[11px] atlas-muted mt-0.5">
                          Drop: {sup.deadDropLocation}
                        </div>
                      </div>
                    </button>

                    <Link
                      to={`/atlas/suppliers/${sup.slug}`}
                      className="text-xs text-[var(--accent)] hover:underline inline-flex items-center gap-1 shrink-0"
                    >
                      <span>Atlas</span>
                      <ExternalLink className="w-3 h-3" strokeWidth={1.75} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}

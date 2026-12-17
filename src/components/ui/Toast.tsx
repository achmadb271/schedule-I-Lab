import { useEffect, useState } from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function Toast() {
  const toast = useAppStore((s) => s.toast);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2500);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;

  const Icon =
    toast.type === 'warning'
      ? AlertTriangle
      : toast.type === 'info'
        ? Info
        : CheckCircle2;

  const accent =
    toast.type === 'warning'
      ? 'border-amber-500/50 text-amber-300'
      : toast.type === 'info'
        ? 'border-cyan-500/50 text-cyan-300'
        : 'border-emerald-500/50 text-emerald-400';

  return (
    <div
      className={`fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] pointer-events-none transition-all duration-300 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
      }`}
    >
      <div
        className={`bg-[#111827]/95 backdrop-blur-md border ${accent} px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 text-xs sm:text-sm font-semibold whitespace-nowrap`}
      >
        <Icon className="w-4 h-4 shrink-0" />
        <span className="text-slate-100">{toast.msg}</span>
      </div>
    </div>
  );
}

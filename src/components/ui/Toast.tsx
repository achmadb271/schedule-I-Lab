import { useEffect, useState } from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

export function Toast() {
  const toast = useAppStore((s) => s.toast);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!toast) return;
    setVisible(true);
    const t = setTimeout(() => setVisible(false), 2400);
    return () => clearTimeout(t);
  }, [toast]);

  if (!toast) return null;

  const Icon =
    toast.type === 'warning' ? AlertTriangle : toast.type === 'info' ? Info : CheckCircle2;

  const iconColor =
    toast.type === 'warning'
      ? 'text-[var(--accent)]'
      : toast.type === 'info'
        ? 'text-[var(--info)]'
        : 'text-[var(--profit)]';

  return (
    <div
      className={`fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-[70] pointer-events-none transition-all duration-200 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div className="atlas-surface shadow-xl px-4 py-2.5 rounded-xl flex items-center gap-2.5 text-sm font-medium whitespace-nowrap">
        <Icon className={`w-4 h-4 shrink-0 ${iconColor}`} strokeWidth={2} />
        <span className="atlas-text">{toast.msg}</span>
      </div>
    </div>
  );
}

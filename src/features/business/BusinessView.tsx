import { Clock, Factory, Rocket, Shield } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { BusinessSubTabId } from '../../types';
import { DailyRoutinePanel, FactoryAndCalculatorsHub } from '../operations/OperationsView';
import { RoadmapView } from '../roadmap/RoadmapView';
import { RanksView } from './RanksView';

const BIZ_TABS: { id: BusinessSubTabId; label: string; icon: typeof Clock }[] = [
  { id: 'routine', label: 'Ritual 4:00 AM', icon: Clock },
  { id: 'factory', label: 'Pabrik & Kalkulator', icon: Factory },
  { id: 'ranks', label: 'Rank & Unlocks', icon: Shield },
  { id: 'roadmap', label: 'Roadmap & Trik', icon: Rocket },
];

export function BusinessView() {
  const businessSubTab = useAppStore((s) => s.businessSubTab);
  const setBusinessSubTab = useAppStore((s) => s.setBusinessSubTab);

  return (
    <section className="space-y-4 animate-fade">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {BIZ_TABS.map((t) => {
          const Icon = t.icon;
          const active = businessSubTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setBusinessSubTab(t.id)}
              className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition border flex items-center gap-1.5 ${
                active
                  ? 'accent-pill-active'
                  : 'bg-[#0e1420] text-slate-300 border-[#1d293d] hover:border-slate-500'
              }`}
            >
              <Icon className="w-4 h-4" /> {t.label}
            </button>
          );
        })}
      </div>

      {businessSubTab === 'routine' && <DailyRoutinePanel />}
      {businessSubTab === 'factory' && <FactoryAndCalculatorsHub />}
      {businessSubTab === 'ranks' && <RanksView />}
      {businessSubTab === 'roadmap' && <RoadmapView />}
    </section>
  );
}

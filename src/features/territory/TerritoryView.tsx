import { Handshake, Map as MapIcon, Skull } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import type { TerritorySubTabId } from '../../types';
import { MapView } from '../map/MapView';
import { DealersView } from '../dealers/DealersView';
import { CartelView } from './CartelView';

const TERRITORY_TABS: { id: TerritorySubTabId; label: string; icon: typeof MapIcon }[] = [
  { id: 'map', label: 'Peta Hyland Point', icon: MapIcon },
  { id: 'dealers', label: 'Dealer & 56 NPC', icon: Handshake },
  { id: 'cartel', label: 'Cartel Benzies', icon: Skull },
];

export function TerritoryView() {
  const territorySubTab = useAppStore((s) => s.territorySubTab);
  const setTerritorySubTab = useAppStore((s) => s.setTerritorySubTab);

  return (
    <section className="space-y-4 animate-fade">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {TERRITORY_TABS.map((t) => {
          const Icon = t.icon;
          const active = territorySubTab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTerritorySubTab(t.id)}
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

      {territorySubTab === 'map' && <MapView />}
      {territorySubTab === 'dealers' && <DealersView />}
      {territorySubTab === 'cartel' && <CartelView />}
    </section>
  );
}

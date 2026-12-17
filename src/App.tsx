import { AppShell } from './components/layout/AppShell';
import { AssetManagerModal } from './components/modals/AssetManagerModal';
import { CommandPalette } from './components/modals/CommandPalette';
import { ProfileBackupModal } from './components/modals/ProfileBackupModal';
import { WikiInfoboxModal } from './components/modals/WikiInfoboxModal';
import { Toast } from './components/ui/Toast';
import { DealersView } from './features/dealers/DealersView';
import { LabView } from './features/lab/LabView';
import { MapView } from './features/map/MapView';
import { OperationsView } from './features/operations/OperationsView';
import { RecipesView } from './features/recipes/RecipesView';
import { RoadmapView } from './features/roadmap/RoadmapView';
import { WikiView } from './features/wiki/WikiView';
import { useAppStore } from './store/useAppStore';

export function App() {
  const activeTab = useAppStore((s) => s.activeTab);

  return (
    <>
      <AppShell>
        {activeTab === 'lab' && <LabView />}
        {activeTab === 'recipes' && <RecipesView />}
        {activeTab === 'map' && <MapView />}
        {activeTab === 'wiki' && <WikiView />}
        {activeTab === 'dealers' && <DealersView />}
        {activeTab === 'operations' && <OperationsView />}
        {activeTab === 'roadmap' && <RoadmapView />}
      </AppShell>

      <CommandPalette />
      <WikiInfoboxModal />
      <AssetManagerModal />
      <ProfileBackupModal />
      <Toast />
    </>
  );
}

export default App;

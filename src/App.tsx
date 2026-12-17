import { AppShell } from './components/layout/AppShell';
import { AssetManagerModal } from './components/modals/AssetManagerModal';
import { CommandPalette } from './components/modals/CommandPalette';
import { ProfileBackupModal } from './components/modals/ProfileBackupModal';
import { WikiInfoboxModal } from './components/modals/WikiInfoboxModal';
import { Toast } from './components/ui/Toast';
import { BusinessView } from './features/business/BusinessView';
import { HomeView } from './features/home/HomeView';
import { LabView } from './features/lab/LabView';
import { TerritoryView } from './features/territory/TerritoryView';
import { WikiView } from './features/wiki/WikiView';
import { useAppStore } from './store/useAppStore';

export function App() {
  const activeTab = useAppStore((s) => s.activeTab);

  return (
    <>
      <AppShell>
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'lab' && <LabView />}
        {activeTab === 'territory' && <TerritoryView />}
        {activeTab === 'business' && <BusinessView />}
        {activeTab === 'wiki' && <WikiView />}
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

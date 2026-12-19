import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { TopHeader } from './components/layout/TopHeader';
import { CommandPalette } from './components/modals/CommandPalette';
import { SettingsModal } from './components/modals/SettingsModal';
import { Toast } from './components/ui/Toast';
import { AtlasArticlePage } from './features/atlas/AtlasArticlePage';
import { AtlasHomePage } from './features/atlas/AtlasHomePage';
import { AtlasLayout } from './features/atlas/AtlasLayout';
import { AtlasSectionPage } from './features/atlas/AtlasSectionPage';
import { PlayDailyPage } from './features/play/PlayDailyPage';
import { PlayDealsPage } from './features/play/PlayDealsPage';
import { PlayLabPage } from './features/play/PlayLabPage';
import { PlayLayout } from './features/play/PlayLayout';
import { PlayMapPage } from './features/play/PlayMapPage';
import { PlayOpsPage } from './features/play/PlayOpsPage';

export function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col atlas-canvas">
        <TopHeader />

        <div className="flex-1 flex flex-col min-w-0">
          <Routes>
            <Route path="/" element={<Navigate to="/atlas" replace />} />

            {/* ATLAS MODE: Editorial Wiki & Game Information */}
            <Route path="/atlas" element={<AtlasLayout />}>
              <Route index element={<AtlasHomePage />} />
              <Route path="section/:sectionId" element={<AtlasSectionPage />} />
              <Route path=":category/:slug" element={<AtlasArticlePage />} />
            </Route>

            {/* PLAY MODE: Active In-Game Companion */}
            <Route path="/play" element={<PlayLayout />}>
              <Route index element={<Navigate to="/play/lab" replace />} />
              <Route path="lab" element={<PlayLabPage />} />
              <Route path="deals" element={<PlayDealsPage />} />
              <Route path="map" element={<PlayMapPage />} />
              <Route path="daily" element={<PlayDailyPage />} />
              <Route path="ops" element={<PlayOpsPage />} />
            </Route>

            <Route path="*" element={<Navigate to="/atlas" replace />} />
          </Routes>
        </div>

        <CommandPalette />
        <SettingsModal />
        <Toast />
      </div>
    </BrowserRouter>
  );
}

export default App;

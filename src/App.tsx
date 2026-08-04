import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { DashboardView } from './views/DashboardView';
import { CurriculumView } from './views/CurriculumView';
import { SessionGuideView } from './views/SessionGuideView';
import { ProgressView } from './views/ProgressView';
import { HardwareSetupView } from './views/HardwareSetupView';
import { ProfileView } from './views/ProfileView';

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppShell />}>
          <Route index element={<DashboardView />} />
          <Route path="curriculum" element={<CurriculumView />} />
          <Route path="session/:sessionId" element={<SessionGuideView />} />
          <Route path="progress" element={<ProgressView />} />
          <Route path="hardware" element={<HardwareSetupView />} />
          <Route path="profile" element={<ProfileView />} />
          <Route path="*" element={<DashboardView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;

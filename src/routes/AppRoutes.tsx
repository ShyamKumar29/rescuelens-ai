import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppLayout } from '../components/Layout/AppLayout';

import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { LiveMapPage } from '../pages/LiveMap/LiveMapPage';
import { IncidentsPage } from '../pages/Incidents/IncidentsPage';
import { AICommanderPage } from '../pages/AICommander/AICommanderPage';
import { SimulationPage } from '../pages/Simulation/SimulationPage';
import { SheltersPage } from '../pages/Shelters/SheltersPage';
import { ResourcesPage } from '../pages/Resources/ResourcesPage';
import { AnalyticsPage } from '../pages/Analytics/AnalyticsPage';
import { SettingsPage } from '../pages/Settings/SettingsPage';

export const AppRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<DashboardPage />} />
          <Route path="live-map" element={<LiveMapPage />} />
          <Route path="incidents" element={<IncidentsPage />} />
          <Route path="ai-commander" element={<AICommanderPage />} />
          <Route path="simulation" element={<SimulationPage />} />
          <Route path="shelters" element={<SheltersPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

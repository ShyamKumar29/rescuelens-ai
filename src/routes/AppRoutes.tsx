import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { AppLayout } from '../components/Layout/AppLayout';

import { DashboardPage } from '../pages/Dashboard/DashboardPage';
import { CitizenDashboardPage } from '../pages/CitizenDashboard/CitizenDashboardPage';
import { LiveMapPage } from '../pages/LiveMap/LiveMapPage';
import { CaseManagementPage } from '../pages/CaseManagement/CaseManagementPage';
import { AICommanderPage } from '../pages/AICommander/AICommanderPage';
import { SimulationPage } from '../pages/Simulation/SimulationPage';
import { OperationalAssetsPage } from '../pages/OperationalAssets';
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
          <Route path="citizen-dashboard" element={<CitizenDashboardPage />} />
          <Route path="live-map" element={<LiveMapPage />} />
          <Route path="case-management" element={<CaseManagementPage />} />
          <Route path="incidents" element={<Navigate to="/case-management" replace />} />
          <Route path="ai-commander" element={<AICommanderPage />} />
          <Route path="simulation" element={<SimulationPage />} />
          <Route path="operational-assets" element={<OperationalAssetsPage />} />
          <Route path="resources" element={<ResourcesPage />} />
          <Route path="analytics" element={<AnalyticsPage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </AnimatePresence>
  );
};

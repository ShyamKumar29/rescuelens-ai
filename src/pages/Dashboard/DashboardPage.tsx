import React from 'react';
import { DashboardHeader } from './components/DashboardHeader';
import { KeyMetricsSection } from './components/KeyMetricsSection';
import { AnalyticsSection } from './components/AnalyticsSection';
import { WeatherSummarySection } from './components/WeatherSummarySection';
import { LiveIncidentTable } from './components/LiveIncidentTable';
import { AICommanderCard } from './components/AICommanderCard';

export const DashboardPage: React.FC = () => {
  return (
    <div className="w-full max-w-[1920px] mx-auto flex flex-col gap-8 select-none">
      {/* Page Header */}
      <DashboardHeader />

      {/* Main EOC Grid: Left/Center Sections (~75% width) and Right Panel (~25% width) */}
      <div className="w-full flex flex-col xl:flex-row gap-8 items-start">
        {/* Left Operational Column (75% on Desktop) */}
        <div className="w-full xl:w-[75%] flex flex-col gap-8 min-w-0">
          {/* Section 1: Key Metrics */}
          <KeyMetricsSection />

          {/* Section 2: Analytics */}
          <AnalyticsSection />

          {/* Section 3: Weather Summary */}
          <WeatherSummarySection />

          {/* Section 4: Live Incident Table */}
          <LiveIncidentTable />
        </div>

        {/* Right Panel: AI Commander Placeholder (25% on Desktop) */}
        <div className="w-full xl:w-[25%] xl:sticky xl:top-[112px] h-fit shrink-0">
          <AICommanderCard />
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

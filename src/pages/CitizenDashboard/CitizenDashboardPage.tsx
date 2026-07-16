import React from 'react';
import { CitizenDashboardHeader } from './components/CitizenDashboardHeader';
import { CitizenTopSummaryCards } from './components/CitizenTopSummaryCards';
import { ReportEmergencyCard } from './components/ReportEmergencyCard';
import { CitizenSafetyResources } from './components/CitizenSafetyResources';

export const CitizenDashboardPage: React.FC = () => {
  return (
    <div className="w-full max-w-[1920px] mx-auto flex flex-col gap-6 select-none pb-12">
      {/* Page Header */}
      <CitizenDashboardHeader />

      {/* Top Summary Cards (Risk, Shelter, Alert, Contacts) */}
      <CitizenTopSummaryCards />

      {/* Prominent Main Action: Report Emergency Multi-Step Workflow */}
      <ReportEmergencyCard />

      {/* Secondary Section: Safety Resources & Reassuring Guides */}
      <CitizenSafetyResources />
    </div>
  );
};
export default CitizenDashboardPage;

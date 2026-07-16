import React, { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import type { AICommanderIncidentData } from './types';
import { AICommanderHeader } from './components/AICommanderHeader';
import { ExecutiveSummaryCard } from './components/ExecutiveSummaryCard';
import { IncidentOverview } from './components/IncidentOverview';
import { AIWorkspacePanel } from './components/AIWorkspacePanel';
import { StickyActionBar } from './components/StickyActionBar';
import { REUSABLE_SIMULATION_INCIDENT } from './mockSimulationData';

const DEFAULT_MOCK_INCIDENT: AICommanderIncidentData = REUSABLE_SIMULATION_INCIDENT;

export const AICommanderPage: React.FC = () => {
  const location = useLocation();

  // Inspect React Router navigation state passed from Mission Control or other pages
  const incidentData: AICommanderIncidentData = useMemo(() => {
    const state = location.state as {
      selectedIncident?: {
        id?: string;
        type?: string;
        title?: string;
        locationName?: string;
        regionBlock?: string;
        risk?: 'Critical' | 'High' | 'Moderate' | 'Low';
        aiVerification?: number;
      } | null;
      focusedBlock?: string | null;
    } | null;

    if (state?.selectedIncident) {
      const inc = state.selectedIncident;
      const typeStr = inc.type
        ? inc.type.charAt(0).toUpperCase() + inc.type.slice(1).replace('-', ' ')
        : 'Disaster';
      const riskStr = inc.risk || 'High';
      const threatNum =
        riskStr === 'Critical' ? 94 : riskStr === 'High' ? 82 : riskStr === 'Moderate' ? 64 : 42;

      return {
        ...DEFAULT_MOCK_INCIDENT,
        id: inc.id || 'inc-custom-01',
        type: typeStr,
        title: inc.title || `${typeStr} Incident`,
        location: inc.locationName || inc.regionBlock || state.focusedBlock || 'Operational Block',
        threatScore: threatNum,
        threatLevel: riskStr,
        confidence: inc.aiVerification || 96,
        affectedPopulation: 12430,
        status: 'Verified',
        lastUpdated: 'Just now',
        aiProcessingStatus: 'Completed',
        overviewText: `Synthesized AI telemetry confirms escalating ${typeStr.toLowerCase()} conditions across ${
          inc.locationName || inc.regionBlock || state.focusedBlock || 'the sector'
        }. Multi-layered sensor triangulation indicates high probability of localized disruption requiring immediate tactical coordination and resource staging.`,
      };
    } else if (state?.focusedBlock) {
      return {
        ...DEFAULT_MOCK_INCIDENT,
        location: state.focusedBlock,
        overviewText: `Heavy rainfall and localized pressure have elevated operational risk across ${state.focusedBlock}. Satellite SAR scans and verified drone telemetry confirm active risk vectors along surrounding sector perimeters.`,
      };
    }

    return DEFAULT_MOCK_INCIDENT;
  }, [location.state]);

  return (
    <div className="w-full min-h-[calc(100vh-80px)] bg-[#F8FAFC] pb-16 pt-6 px-4 sm:px-6 lg:px-8 flex flex-col select-none">
      <div className="w-full max-w-[1600px] mx-auto flex-1 flex flex-col">
        {/* Page Header Component */}
        <AICommanderHeader incident={incidentData} />

        {/* 65% / 35% Main Content & Right Panel Grid Layout with Plenty of Whitespace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 items-start">
          {/* Left Column (65% width equivalent -> 8 of 12 columns on large screens) */}
          <div className="lg:col-span-8 flex flex-col justify-start">
            <ExecutiveSummaryCard incident={incidentData} />
            <IncidentOverview incident={incidentData} />
          </div>

          {/* Right Column (35% width equivalent -> 4 of 12 columns on large screens) */}
          <div className="lg:col-span-4 h-full flex flex-col">
            <AIWorkspacePanel />
          </div>
        </div>

        {/* Clean White Sticky Action Bar */}
        <StickyActionBar incident={incidentData} />
      </div>
    </div>
  );
};

export default AICommanderPage;

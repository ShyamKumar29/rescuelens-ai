import React, { useState, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { AICommanderIncidentData } from './types';
import { AICommanderHeader } from './components/AICommanderHeader';
import { ExecutiveSummaryCard } from './components/ExecutiveSummaryCard';
import { IncidentOverview } from './components/IncidentOverview';
import { AIWorkspacePanel } from './components/AIWorkspacePanel';
import { StickyActionBar } from './components/StickyActionBar';
import { ConfidenceDrawer } from './components/ConfidenceDrawer';
import { EvidenceGrid } from './components/EvidenceGrid';
import { ReasoningTimeline } from './components/ReasoningTimeline';
import { PredictionEngine } from './components/PredictionEngine';
import { RecommendationPanel } from './components/RecommendationPanel';
import { REUSABLE_SIMULATION_INCIDENT } from './mockSimulationData';

const DEFAULT_MOCK_INCIDENT: AICommanderIncidentData = REUSABLE_SIMULATION_INCIDENT;

export const AICommanderPage: React.FC = () => {
  const location = useLocation();
  const [isConfidenceDrawerOpen, setIsConfidenceDrawerOpen] = useState<boolean>(false);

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
        <AICommanderHeader
          incident={incidentData}
          onOpenConfidenceDrawer={() => setIsConfidenceDrawerOpen(true)}
        />

        {/* Top Layer: Executive Summary & Incident Overview (Left 7 cols) alongside AI Assistant Copilot (Right 5 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start w-full">
          {/* Left Column Stack (7 of 12 columns on desktop) */}
          <div className="lg:col-span-7 w-full space-y-6 flex flex-col justify-start">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="w-full"
            >
              <ExecutiveSummaryCard incident={incidentData} />
            </motion.div>

            {/* Incident Overview sitting directly below Executive Summary with compressed spacing */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.3, delay: 0.05, ease: 'easeOut' }}
              className="w-full"
            >
              <IncidentOverview incident={incidentData} />
            </motion.div>
          </div>

          {/* AI Assistant Copilot (5 of 12 columns on desktop, starting at exact same vertical top mt-0) */}
          <div className="lg:col-span-5 w-full">
            <AIWorkspacePanel />
          </div>
        </div>

        {/* Unified & Centered Investigation Grid Below Top Balanced Section */}
        <div className="w-full space-y-8 mt-8">

          {/* Phase 4B Explainable AI (XAI) Investigation Sections - Centered, Full-Width within Grid */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
            className="w-full"
          >
            <EvidenceGrid incident={incidentData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: 0.15, ease: 'easeOut' }}
            className="w-full"
          >
            <ReasoningTimeline incident={incidentData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
            className="w-full"
          >
            <PredictionEngine incident={incidentData} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.3, delay: 0.25, ease: 'easeOut' }}
            className="w-full"
          >
            <RecommendationPanel incident={incidentData} />
          </motion.div>
        </div>

        {/* Clean White Sticky Action Bar */}
        <StickyActionBar incident={incidentData} />

        {/* Floating AI Confidence Analysis Drawer */}
        <ConfidenceDrawer
          isOpen={isConfidenceDrawerOpen}
          onClose={() => setIsConfidenceDrawerOpen(false)}
          incident={incidentData}
        />
      </div>
    </div>
  );
};

export default AICommanderPage;

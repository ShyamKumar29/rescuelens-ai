import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Radio, Download, Truck } from 'lucide-react';
import type { AICommanderIncidentData, CommandActionType, SimulationToastData } from '../types';
import { REUSABLE_SIMULATION_INCIDENT } from '../mockSimulationData';
import { IncidentContext } from './IncidentContext';
import { LoadingButton } from './LoadingButton';
import { SimulationToast } from './SimulationToast';
import { AlertDrawer } from './AlertDrawer';
import { DispatchDialog } from './DispatchDialog';
import { generateAndDownloadIncidentPDF } from './PDFGenerator';

interface StickyActionBarProps {
  incident?: AICommanderIncidentData;
}

export const StickyActionBar: React.FC<StickyActionBarProps> = ({
  incident = REUSABLE_SIMULATION_INCIDENT,
}) => {
  const [activeLoading, setActiveLoading] = useState<CommandActionType | null>(null);
  const [activeToast, setActiveToast] = useState<SimulationToastData | null>(null);
  const [isAlertDrawerOpen, setIsAlertDrawerOpen] = useState<boolean>(false);
  const [isDispatchDialogOpen, setIsDispatchDialogOpen] = useState<boolean>(false);
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

      // Animate into view as the user reaches ~65–70% of the page
      if (progress >= 0.65 || scrollTop >= 450) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleTriggerCommand = (action: CommandActionType) => {
    setActiveLoading(action);

    setTimeout(() => {
      setActiveLoading(null);

      switch (action) {
        case 'Generate Report':
          // Automatically generate and download PDF without large modal or popup
          generateAndDownloadIncidentPDF(incident);
          setActiveToast({
            id: `toast-${Date.now()}`,
            title: '✓ Incident Report Generated',
            subtitle: 'Simulation Mode',
            description: `${incident.type} Incident Report downloaded successfully.`,
            type: 'success',
          });
          break;

        case 'Generate Public Alert':
          // Open small right slide-over drawer
          setIsAlertDrawerOpen(true);
          break;

        case 'Export Incident':
          // Automatically download JSON package without large modal or popup
          downloadExportPackageJSON(incident);
          setActiveToast({
            id: `toast-${Date.now()}`,
            title: '✓ Incident Package Exported',
            subtitle: 'Simulation Mode',
            description: 'Incident package downloaded directly as JSON.',
            type: 'info',
          });
          break;

        case 'Dispatch Resources':
          // Open compact confirmation dialog
          setIsDispatchDialogOpen(true);
          break;
      }
    }, 2000);
  };

  const downloadExportPackageJSON = (inc: AICommanderIncidentData) => {
    const exportData = {
      metadata: {
        exportedAt: new Date().toISOString(),
        system: 'RescueLens AI EOC Command Node v4.2',
        mode: 'SIMULATION_MODE_ONLY',
        disclaimer: 'No real emergency systems were contacted. No real alerts or resources were delivered.',
      },
      incidentSummary: {
        id: inc.id,
        type: inc.type,
        title: inc.title,
        location: inc.location,
        threatScore: inc.threatScore,
        threatLevel: inc.threatLevel,
        confidence: `${inc.confidence}%`,
        affectedPopulation: inc.affectedPopulation,
        status: inc.status,
        recommendedTeam: inc.recommendedTeam,
        nearestShelter: inc.nearestShelter,
        estimatedArrival: inc.estimatedArrival,
        lastUpdated: inc.lastUpdated,
      },
      telemetry: {
        monitoredSensors: inc.telemetryCount || 42,
        aiProcessingStatus: inc.aiProcessingStatus,
        synthesisText: inc.overviewText,
      },
      weatherSnapshot: inc.weatherSnapshot,
      satelliteMetadata: inc.satelliteMetadata,
    };

    const jsonString = JSON.stringify(exportData, null, 2);
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `RescueLens_Incident_Package_${inc.id}_${inc.location.replace(/\s+/g, '_')}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="sticky bottom-4 z-30 mt-8 select-none">
      {/* Small Minimal Top-Right Auto-Dismiss Toast */}
      <SimulationToast toast={activeToast} onClose={() => setActiveToast(null)} />

      {/* Clean White Sticky Action Bar with Scroll-Triggered Visibility */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: '100%', opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="w-full bg-white text-[#111827] rounded-[20px] border border-[#E5E7EB] p-4 sm:p-5 shadow-[0_8px_30px_rgba(0,0,0,0.08)] flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4"
          >
            {/* Left Side: Compact Incident Context Badges */}
            <div className="w-full xl:w-auto overflow-x-auto pb-1 xl:pb-0">
              <IncidentContext incident={incident} />
            </div>

            {/* Right Side: Action Buttons with lightweight independent loading behavior */}
            <div className="grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-2.5 w-full xl:w-auto shrink-0">
              <LoadingButton
                onClick={() => handleTriggerCommand('Generate Report')}
                isLoading={activeLoading === 'Generate Report'}
                isDisabled={false}
                icon={<FileText className="w-4 h-4 text-blue-600 shrink-0" />}
                label="Generate Report"
                loadingLabel="Generating Report..."
                variant="secondary"
              />

              <LoadingButton
                onClick={() => handleTriggerCommand('Generate Public Alert')}
                isLoading={activeLoading === 'Generate Public Alert'}
                isDisabled={false}
                icon={<Radio className="w-4 h-4 text-amber-600 shrink-0" />}
                label="Generate Public Alert"
                loadingLabel="Preparing Alert..."
                variant="secondary"
              />

              <LoadingButton
                onClick={() => handleTriggerCommand('Export Incident')}
                isLoading={activeLoading === 'Export Incident'}
                isDisabled={false}
                icon={<Download className="w-4 h-4 text-purple-600 shrink-0" />}
                label="Export Incident"
                loadingLabel="Exporting..."
                variant="secondary"
              />

              <LoadingButton
                onClick={() => handleTriggerCommand('Dispatch Resources')}
                isLoading={activeLoading === 'Dispatch Resources'}
                isDisabled={false}
                icon={<Truck className="w-4 h-4 text-white shrink-0" />}
                label="Dispatch Resources"
                loadingLabel="Dispatching..."
                variant="primary"
                className="col-span-2 sm:col-span-1"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Lightweight Drawers and Dialogs */}
      <AlertDrawer
        isOpen={isAlertDrawerOpen}
        onClose={() => setIsAlertDrawerOpen(false)}
        incident={incident}
      />

      <DispatchDialog
        isOpen={isDispatchDialogOpen}
        onClose={() => setIsDispatchDialogOpen(false)}
        incident={incident}
      />
    </div>
  );
};

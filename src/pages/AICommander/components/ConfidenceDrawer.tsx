import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShieldCheck,
  Satellite,
  CloudRain,
  Activity,
  Users,
  Database,
  ShieldAlert,
  Info,
} from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { REUSABLE_SIMULATION_INCIDENT } from '../mockSimulationData';

interface ConfidenceDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  incident?: AICommanderIncidentData;
}

export const ConfidenceDrawer: React.FC<ConfidenceDrawerProps> = ({
  isOpen,
  onClose,
  incident = REUSABLE_SIMULATION_INCIDENT,
}) => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const confidenceData = incident.confidenceAnalysis || REUSABLE_SIMULATION_INCIDENT.confidenceAnalysis!;
  const { overallConfidence, weights } = confidenceData;

  const getSourceIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Satellite':
        return <Satellite className="w-4 h-4 text-purple-600" />;
      case 'CloudRain':
        return <CloudRain className="w-4 h-4 text-blue-600" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-emerald-600" />;
      case 'Users':
        return <Users className="w-4 h-4 text-amber-600" />;
      case 'Database':
        return <Database className="w-4 h-4 text-cyan-600" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-4 h-4 text-red-600" />;
      default:
        return <Info className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop with slight blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/35 backdrop-blur-xs select-none"
          />

          {/* Slide-in Drawer from Left */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed top-0 left-0 bottom-0 z-50 w-full max-w-xl bg-white sm:rounded-r-[28px] shadow-[0_20px_50px_rgba(0,0,0,0.25)] border-r border-[#E5E7EB] flex flex-col overflow-hidden select-none"
          >
            {/* Drawer Header with Close Button */}
            <div className="p-6 sm:p-7 border-b border-[#F3F4F6] flex items-center justify-between bg-[#F8FAFC]">
              <div className="flex items-start gap-3.5">
                <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700 shrink-0 mt-0.5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block">
                    Explainable AI (XAI) Deep Dive
                  </span>
                  <h3 className="text-lg font-black text-[#111827] mt-0.5 tracking-tight font-mono">
                    AI Confidence Analysis
                  </h3>
                  <p className="text-xs text-[#6B7280] font-medium mt-1">
                    Understand how the AI reached a confidence score of {overallConfidence}%.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-2.5 rounded-2xl bg-white border border-[#E5E7EB] hover:bg-gray-100 text-[#374151] transition-all cursor-pointer shadow-2xs self-start"
                title="Close Drawer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Content Body (Reuse exact Confidence Analysis breakdown) */}
            <div className="flex-1 overflow-y-auto p-6 sm:p-7 space-y-6">
              {/* Overall Confidence Banner */}
              <div className="p-4 sm:p-5 rounded-2xl bg-[#111827] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center gap-3">
                  <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                  <span className="text-xs sm:text-sm font-bold text-gray-200 font-mono">
                    Multi-Vector Telemetry Triangulation
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-gray-300 font-mono self-end sm:self-center">
                  <span>Overall Confidence:</span>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-white font-black text-base">
                    {overallConfidence}%
                  </span>
                </div>
              </div>

              {/* Contribution Weights Breakdown */}
              <div className="space-y-4 pt-1">
                <span className="text-xs font-black uppercase tracking-wider text-[#374151] font-mono block">
                  Telemetry Contribution Weights
                </span>

                <div className="space-y-3.5">
                  {weights.map((item, index) => {
                    const isHovered = hoveredIndex === index;

                    return (
                      <div
                        key={item.sourceName}
                        onMouseEnter={() => setHoveredIndex(index)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        className="relative p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB]/80 hover:border-purple-300 hover:bg-purple-50/30 transition-all duration-200"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-3">
                          <div className="flex items-center gap-3">
                            <div className="p-2 rounded-xl bg-white shadow-2xs border border-[#E5E7EB] shrink-0">
                              {getSourceIcon(item.iconName)}
                            </div>
                            <div>
                              <span className="text-xs font-black text-[#111827] font-mono block">
                                {item.sourceName}
                              </span>
                              <span className="text-[11px] text-[#6B7280] font-medium block mt-0.5">
                                {item.explanation}
                              </span>
                            </div>
                          </div>

                          <span className="text-xs font-black text-[#111827] font-mono self-end sm:self-center px-2 py-1 rounded-lg bg-white border border-[#E5E7EB]">
                            {item.weightPercent}%
                          </span>
                        </div>

                        {/* Animated Horizontal Progress Bar */}
                        <div className="w-full h-2 rounded-full bg-gray-200/80 overflow-hidden relative">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${item.weightPercent}%` }}
                            transition={{ duration: 0.7, delay: index * 0.08, ease: 'easeOut' }}
                            className={`h-full rounded-full transition-colors ${
                              isHovered
                                ? 'bg-gradient-to-r from-purple-600 to-indigo-600'
                                : index === 0
                                ? 'bg-purple-600'
                                : index === 1
                                ? 'bg-blue-600'
                                : index === 2
                                ? 'bg-emerald-600'
                                : index === 3
                                ? 'bg-amber-500'
                                : index === 4
                                ? 'bg-cyan-600'
                                : 'bg-red-500'
                            }`}
                          />
                        </div>

                        {/* Hover Tooltip explaining contribution */}
                        <AnimatePresence>
                          {isHovered && (
                            <motion.div
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 6 }}
                              transition={{ duration: 0.18 }}
                              className="mt-3 p-2.5 rounded-xl bg-[#111827] text-white text-[11px] font-medium shadow-md border border-gray-700 flex items-center gap-2"
                            >
                              <Info className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                              <span>{item.tooltipText}</span>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Supporting Telemetry Summary */}
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2 text-xs font-medium text-emerald-950">
                <div className="flex items-center gap-2 font-black uppercase text-[11px] font-mono text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Supporting Telemetry Verification</span>
                </div>
                <p className="leading-relaxed text-emerald-900">
                  Multi-layer consensus confirmed across 42 active stream gauges, GOES-R multi-spectral radiometer passes, and 18 triangulated citizen SOS beacons. Zero hallucination or unverified predictive extrapolation.
                </p>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

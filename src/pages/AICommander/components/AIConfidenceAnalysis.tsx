import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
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

interface AIConfidenceAnalysisProps {
  incident?: AICommanderIncidentData;
}

export const AIConfidenceAnalysis: React.FC<AIConfidenceAnalysisProps> = ({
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
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] select-none mt-6 space-y-6"
    >
      {/* Card Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F3F4F6]">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-purple-50 border border-purple-100 text-purple-700 shrink-0 mt-0.5">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block">
              Explainable AI (XAI) Section 1
            </span>
            <h3 className="text-lg font-black text-[#111827] mt-0.5 tracking-tight font-mono">
              AI Confidence Analysis
            </h3>
            <p className="text-xs text-[#6B7280] font-medium mt-1">
              Understand how the AI reached a confidence score of {overallConfidence}%.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#111827] text-white shadow-sm shrink-0">
          <span className="text-[10px] font-bold uppercase text-gray-400 font-mono">
            Overall Confidence
          </span>
          <span className="text-base font-black text-emerald-400 font-mono">
            {overallConfidence}%
          </span>
        </div>
      </div>

      {/* Contribution Weights List */}
      <div className="space-y-4 pt-1">
        <span className="text-xs font-black uppercase tracking-wider text-[#374151] font-mono block">
          Contribution Weights by Telemetry Source
        </span>

        <div className="space-y-3">
          {weights.map((item, index) => {
            const isHovered = hoveredIndex === index;

            return (
              <div
                key={item.sourceName}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="relative p-3.5 sm:p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB]/80 hover:border-purple-300 hover:bg-purple-50/30 transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2.5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white shadow-2xs border border-[#E5E7EB] shrink-0">
                      {getSourceIcon(item.iconName)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-[#111827] font-mono">
                          {item.sourceName}
                        </span>
                        <span className="text-[11px] text-[#6B7280] hidden md:inline-block font-medium">
                          — {item.explanation}
                        </span>
                      </div>
                      <span className="text-[11px] text-[#6B7280] md:hidden font-medium block mt-0.5">
                        {item.explanation}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 self-end sm:self-center">
                    <span className="text-xs font-black text-[#111827] font-mono">
                      {item.weightPercent}%
                    </span>
                  </div>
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
                      className="absolute left-4 sm:left-12 -bottom-10 z-20 px-3.5 py-2 rounded-xl bg-[#111827] text-white text-[11px] font-medium shadow-xl border border-gray-700 pointer-events-none max-w-sm sm:max-w-md flex items-center gap-2"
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

      {/* Bottom Overall Confidence Banner */}
      <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shrink-0" />
          <span className="text-xs sm:text-sm font-bold text-emerald-950">
            Multi-layer consensus reached with high triangulation reliability across all 6 telemetry vectors.
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 font-mono self-end sm:self-center">
          <span>Overall Confidence:</span>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black">
            {overallConfidence}%
          </span>
        </div>
      </div>
    </motion.div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, FileText, Bot, Cpu } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';

interface IncidentOverviewProps {
  incident: AICommanderIncidentData;
}

export const IncidentOverview: React.FC<IncidentOverviewProps> = ({ incident }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-5 sm:p-6 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] mt-0 select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-3.5 border-b border-[#F3F4F6]">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#111827] text-white flex items-center justify-center border border-[#374151] shrink-0">
            <FileText className="w-4.5 h-4.5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm sm:text-base font-black text-[#111827] uppercase tracking-tight font-mono">
                Incident Overview & Neural Synthesis
              </h2>
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
            </div>
            <p className="text-xs text-[#6B7280] font-medium mt-0.5">
              Real-time AI situational assessment synthesized across 42 EOC sensors & satellite arrays
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-mono font-bold px-2.5 py-1 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#374151]">
          <Bot className="w-3.5 h-3.5 text-emerald-600" />
          <span>Explainable AI Model v4.2</span>
        </div>
      </div>

      {/* AI Generated Overview Paragraph Container */}
      <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB]/80 relative overflow-hidden group">
        {/* Decorative background neural gradient accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-emerald-500/5 to-blue-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-700 font-mono">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
            <span>AI Situational Synthesis</span>
          </span>
          <span className="text-[11px] text-[#6B7280] font-mono font-semibold">
            Confidence: {incident.confidence}% &bull; Updated: {incident.lastUpdated}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-[#111827] font-medium leading-relaxed tracking-normal">
          {incident.overviewText}
        </p>

        {/* Neural Reasoning Metadata Footer */}
        <div className="mt-3.5 pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-3 text-xs text-[#6B7280]">
          <div className="flex items-center gap-2 font-mono">
            <Cpu className="w-3.5 h-3.5 text-blue-600 shrink-0" />
            <span>Primary Sources: GOES-R Satellite, USGS Stream gauges, Citizen Geotag Verification</span>
          </div>
          <span className="font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-md border border-emerald-200">
            Explainable AI Verified
          </span>
        </div>
      </div>
    </motion.div>
  );
};

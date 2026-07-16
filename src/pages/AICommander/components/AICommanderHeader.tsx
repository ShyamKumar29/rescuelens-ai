import React from 'react';
import { motion } from 'framer-motion';
import { Brain, CheckCircle2, ShieldCheck, Clock, MapPin } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';

interface AICommanderHeaderProps {
  incident: AICommanderIncidentData;
  onOpenConfidenceDrawer?: () => void;
}

export const AICommanderHeader: React.FC<AICommanderHeaderProps> = ({ incident, onOpenConfidenceDrawer }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] mb-8 select-none"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {/* Left Section: Title & Subtitle */}
        <div className="flex items-start gap-4 max-w-2xl">
          <div className="w-12 h-12 rounded-2xl bg-[#111827] text-white flex items-center justify-center shadow-lg shrink-0 border border-[#374151]">
            <Brain className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-xl sm:text-2xl font-black text-[#111827] tracking-tight font-mono">
                AI Incident Commander
              </h1>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span>Neural Engine v4.2</span>
              </span>
            </div>
            <p className="mt-1.5 text-xs sm:text-sm text-[#6B7280] font-medium leading-relaxed">
              AI-powered disaster analysis, explainable intelligence, prediction, and decision support.
            </p>
          </div>
        </div>

        {/* Right Section: Telemetry & Incident Badges */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 self-start lg:self-center border-t lg:border-t-0 pt-4 lg:pt-0 border-[#F3F4F6] w-full lg:w-auto">
          {/* Current Incident Badge */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB]">
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                Current Incident
              </span>
              <div className="flex items-center gap-1.5 text-xs font-black text-[#111827] mt-0.5">
                <span className="text-[#EF4444] font-mono">{incident.type}</span>
                <span className="text-gray-300">&bull;</span>
                <span className="flex items-center gap-1 text-[#374151]">
                  <MapPin className="w-3 h-3 text-gray-400" />
                  <span>{incident.location}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50/80 border border-emerald-200/80">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                Status
              </span>
              <span className="text-xs font-black text-emerald-950 font-mono mt-0.5">
                {incident.status}
              </span>
            </div>
          </div>

          {/* Confidence Score Badge */}
          <div
            onClick={onOpenConfidenceDrawer}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#111827] text-white shadow-xs cursor-pointer hover:bg-gray-800 hover:scale-102 active:scale-98 transition-all select-none"
            title="Click to view full AI Confidence Analysis"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Confidence
              </span>
              <span className="text-xs font-black text-emerald-400 font-mono mt-0.5">
                {incident.confidence}%
              </span>
            </div>
          </div>

          {/* Last Updated Time Badge */}
          <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB]">
            <Clock className="w-4 h-4 text-blue-600 shrink-0" />
            <div className="flex flex-col text-left">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280]">
                Updated
              </span>
              <span className="text-xs font-bold text-[#111827] font-mono mt-0.5">
                {incident.lastUpdated}
              </span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

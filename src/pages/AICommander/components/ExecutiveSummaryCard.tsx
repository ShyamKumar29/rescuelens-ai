import React from 'react';
import { motion } from 'framer-motion';
import {
  ShieldAlert,
  MapPin,
  CheckCircle,
  Activity,
  Users,
  Clock,
  Cpu,
  TrendingUp,
  AlertOctagon,
} from 'lucide-react';
import type { AICommanderIncidentData } from '../types';

interface ExecutiveSummaryCardProps {
  incident: AICommanderIncidentData;
}

export const ExecutiveSummaryCard: React.FC<ExecutiveSummaryCardProps> = ({ incident }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] select-none"
    >
      {/* Title Header */}
      <div className="flex items-center justify-between pb-5 border-b border-[#F3F4F6]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center border border-red-100">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-black text-[#111827] uppercase tracking-tight font-mono">
              Executive Summary
            </h2>
            <p className="text-xs text-[#6B7280] font-medium">
              Verified operational telemetry & baseline incident metrics
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold uppercase tracking-wider">
          <Cpu className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>AI Processing: {incident.aiProcessingStatus}</span>
        </div>
      </div>

      {/* Grid of Key Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6">
        {/* Incident Type */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-1.5">
            <AlertOctagon className="w-3.5 h-3.5 text-red-500" />
            <span>Incident</span>
          </span>
          <span className="text-lg font-black text-[#EF4444] font-mono mt-2 truncate">
            {incident.type}
          </span>
        </div>

        {/* Location */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-blue-500" />
            <span>Location</span>
          </span>
          <span className="text-lg font-black text-[#111827] mt-2 truncate">
            {incident.location}
          </span>
        </div>

        {/* Threat Score */}
        <div className="p-4 rounded-2xl bg-[#111827] text-white border border-[#374151] flex flex-col justify-between shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 flex items-center justify-between">
            <span>Threat Score</span>
            <TrendingUp className="w-3.5 h-3.5 text-red-400 animate-bounce" />
          </span>
          <div className="flex items-baseline gap-2 mt-2">
            <span className="text-2xl font-black font-mono text-[#EF4444]">
              {incident.threatScore}
            </span>
            <span className="text-xs font-bold uppercase px-2 py-0.5 rounded bg-red-500/20 text-red-400 border border-red-500/30">
              {incident.threatLevel}
            </span>
          </div>
        </div>

        {/* Confidence */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-emerald-600" />
            <span>Confidence</span>
          </span>
          <span className="text-2xl font-black text-emerald-600 font-mono mt-2">
            {incident.confidence}%
          </span>
        </div>

        {/* Affected Population */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-1.5">
            <Users className="w-3.5 h-3.5 text-amber-500" />
            <span>Affected Population</span>
          </span>
          <span className="text-lg font-black text-[#111827] font-mono mt-2">
            {incident.affectedPopulation.toLocaleString()}
          </span>
        </div>

        {/* Incident Status */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-1.5">
            <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
            <span>Incident Status</span>
          </span>
          <span className="text-lg font-black text-emerald-700 font-mono mt-2 truncate">
            {incident.status}
          </span>
        </div>

        {/* Last Updated */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-500" />
            <span>Last Updated</span>
          </span>
          <span className="text-sm font-bold text-[#111827] font-mono mt-2 truncate">
            {incident.lastUpdated}
          </span>
        </div>

        {/* AI Processing Status */}
        <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-900 to-[#111827] text-white border border-emerald-500/30 flex flex-col justify-between shadow-xs">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 animate-pulse" />
            <span>AI Processing</span>
          </span>
          <span className="text-lg font-black text-white font-mono mt-2">
            {incident.aiProcessingStatus}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

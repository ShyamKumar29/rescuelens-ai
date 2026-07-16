import React from 'react';
import { AlertOctagon, TrendingUp, ShieldCheck, CheckCircle2 } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';

interface IncidentContextProps {
  incident: AICommanderIncidentData;
}

export const IncidentContext: React.FC<IncidentContextProps> = ({ incident }) => {
  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 select-none">
      {/* Current Incident Badge */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB]">
        <AlertOctagon className="w-4 h-4 text-[#EF4444] shrink-0" />
        <div className="flex flex-col text-left">
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#6B7280]">
            Current Incident
          </span>
          <span className="text-xs font-black text-[#111827] font-mono mt-0.5">
            {incident.type} &bull; {incident.location}
          </span>
        </div>
      </div>

      {/* Threat Score Badge */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-red-50/80 border border-red-200/80">
        <TrendingUp className="w-4 h-4 text-[#EF4444] shrink-0" />
        <div className="flex flex-col text-left">
          <span className="text-[9px] font-bold uppercase tracking-wider text-red-700">
            Threat Score
          </span>
          <span className="text-xs font-black text-[#EF4444] font-mono mt-0.5">
            {incident.threatScore} ({incident.threatLevel})
          </span>
        </div>
      </div>

      {/* Confidence Badge */}
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#111827] text-white shadow-2xs">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <div className="flex flex-col text-left">
          <span className="text-[9px] font-bold uppercase tracking-wider text-gray-400">
            Confidence
          </span>
          <span className="text-xs font-black text-emerald-400 font-mono mt-0.5">
            {incident.confidence}%
          </span>
        </div>
      </div>

      {/* Status Badge */}
      <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200">
        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
        <div className="flex flex-col text-left">
          <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-700">
            Status
          </span>
          <span className="text-xs font-black text-emerald-950 font-mono mt-0.5">
            {incident.status}
          </span>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { ShieldCheck, Sparkles } from 'lucide-react';

export const OperationalAssetsHeader: React.FC = () => {
  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4 select-none">
      <div className="flex flex-col items-start gap-1">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#111827] flex items-center justify-center text-white shadow-xs">
            <ShieldCheck className="w-5 h-5" strokeWidth={2.2} />
          </div>
          <h1 className="text-2xl font-bold text-[#111827] tracking-tight">
            Operational Assets
          </h1>
        </div>
        <p className="text-sm font-medium text-[#6B7280]">
          Monitor, manage and deploy emergency response resources across all active incidents.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {/* Current Active Incident Pill */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#111827] text-xs font-semibold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
          <span className="text-[#6B7280] font-normal">Active Incident:</span>
          <span className="font-bold">Flood • River Basin</span>
        </div>

        {/* Simulation Mode Badge */}
        <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-semibold shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#3B82F6]" strokeWidth={2.2} />
          <span>Simulation Mode</span>
        </div>
      </div>
    </div>
  );
};
export default OperationalAssetsHeader;

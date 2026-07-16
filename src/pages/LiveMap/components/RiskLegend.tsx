import React from 'react';
import { Layers } from 'lucide-react';

interface RiskLegendProps {
  showRiskOverlay: boolean;
  onToggleRiskOverlay: () => void;
}

export const RiskLegend: React.FC<RiskLegendProps> = ({ showRiskOverlay, onToggleRiskOverlay }) => {
  return (
    <div className="absolute bottom-4 left-4 z-20 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E5E7EB] px-3.5 py-2 shadow-md flex flex-wrap items-center gap-3 text-xs font-semibold select-none">
      <div
        onClick={onToggleRiskOverlay}
        className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity"
      >
        <Layers className={`w-3.5 h-3.5 ${showRiskOverlay ? 'text-[#EF4444]' : 'text-[#6B7280]'}`} />
        <span className="text-[#111827]">AI Risk Overlay:</span>
        <span
          className={`px-1.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
            showRiskOverlay ? 'bg-red-50 text-[#EF4444] border border-red-200' : 'bg-[#F6F7FB] text-[#6B7280]'
          }`}
        >
          {showRiskOverlay ? 'Active' : 'Hidden'}
        </span>
      </div>

      <div className="h-4 w-[1px] bg-[#E5E7EB] hidden sm:block" />

      <div className="flex items-center gap-2.5 text-[11px] text-[#6B7280]">
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
          <span>Low</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EAB308]" />
          <span>Moderate</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#F97316]" />
          <span>High</span>
        </span>
        <span className="flex items-center gap-1">
          <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-pulse" />
          <span>Critical</span>
        </span>
      </div>
    </div>
  );
};

import React from 'react';
import { AlertTriangle, Info } from 'lucide-react';

interface SimulationBadgeProps {
  className?: string;
}

export const SimulationBadge: React.FC<SimulationBadgeProps> = ({ className = '' }) => {
  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 sm:text-amber-400 font-mono text-[11px] font-black uppercase tracking-wider select-none cursor-help group relative ${className}`}
      title="No real emergency systems were contacted. This demonstrates RescueLens AI functionality."
    >
      <AlertTriangle className="w-3.5 h-3.5 text-amber-500 animate-pulse shrink-0" />
      <span>SIMULATION MODE</span>
      <Info className="w-3 h-3 text-amber-500/70 opacity-80" />

      {/* Tooltip on hover */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-2.5 rounded-xl bg-[#111827] text-white text-[11px] font-sans font-medium leading-relaxed shadow-xl border border-[#374151] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity z-50 text-center">
        No real emergency systems were contacted. This demonstrates RescueLens AI functionality.
        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-[#111827]" />
      </div>
    </div>
  );
};

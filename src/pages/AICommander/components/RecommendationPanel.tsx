import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { REUSABLE_SIMULATION_INCIDENT } from '../mockSimulationData';
import { RecommendationCard } from './RecommendationCard';

interface RecommendationPanelProps {
  incident?: AICommanderIncidentData;
}

export const RecommendationPanel: React.FC<RecommendationPanelProps> = ({
  incident = REUSABLE_SIMULATION_INCIDENT,
}) => {
  const recommendations = incident.recommendations || REUSABLE_SIMULATION_INCIDENT.recommendations!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.2, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] select-none mt-0 space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F3F4F6]">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-emerald-50 border border-emerald-100 text-emerald-700 shrink-0 mt-0.5">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block">
              Explainable AI (XAI) Section 5 &bull; Primary Output
            </span>
            <h3 className="text-lg font-black text-[#111827] mt-0.5 tracking-tight font-mono">
              Recommended Actions
            </h3>
            <p className="text-xs text-[#6B7280] font-medium mt-1">
              Ranked tactical response directives synthesized from multi-vector risk telemetry and capacity limits.
            </p>
          </div>
        </div>

        <span className="self-start sm:self-center text-xs font-bold text-white bg-[#111827] px-3.5 py-2 rounded-xl font-mono shadow-2xs">
          {recommendations.length} Directives Ranked by Priority
        </span>
      </div>

      {/* Ranked List of Recommendations */}
      <div className="space-y-4">
        {recommendations
          .slice()
          .sort((a, b) => a.priority - b.priority)
          .map((item) => (
            <RecommendationCard key={item.id} item={item} />
          ))}

        {recommendations.length === 0 && (
          <div className="p-8 text-center border border-dashed border-[#E5E7EB] rounded-2xl bg-[#F8FAFC]">
            <ShieldCheck className="w-8 h-8 text-[#94A3B8] mx-auto mb-2 opacity-50" />
            <p className="text-sm font-bold text-[#111827]">No Active Tactical Directives — Surveillance Standby</p>
            <p className="text-xs text-[#6B7280] mt-1 max-w-md mx-auto">
              Zero verified emergency incidents detected. When an incident is verified with confidence &ge; 90%, XAI neural synthesis will automatically generate ranked response directives.
            </p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

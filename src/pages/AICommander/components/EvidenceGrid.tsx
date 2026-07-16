import React from 'react';
import { motion } from 'framer-motion';
import { Layers } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { REUSABLE_SIMULATION_INCIDENT } from '../mockSimulationData';
import { EvidenceCard } from './EvidenceCard';

interface EvidenceGridProps {
  incident?: AICommanderIncidentData;
}

export const EvidenceGrid: React.FC<EvidenceGridProps> = ({
  incident = REUSABLE_SIMULATION_INCIDENT,
}) => {
  const evidenceItems = incident.evidenceItems || REUSABLE_SIMULATION_INCIDENT.evidenceItems!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.05, ease: 'easeOut' }}
      className="w-full select-none mt-0 space-y-4"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#111827] text-white shadow-2xs">
            <Layers className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block">
              Explainable AI (XAI) Section 2
            </span>
            <h3 className="text-lg font-black text-[#111827] tracking-tight font-mono">
              Evidence Panel
            </h3>
          </div>
        </div>
        <span className="text-xs font-bold text-[#6B7280] bg-white px-3 py-1.5 rounded-xl border border-[#E5E7EB] font-mono">
          {evidenceItems.length} Supporting Evidence Nodes
        </span>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {evidenceItems.map((item) => (
          <EvidenceCard key={item.id} item={item} />
        ))}
      </div>
    </motion.div>
  );
};

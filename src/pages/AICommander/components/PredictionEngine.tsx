import React from 'react';
import { motion } from 'framer-motion';
import {
  Compass,
  TrendingUp,
  Clock,
  Users,
  Navigation,
  Home,
  ShieldCheck,
  ArrowRight,
} from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { REUSABLE_SIMULATION_INCIDENT } from '../mockSimulationData';

interface PredictionEngineProps {
  incident?: AICommanderIncidentData;
}

export const PredictionEngine: React.FC<PredictionEngineProps> = ({
  incident = REUSABLE_SIMULATION_INCIDENT,
}) => {
  const pred = incident.predictionData || REUSABLE_SIMULATION_INCIDENT.predictionData!;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.15, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] select-none mt-0 space-y-6"
    >
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#F3F4F6]">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-cyan-50 border border-cyan-100 text-cyan-700 shrink-0 mt-0.5">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block">
              Explainable AI (XAI) Section 4
            </span>
            <h3 className="text-lg font-black text-[#111827] mt-0.5 tracking-tight font-mono">
              Prediction Engine
            </h3>
            <p className="text-xs text-[#6B7280] font-medium mt-1">
              Hydrodynamic forward-simulation forecasting propagation boundaries and vulnerable infrastructure.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#111827] text-white shadow-sm shrink-0">
          <span className="text-[10px] font-bold uppercase text-gray-400 font-mono">
            Prediction Confidence
          </span>
          <span className="text-base font-black text-emerald-400 font-mono">
            {pred.predictionConfidence}%
          </span>
        </div>
      </div>

      {/* Grid of Key Prediction Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-4">
        {/* Predicted Spread Direction */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-cyan-300 transition-colors">
          <div className="flex items-center gap-2 text-[#6B7280] mb-1.5">
            <Navigation className="w-4 h-4 text-cyan-600 shrink-0 rotate-45" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
              Spread Direction
            </span>
          </div>
          <span className="text-base sm:text-lg font-black text-[#111827] font-mono block">
            {pred.predictedSpreadDirection}
          </span>
        </div>

        {/* Estimated Expansion */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-cyan-300 transition-colors">
          <div className="flex items-center gap-2 text-[#6B7280] mb-1.5">
            <Clock className="w-4 h-4 text-blue-600 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
              Estimated Expansion
            </span>
          </div>
          <span className="text-base sm:text-lg font-black text-[#EF4444] font-mono block">
            {pred.estimatedExpansionTime}
          </span>
        </div>

        {/* Population at Risk */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-cyan-300 transition-colors">
          <div className="flex items-center gap-2 text-[#6B7280] mb-1.5">
            <Users className="w-4 h-4 text-amber-600 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
              Population at Risk
            </span>
          </div>
          <span className="text-base sm:text-lg font-black text-[#111827] font-mono block">
            {pred.populationAtRisk.toLocaleString()}
          </span>
        </div>

        {/* Roads Impacted */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-cyan-300 transition-colors">
          <div className="flex items-center gap-2 text-[#6B7280] mb-1.5">
            <TrendingUp className="w-4 h-4 text-purple-600 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
              Roads Impacted
            </span>
          </div>
          <span className="text-base sm:text-lg font-black text-[#111827] font-mono block">
            {pred.roadsLikelyImpacted} Major Routes
          </span>
        </div>

        {/* Shelters Recommended */}
        <div className="p-4 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-cyan-300 transition-colors">
          <div className="flex items-center gap-2 text-[#6B7280] mb-1.5">
            <Home className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
              Shelters Recommended
            </span>
          </div>
          <span className="text-base sm:text-lg font-black text-[#111827] font-mono block">
            {pred.sheltersRecommended} Facilities
          </span>
        </div>

        {/* Prediction Confidence Card */}
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
          <div className="flex items-center gap-2 text-emerald-800 mb-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
            <span className="text-[10px] font-bold uppercase tracking-wider font-mono">
              Model Certainty
            </span>
          </div>
          <span className="text-base sm:text-lg font-black text-emerald-950 font-mono block">
            {pred.predictionConfidence}% High
          </span>
        </div>
      </div>

      {/* Bottom Clean Prediction Timeline */}
      <div className="pt-4 border-t border-[#F3F4F6] space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-black uppercase tracking-wider text-[#374151] font-mono">
            Forward Simulation Progression Timeline
          </span>
          <span className="text-[11px] text-[#6B7280] font-mono font-medium">
            Projected over 45 minutes
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 relative">
          {pred.timelineSteps.map((step, idx) => (
            <div
              key={step.timeOffset}
              className="relative p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex flex-col justify-between group hover:bg-white hover:border-cyan-300 transition-all shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className={`text-xs font-black px-2.5 py-1 rounded-lg font-mono ${
                      idx === 0
                        ? 'bg-[#111827] text-white'
                        : idx === 1
                        ? 'bg-blue-600 text-white'
                        : idx === 2
                        ? 'bg-amber-600 text-white'
                        : 'bg-[#EF4444] text-white'
                    }`}
                  >
                    {step.timeOffset}
                  </span>
                  {idx < pred.timelineSteps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-gray-400 hidden sm:block shrink-0" />
                  )}
                </div>
                <h5 className="text-xs font-black text-[#111827] font-mono uppercase mt-1">
                  {step.label}
                </h5>
              </div>
              <p className="text-[11px] text-[#374151] font-medium mt-2 leading-relaxed">
                {step.statusDescription}
              </p>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

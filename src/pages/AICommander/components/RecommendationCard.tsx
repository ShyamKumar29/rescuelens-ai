import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Zap, ArrowUpRight } from 'lucide-react';
import type { RecommendationActionData } from '../types';
import { AccordionSection } from './AccordionSection';

interface RecommendationCardProps {
  item: RecommendationActionData;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({ item }) => {
  const { priority, title, reason, executionTime, estimatedImpact, confidence, whyReasoning } = item;

  const getPriorityClasses = (prio: number) => {
    switch (prio) {
      case 1:
        return {
          badge: 'bg-[#EF4444] text-white ring-4 ring-red-100',
          border: 'border-l-4 border-l-[#EF4444] border-red-200/80 bg-white',
        };
      case 2:
        return {
          badge: 'bg-amber-600 text-white ring-4 ring-amber-100',
          border: 'border-l-4 border-l-amber-600 border-amber-200/80 bg-white',
        };
      case 3:
        return {
          badge: 'bg-purple-600 text-white ring-4 ring-purple-100',
          border: 'border-l-4 border-l-purple-600 border-purple-200/80 bg-white',
        };
      default:
        return {
          badge: 'bg-[#111827] text-white ring-4 ring-gray-200',
          border: 'border-l-4 border-l-[#111827] border-gray-200/80 bg-white',
        };
    }
  };

  const style = getPriorityClasses(priority);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl border p-5 sm:p-6 shadow-xs hover:shadow-md transition-all select-none ${style.border}`}
    >
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
        <div className="flex items-start gap-3">
          <span
            className={`w-8 h-8 rounded-xl font-black text-xs font-mono flex items-center justify-center shrink-0 shadow-2xs ${style.badge}`}
          >
            P{priority}
          </span>
          <div>
            <h4 className="text-base sm:text-lg font-black text-[#111827] uppercase tracking-tight font-mono flex items-center gap-2">
              <span>{title}</span>
              <ArrowUpRight className="w-4 h-4 text-gray-400" />
            </h4>
            <span className="text-xs font-bold text-[#6B7280] block mt-0.5">
              Reason: <span className="text-[#111827]">{reason}</span>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-center shrink-0">
          <span className="px-3 py-1 rounded-xl bg-[#111827] text-white text-xs font-black font-mono shadow-2xs">
            Confidence: <span className="text-emerald-400">{confidence}%</span>
          </span>
        </div>
      </div>

      {/* Metrics Row: Estimated Impact & Execution Time */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-1 font-mono">
        <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase text-[#6B7280] flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-600" />
            <span>Estimated Impact</span>
          </span>
          <span className="text-xs font-black text-[#111827]">{estimatedImpact}</span>
        </div>

        <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase text-[#6B7280] flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-blue-600" />
            <span>Execution Time</span>
          </span>
          <span className="text-xs font-black text-[#111827]">{executionTime}</span>
        </div>
      </div>

      {/* Accordion Section: Why this recommendation? */}
      <AccordionSection title="Why this recommendation?" defaultExpanded={priority === 1}>
        <div className="p-4 rounded-xl bg-purple-50/50 border border-purple-200/80 space-y-3 font-mono">
          {/* Dynamic Grid of Exact Reasoning Fields */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-[11px]">
            {whyReasoning.distance && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Distance</span>
                <span className="font-black text-[#111827] mt-0.5 block">{whyReasoning.distance}</span>
              </div>
            )}

            {whyReasoning.travelTime && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Travel Time</span>
                <span className="font-black text-emerald-700 mt-0.5 block">{whyReasoning.travelTime}</span>
              </div>
            )}

            {whyReasoning.availability && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Availability</span>
                <span className="font-black text-blue-700 mt-0.5 block">{whyReasoning.availability}</span>
              </div>
            )}

            {whyReasoning.nearestAlternative && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Nearest Alternative</span>
                <span className="font-black text-[#EF4444] mt-0.5 block truncate">{whyReasoning.nearestAlternative}</span>
              </div>
            )}

            {whyReasoning.capacityRemaining && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Capacity Remaining</span>
                <span className="font-black text-emerald-700 mt-0.5 block">{whyReasoning.capacityRemaining}</span>
              </div>
            )}

            {whyReasoning.readiness && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Readiness</span>
                <span className="font-black text-[#111827] mt-0.5 block">{whyReasoning.readiness}</span>
              </div>
            )}

            {whyReasoning.scourRate && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Scour Rate</span>
                <span className="font-black text-[#EF4444] mt-0.5 block">{whyReasoning.scourRate}</span>
              </div>
            )}

            {whyReasoning.projectedOverflow && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Projected Overflow</span>
                <span className="font-black text-amber-700 mt-0.5 block">{whyReasoning.projectedOverflow}</span>
              </div>
            )}

            {whyReasoning.detourRoute && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Detour Route</span>
                <span className="font-black text-[#111827] mt-0.5 block truncate">{whyReasoning.detourRoute}</span>
              </div>
            )}

            {whyReasoning.alternateRouteTime && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Alternate Time</span>
                <span className="font-black text-[#374151] mt-0.5 block">{whyReasoning.alternateRouteTime}</span>
              </div>
            )}

            {whyReasoning.icuBedMargin && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">ICU Bed Margin</span>
                <span className="font-black text-emerald-700 mt-0.5 block">{whyReasoning.icuBedMargin}</span>
              </div>
            )}

            {whyReasoning.ambulanceRouting && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Ambulance Routing</span>
                <span className="font-black text-[#111827] mt-0.5 block">{whyReasoning.ambulanceRouting}</span>
              </div>
            )}

            {whyReasoning.alertLevel && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Alert Level</span>
                <span className="font-black text-amber-700 mt-0.5 block truncate">{whyReasoning.alertLevel}</span>
              </div>
            )}

            {whyReasoning.coordinationContact && (
              <div className="p-2.5 rounded-lg bg-white border border-purple-100 shadow-2xs">
                <span className="text-[9px] font-bold uppercase text-[#6B7280] block">Coordination</span>
                <span className="font-black text-[#111827] mt-0.5 block truncate">{whyReasoning.coordinationContact}</span>
              </div>
            )}
          </div>

          {/* Synthesis Paragraph */}
          {whyReasoning.detailedAnalysis && (
            <div className="p-3.5 rounded-xl bg-white border border-purple-100 shadow-2xs text-xs font-medium text-[#374151] leading-relaxed font-sans">
              <span className="font-bold text-purple-800 uppercase font-mono block text-[10px] mb-1">
                AI Strategic Synthesis
              </span>
              {whyReasoning.detailedAnalysis}
            </div>
          )}
        </div>
      </AccordionSection>
    </motion.div>
  );
};

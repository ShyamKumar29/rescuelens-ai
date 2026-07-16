import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Lock, Cpu, CheckCircle } from 'lucide-react';

export const AICommanderCard: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
      className="w-full bg-[#FFFFFF] rounded-[24px] border border-[#E5E7EB] p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] flex flex-col justify-between relative overflow-hidden select-none"
    >
      {/* Top Badge & Header */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="w-11 h-11 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[#2563EB] shadow-2xs">
            <Sparkles className="w-5.5 h-5.5" strokeWidth={2} />
          </div>
          <span className="px-2.5 py-1 rounded-full bg-[#F3F4F6] text-[#6B7280] border border-[#E5E7EB] text-[11px] font-semibold tracking-wide flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-[#111827]" />
            Phase 5 Preview
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#111827] tracking-tight flex items-center gap-2">
          AI Incident Commander
        </h3>

        <p className="text-sm text-[#6B7280] font-normal leading-relaxed mt-2">
          AI-generated emergency recommendations and action plans will appear here in Phase 5.
        </p>

        {/* High-tech preview placeholder list */}
        <div className="my-6 space-y-3">
          <div className="p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-start gap-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">Automated Dispatch Routing</span>
                <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded text-[#6B7280] font-medium">Locked</span>
              </div>
              <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">
                Real-time optimal pathing for rescue teams
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-start gap-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">Predictive Risk Simulation</span>
                <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded text-[#6B7280] font-medium">Locked</span>
              </div>
              <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">
                30-minute advance flood & fire spread modeling
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-start gap-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#6B7280] shrink-0">
              <Lock className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">Autonomous Resource Plan</span>
                <span className="text-[10px] bg-white border px-1.5 py-0.5 rounded text-[#6B7280] font-medium">Locked</span>
              </div>
              <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">
                Dynamic capacity balancing for shelters
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="pt-4 border-t border-[#F3F4F6]">
        <button
          type="button"
          disabled
          className="w-full py-3 px-4 rounded-xl bg-[#F3F4F6] text-[#6B7280] font-semibold text-sm border border-[#E5E7EB] cursor-not-allowed flex items-center justify-center gap-2 transition-all duration-200"
        >
          <Lock className="w-4 h-4" />
          <span>Coming Soon</span>
        </button>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
          <CheckCircle className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>Core Neural Engine Ready &bull; Awaiting Phase 5 Activation</span>
        </div>
      </div>
    </motion.div>
  );
};

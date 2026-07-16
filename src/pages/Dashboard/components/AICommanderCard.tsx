import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Cpu, CheckCircle, ArrowRight, ShieldAlert } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getActiveIncidents, subscribeToDataChanges } from '../../../services/resourceService';

export const AICommanderCard: React.FC = () => {
  const navigate = useNavigate();
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => setTick((t) => t + 1));
    const handleEvent = () => setTick((t) => t + 1);
    window.addEventListener('rescuelens-data-change', handleEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('rescuelens-data-change', handleEvent);
    };
  }, []);

  const activeIncidents = getActiveIncidents();
  const topIncident = activeIncidents[0] || null;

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
          <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold tracking-wide flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-emerald-700" />
            Neural Engine Active
          </span>
        </div>

        <h3 className="text-lg font-bold text-[#111827] tracking-tight flex items-center gap-2">
          AI Incident Commander
        </h3>

        <p className="text-sm text-[#6B7280] font-normal leading-relaxed mt-2">
          Real-time tactical directives and autonomous response synthesis.
        </p>

        {/* Live Active Incident recommendation or Standby Surveillance */}
        <div className="my-6 space-y-3">
          {topIncident ? (
            <div className="p-3.5 rounded-2xl bg-red-50/70 border border-red-200 flex items-start gap-3 relative overflow-hidden">
              <div className="w-8 h-8 rounded-xl bg-white border border-red-200 flex items-center justify-center text-red-600 shrink-0">
                <ShieldAlert className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#111827] truncate">{topIncident.title}</span>
                  <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-mono font-bold">
                    P1 • {topIncident.threatScore}%
                  </span>
                </div>
                <p className="text-[11px] text-[#6B7280] mt-0.5 line-clamp-2">
                  {topIncident.description}
                </p>
              </div>
            </div>
          ) : (
            <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200 flex items-start gap-3 relative overflow-hidden">
              <div className="w-8 h-8 rounded-xl bg-white border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                <CheckCircle className="w-4 h-4" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#111827]">Autonomous Surveillance Active</span>
                  <span className="text-[10px] bg-emerald-600 text-white px-1.5 py-0.5 rounded font-mono font-bold">
                    Standby
                  </span>
                </div>
                <p className="text-[11px] text-[#6B7280] mt-0.5">
                  Zero verified emergency incidents. AI engines are monitoring field telemetries.
                </p>
              </div>
            </div>
          )}

          <div className="p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-start gap-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#2563EB] shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">Automated Dispatch Routing</span>
                <span className="text-[10px] bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-emerald-700 font-medium">Ready</span>
              </div>
              <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">
                Real-time optimal pathing for Team Alpha & Bravo
              </p>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-start gap-3 relative overflow-hidden">
            <div className="w-8 h-8 rounded-xl bg-white border border-[#E5E7EB] flex items-center justify-center text-[#2563EB] shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#111827]">Predictive Risk Simulation</span>
                <span className="text-[10px] bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded text-emerald-700 font-medium">Ready</span>
              </div>
              <p className="text-[11px] text-[#6B7280] mt-0.5 truncate">
                Multi-vector flood & fire spread modeling
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom CTA Button */}
      <div className="pt-4 border-t border-[#F3F4F6]">
        <button
          type="button"
          onClick={() => navigate('/ai-commander')}
          className="w-full py-3 px-4 rounded-xl bg-[#111827] hover:bg-black text-white font-semibold text-sm border border-[#111827] cursor-pointer flex items-center justify-center gap-2 transition-all duration-200 shadow-sm"
        >
          <span>Open AI Commander Workspace</span>
          <ArrowRight className="w-4 h-4" />
        </button>
        <div className="mt-2.5 flex items-center justify-center gap-1.5 text-[11px] text-[#6B7280]">
          <CheckCircle className="w-3.5 h-3.5 text-[#2563EB]" />
          <span>XAI Explainable Intelligence Synthesized Live</span>
        </div>
      </div>
    </motion.div>
  );
};

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Radio,
  ChevronLeft,
  ChevronRight,
  Bot,
  MapPin,
  TrendingUp,
  Cpu,
  Brain,
  ArrowRight,
} from 'lucide-react';
import type { AISummaryData, MapMarkerData } from '../types';

interface AISummaryDrawerProps {
  isOpen: boolean;
  onToggle: () => void;
  summary: AISummaryData;
  focusedBlock?: string | null;
  selectedIncident?: MapMarkerData | null;
}

export const AISummaryDrawer: React.FC<AISummaryDrawerProps> = ({
  isOpen,
  onToggle,
  summary,
  focusedBlock,
  selectedIncident,
}) => {
  const navigate = useNavigate();

  const handleOpenAICommander = () => {
    navigate('/ai-commander', {
      state: {
        selectedIncident: selectedIncident
          ? {
              id: selectedIncident.id,
              type: selectedIncident.type,
              title: selectedIncident.title,
              locationName: selectedIncident.locationName,
              regionBlock: selectedIncident.regionBlock,
              risk: selectedIncident.risk,
              aiVerification: selectedIncident.details.aiVerification,
            }
          : null,
        focusedBlock: focusedBlock || null,
        source: 'mission-control-eoc',
      },
    });
  };
  return (
    <>
      {/* Collapsed State: Floating Tab on the Right */}
      {!isOpen && (
        <motion.button
          key="ai-summary-tab"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 20 }}
          onClick={onToggle}
          className="absolute top-6 right-6 z-30 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#111827] text-white shadow-[0_8px_30px_rgb(0,0,0,0.25)] border border-white/15 hover:bg-[#1E293B] hover:scale-105 transition-all cursor-pointer select-none group"
        >
          <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 border border-emerald-500/30">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          </div>
          <div className="text-left">
            <div className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 leading-tight">
              AI Command Node
            </div>
            <div className="text-xs font-bold leading-tight group-hover:text-emerald-300 transition-colors">
              AI Situation Summary
            </div>
          </div>
          <div className="h-4 w-[1px] bg-white/20 mx-0.5" />
          <div className="flex items-center gap-1.5 font-mono">
            <span className="text-sm font-black text-[#EF4444]">{summary.overallThreat}</span>
            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500/20 text-red-400 uppercase">
              {summary.threatStatus}
            </span>
          </div>
          <ChevronLeft className="w-4 h-4 text-gray-400 group-hover:-translate-x-0.5 transition-transform" />
        </motion.button>
      )}

      {/* Opened State: Sliding AI Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="ai-summary-panel"
            initial={{ x: '100%', opacity: 0.5 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.5 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-4 right-4 bottom-4 z-40 w-full sm:w-96 bg-[#0F172A]/95 text-white backdrop-blur-xl rounded-3xl border border-white/15 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] flex flex-col select-none overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="text-sm font-black tracking-tight text-white uppercase font-mono">
                      AI Situation Summary
                    </h3>
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  </div>
                  <span className="text-[11px] text-gray-400">
                    Live Neural Telemetry & EOC Synthesis
                  </span>
                </div>
              </div>
              <button
                onClick={onToggle}
                className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
                title="Collapse AI Summary Drawer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-5 space-y-5 flex-1 overflow-y-auto">
              {/* Overall Threat Meter Card */}
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 block">
                    Overall EOC Threat Score
                  </span>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-3xl font-black font-mono tracking-tight text-[#EF4444]">
                      {summary.overallThreat}
                    </span>
                    <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-lg bg-red-500/20 text-red-400 border border-red-500/30">
                      {summary.threatStatus} Risk
                    </span>
                  </div>
                </div>
                <div className="w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 shrink-0">
                  <TrendingUp className="w-6 h-6 animate-bounce" />
                </div>
              </div>

              {/* Focused Region Highlight (If navigated from Dashboard / Clicked) */}
              {focusedBlock && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-3"
                >
                  <MapPin className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-amber-300 block">
                      Region Selected From Dashboard
                    </span>
                    <span className="text-xs font-bold text-white block mt-0.5">
                      Focusing on {focusedBlock}
                    </span>
                    <span className="text-[11px] text-gray-300 block mt-1">
                      AI sensors zoomed onto selected regional perimeter.
                    </span>
                  </div>
                </motion.div>
              )}

              {/* Core Hotspot & Region Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] font-medium text-gray-400 block">Primary Hotspot</span>
                  <span className="text-xs font-bold text-white block mt-1 truncate">
                    {summary.primaryHotspot}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] font-medium text-gray-400 block">Highest Risk Region</span>
                  <span className="text-xs font-bold text-orange-400 block mt-1 truncate">
                    {focusedBlock || summary.highestRiskRegion}
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] font-medium text-gray-400 block">Active Incidents</span>
                  <span className="text-sm font-black text-white font-mono block mt-1">
                    {summary.activeIncidentsCount} Live
                  </span>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <span className="text-[11px] font-medium text-gray-400 block">Monitoring</span>
                  <span className="text-sm font-black text-emerald-400 font-mono block mt-1">
                    {summary.monitoredRegionsCount} Regions
                  </span>
                </div>
              </div>

              {/* Latest AI Neural Recommendation Box */}
              <div className="p-4 rounded-2xl bg-gradient-to-br from-emerald-950/40 to-slate-900 border border-emerald-500/30 relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                    <Cpu className="w-4 h-4 animate-pulse" />
                    <span>Latest AI Neural Recommendation</span>
                  </span>
                  <span className="text-[10px] text-gray-400 font-mono">{summary.updatedAgo}</span>
                </div>
                <p className="text-xs text-gray-200 leading-relaxed font-medium">
                  {summary.recommendation}
                </p>
              </div>

              {/* Action: Open AI Commander */}
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                onClick={handleOpenAICommander}
                className="w-full py-3 px-4 rounded-2xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-bold text-xs flex items-center justify-between gap-3 shadow-sm cursor-pointer group transition-colors select-none"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0">
                    <Brain className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-white group-hover:text-emerald-300 transition-colors">
                    Open AI Commander &rarr;
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-1 transition-transform shrink-0" />
              </motion.button>

              {/* Status Footer Note */}
              <div className="p-3 rounded-xl bg-white/5 text-[11px] text-gray-400 flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Radio className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
                  <span>Telemetry Sync Rate</span>
                </span>
                <span className="font-mono font-bold text-white">100 ms (Realtime)</span>
              </div>
            </div>

            {/* Bottom Collapse Button */}
            <div className="p-4 border-t border-white/10 bg-white/5">
              <button
                onClick={onToggle}
                className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer border border-white/15"
              >
                <span>Minimize AI Situation Panel</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

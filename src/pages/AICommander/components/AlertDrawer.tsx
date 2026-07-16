import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Radio, AlertTriangle, MapPin, Home, Copy, Check } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { SimulationBadge } from './SimulationBadge';

interface AlertDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  incident: AICommanderIncidentData;
}

export const AlertDrawer: React.FC<AlertDrawerProps> = ({ isOpen, onClose, incident }) => {
  const [copied, setCopied] = useState(false);

  const alertText = `[EMERGENCY ALERT SYSTEM] FLASH FLOOD WARNING FOR ${incident.location.toUpperCase()}. Move to higher ground immediately. Avoid South Bridge and Route 104 low-lying intersections. Nearest Shelter: ${incident.nearestShelter} (St. Jude Community Shelter). SIMULATION MODE ONLY.`;

  const handleCopyAlert = () => {
    navigator.clipboard.writeText(alertText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden select-none pointer-events-auto">
          {/* Subtle backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0F172A]/40 backdrop-blur-xs transition-opacity"
          />

          {/* Slide-over Right Drawer Container */}
          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="w-screen max-w-md bg-white border-l border-[#E5E7EB] shadow-[0_0_60px_rgba(0,0,0,0.25)] flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div>
                <div className="p-5 sm:p-6 border-b border-[#F3F4F6] flex items-center justify-between bg-[#F6F7FB]/60">
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <Radio className="w-4 h-4 text-[#EF4444] animate-ping" />
                      <h3 className="text-base font-black text-[#111827] uppercase font-mono tracking-tight">
                        Public Alert Ready
                      </h3>
                    </div>
                    <SimulationBadge />
                  </div>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-xl text-gray-400 hover:text-[#111827] hover:bg-[#E5E7EB]/70 transition-colors cursor-pointer"
                    title="Close Alert Drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Body */}
                <div className="p-5 sm:p-6 space-y-5">
                  <div className="p-4 rounded-2xl bg-red-500/10 border-2 border-red-500/30 text-[#111827]">
                    <h4 className="text-sm sm:text-base font-black text-[#EF4444] tracking-tight uppercase font-mono">
                      Flash Flood Warning — {incident.location}
                    </h4>

                    <div className="mt-3.5 space-y-2.5 text-xs font-bold text-[#374151] bg-white p-4 rounded-xl border border-red-100 shadow-2xs">
                      <p className="flex items-center gap-2 text-[#EF4444]">
                        <AlertTriangle className="w-4 h-4 shrink-0" />
                        <span>Move to higher ground immediately.</span>
                      </p>
                      <p className="flex items-center gap-2 text-[#374151]">
                        <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
                        <span>Avoid South Bridge and Route 104 low-lying intersections.</span>
                      </p>
                      <p className="flex items-center gap-2 text-emerald-700">
                        <Home className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>Nearest Shelter: {incident.nearestShelter}</span>
                      </p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] space-y-1.5 text-xs text-[#6B7280]">
                    <span className="font-mono font-bold uppercase text-[#111827] block text-[11px]">
                      Target Delivery Channels
                    </span>
                    <p className="font-medium leading-relaxed">
                      EAS Cellular Broadcast, NOAA Weather Radio, Local Highway Digital Signage.
                    </p>
                  </div>
                </div>
              </div>

              {/* Drawer Footer Buttons */}
              <div className="p-5 sm:p-6 border-t border-[#F3F4F6] bg-[#F6F7FB]/40 flex items-center justify-end gap-3">
                <button
                  onClick={handleCopyAlert}
                  className="px-4 py-2.5 rounded-xl bg-white hover:bg-[#F3F4F6] border border-[#E5E7EB] text-[#111827] font-bold text-xs transition-colors flex items-center gap-2 cursor-pointer shadow-2xs font-mono"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700">Copied to Clipboard</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4 text-gray-400" />
                      <span>Copy Alert</span>
                    </>
                  )}
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, CheckCircle2, X } from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { SimulationBadge } from './SimulationBadge';

interface DispatchDialogProps {
  isOpen: boolean;
  onClose: () => void;
  incident: AICommanderIncidentData;
}

export const DispatchDialog: React.FC<DispatchDialogProps> = ({ isOpen, onClose, incident }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none pointer-events-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0F172A]/50 backdrop-blur-xs transition-opacity"
          />

          {/* Compact Dialog Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative z-10 w-full max-w-md bg-white rounded-[24px] border border-[#E5E7EB] shadow-[0_20px_50px_-12px_rgba(0,0,0,0.35)] overflow-hidden"
          >
            {/* Dialog Header */}
            <div className="p-5 border-b border-[#F3F4F6] flex items-center justify-between bg-[#F6F7FB]/50">
              <div className="flex flex-col gap-1.5">
                <h3 className="text-base font-black text-[#111827] uppercase tracking-tight font-mono">
                  Simulation Complete
                </h3>
                <SimulationBadge />
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl text-gray-400 hover:text-[#111827] hover:bg-[#E5E7EB]/70 transition-colors cursor-pointer"
                title="Close Dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Dialog Body */}
            <div className="p-5 sm:p-6 space-y-4">
              <div className="flex items-center gap-3.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <p className="text-xs sm:text-sm font-bold text-emerald-950 leading-relaxed">
                  {incident.recommendedTeam} dispatched successfully.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB]">
                  <span className="text-[10px] font-bold uppercase text-[#6B7280] block font-mono">
                    Destination
                  </span>
                  <span className="text-xs font-black text-[#111827] mt-1 block truncate">
                    {incident.location}
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200">
                  <span className="text-[10px] font-bold uppercase text-emerald-800 block font-mono">
                    ETA
                  </span>
                  <span className="text-xs font-black text-emerald-950 font-mono mt-1 block flex items-center gap-1.5">
                    <Truck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{incident.estimatedArrival}</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Dialog Footer */}
            <div className="p-5 border-t border-[#F3F4F6] bg-[#F6F7FB]/40 flex items-center justify-end">
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#111827] hover:bg-[#1E293B] text-white font-bold text-xs transition-colors cursor-pointer shadow-xs"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';
import type { SimulationToastData } from '../types';

interface SimulationToastProps {
  toast: SimulationToastData | null;
  onClose: () => void;
}

export const SimulationToast: React.FC<SimulationToastProps> = ({ toast, onClose }) => {
  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast, onClose]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, y: -20, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, scale: 0.94, y: -10 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="fixed top-5 right-5 z-50 w-auto max-w-sm bg-[#111827] text-white rounded-2xl border border-[#374151] shadow-[0_12px_35px_rgba(0,0,0,0.35)] py-3 px-4 select-none pointer-events-auto"
        >
          <div className="flex items-start gap-3">
            <div className="w-6 h-6 rounded-lg bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 min-w-0 pr-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-black text-white font-mono tracking-tight">
                  {toast.title}
                </span>
                <span className="text-[9px] font-bold uppercase px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30 font-mono shrink-0">
                  {toast.subtitle}
                </span>
              </div>
              <p className="text-[11px] text-gray-300 mt-1 leading-normal font-medium">
                {toast.description}
              </p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-white transition-colors p-1 rounded-md hover:bg-white/10 cursor-pointer shrink-0"
              title="Dismiss Notification"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

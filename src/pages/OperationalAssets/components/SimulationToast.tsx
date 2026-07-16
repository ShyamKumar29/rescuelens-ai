import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, CheckCircle, X } from 'lucide-react';

interface SimulationToastProps {
  message: string | null;
  onClose: () => void;
}

export const SimulationToast: React.FC<SimulationToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 4500);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-8 right-8 z-50 bg-[#111827] text-white rounded-2xl px-5 py-4 shadow-2xl border border-[#374151] flex items-center gap-3.5 max-w-md select-none"
        >
          <div className="w-8 h-8 rounded-xl bg-[#3B82F6]/20 border border-[#3B82F6]/40 flex items-center justify-center text-[#60A5FA] shrink-0">
            <Sparkles className="w-4 h-4" strokeWidth={2.2} />
          </div>

          <div className="flex flex-col gap-0.5">
            <div className="text-[11px] font-bold uppercase tracking-wider text-[#9CA3AF] flex items-center gap-1.5">
              <span>Simulation Mode</span>
              <CheckCircle className="w-3 h-3 text-[#10B981]" />
            </div>
            <div className="text-xs font-semibold text-white leading-snug">
              {message}
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-7 h-7 rounded-lg text-[#9CA3AF] hover:text-white hover:bg-[#374151] flex items-center justify-center transition-colors cursor-pointer ml-1"
          >
            <X className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
export default SimulationToast;

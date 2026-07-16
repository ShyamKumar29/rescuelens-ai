import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface TooltipProps {
  label: string;
  children: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({ label, children }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative flex items-center"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsHovered(true)}
      onBlur={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, x: -6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -6 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="absolute left-[calc(100%+14px)] z-50 px-3 py-1.5 rounded-md bg-[#111827] text-white text-xs font-medium whitespace-nowrap shadow-md border border-[#374151] pointer-events-none select-none"
          >
            {label}
            {/* Small arrow pointing left toward icon */}
            <div className="absolute top-1/2 -left-[4px] -translate-y-1/2 w-2 h-2 bg-[#111827] border-l border-b border-[#374151] rotate-45" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

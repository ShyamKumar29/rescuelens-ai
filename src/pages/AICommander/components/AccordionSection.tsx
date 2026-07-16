import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

interface AccordionSectionProps {
  title?: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
}

export const AccordionSection: React.FC<AccordionSectionProps> = ({
  title = 'Why this recommendation?',
  children,
  defaultExpanded = false,
}) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded);

  return (
    <div className="border-t border-[#E5E7EB] pt-3.5 mt-4 select-none">
      <button
        type="button"
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between text-xs font-bold text-purple-700 hover:text-purple-900 transition-colors p-2 rounded-xl hover:bg-purple-50/60 cursor-pointer font-mono"
      >
        <span className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-purple-600 shrink-0" />
          <span>{title}</span>
        </span>
        {isExpanded ? (
          <ChevronUp className="w-4 h-4 text-purple-600" />
        ) : (
          <ChevronDown className="w-4 h-4 text-purple-600" />
        )}
      </button>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="pt-3 pb-1 space-y-3 text-xs text-[#374151]">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

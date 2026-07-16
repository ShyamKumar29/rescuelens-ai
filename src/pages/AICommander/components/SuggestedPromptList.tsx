import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, HelpCircle, Eye, TrendingUp, ShieldAlert, Users, Radio } from 'lucide-react';
import type { SuggestedActionItem } from '../types';

interface SuggestedPromptListProps {
  prompts: SuggestedActionItem[];
  onSelectPrompt: (prompt: SuggestedActionItem) => void;
}

const getPromptIcon = (index: number) => {
  switch (index) {
    case 0:
      return <HelpCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
    case 1:
      return <Eye className="w-3.5 h-3.5 text-blue-400 shrink-0" />;
    case 2:
      return <TrendingUp className="w-3.5 h-3.5 text-amber-400 shrink-0" />;
    case 3:
      return <ShieldAlert className="w-3.5 h-3.5 text-red-400 shrink-0" />;
    case 4:
      return <Users className="w-3.5 h-3.5 text-purple-400 shrink-0" />;
    case 5:
      return <Radio className="w-3.5 h-3.5 text-orange-400 shrink-0" />;
    default:
      return <Sparkles className="w-3.5 h-3.5 text-emerald-400 shrink-0" />;
  }
};

export const SuggestedPromptList: React.FC<SuggestedPromptListProps> = ({
  prompts,
  onSelectPrompt,
}) => {
  return (
    <div className="space-y-3 select-none">
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold uppercase tracking-wider text-[#6B7280] font-mono flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600 animate-pulse" />
          <span>Suggested Actions & Queries</span>
        </span>
        <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-[#F3F4F6] text-[#374151]">
          Click to query AI
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {prompts.map((item, idx) => (
          <motion.button
            key={item.id}
            whileHover={{ scale: 1.015, x: 3 }}
            whileTap={{ scale: 0.985 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            onClick={() => onSelectPrompt(item)}
            className="w-full text-left p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-[#111827]/40 hover:bg-white hover:shadow-sm transition-all cursor-pointer group flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 rounded-lg bg-[#111827] text-white shadow-2xs">
                {getPromptIcon(idx)}
              </div>
              <span className="text-xs font-bold text-[#111827] group-hover:text-emerald-700 transition-colors">
                {item.label}
              </span>
            </div>
            <span className="text-xs font-mono font-bold text-gray-400 group-hover:text-[#111827] transition-colors shrink-0">
              &rarr;
            </span>
          </motion.button>
        ))}
      </div>
    </div>
  );
};

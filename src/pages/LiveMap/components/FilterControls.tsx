import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X, RotateCcw } from 'lucide-react';
import type { FilterState, RiskLevel, VerificationStatus, TimeFilter } from '../types';
import { INITIAL_FILTER_STATE } from '../mockMapData';

interface FilterControlsProps {
  isOpen: boolean;
  onClose: () => void;
  filterState: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
}

export const FilterControls: React.FC<FilterControlsProps> = ({
  isOpen,
  onClose,
  filterState,
  onFilterChange,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="absolute top-16 right-4 sm:right-40 z-40 w-80 sm:w-96 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E5E7EB] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)] p-4 select-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-[#111827] text-white">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] leading-none">Advanced Filters</h3>
                <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">
                  Filter Live EOC Telemetry
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onFilterChange(INITIAL_FILTER_STATE)}
                title="Reset all filters"
                className="p-1 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] transition-all cursor-pointer flex items-center gap-1 text-[11px] font-semibold"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
              <button
                onClick={onClose}
                className="p-1 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-4 py-3">
            {/* Risk Level Filter */}
            <div>
              <label className="text-xs font-bold text-[#111827] block mb-2">Threat Risk Scale</label>
              <div className="grid grid-cols-5 gap-1.5">
                {(['all', 'Critical', 'High', 'Moderate', 'Low'] as Array<'all' | RiskLevel>).map((level) => {
                  const isSelected = filterState.riskLevel === level;
                  return (
                    <button
                      key={level}
                      onClick={() => onFilterChange({ riskLevel: level })}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border text-center ${
                        isSelected
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F6F7FB] text-[#6B7280] border-[#E5E7EB] hover:bg-[#E5E7EB]/50'
                      }`}
                    >
                      {level === 'all' ? 'All' : level}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Verification Status Filter / Active vs Resolved Layer */}
            <div>
              <label className="text-xs font-bold text-[#111827] block mb-2">Operational Map Layers (Active vs Resolved)</label>
              <div className="grid grid-cols-3 gap-2">
                {(['all', 'Verified', 'Resolved'] as Array<'all' | VerificationStatus>).map((status) => {
                  const isSelected = filterState.verification === status;
                  return (
                    <button
                      key={status}
                      onClick={() => onFilterChange({ verification: status })}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border text-center ${
                        isSelected
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F6F7FB] text-[#6B7280] border-[#E5E7EB] hover:bg-[#E5E7EB]/50'
                      }`}
                    >
                      {status === 'all' ? 'Active Incidents' : status === 'Verified' ? 'Verified Only' : 'Resolved Incidents'}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Filter */}
            <div>
              <label className="text-xs font-bold text-[#111827] block mb-2">Telemetry Time Window</label>
              <div className="grid grid-cols-4 gap-1.5">
                {([
                  { label: 'All Time', val: 'all' },
                  { label: 'Last Hour', val: 'last-hour' },
                  { label: 'Today', val: 'today' },
                  { label: 'This Week', val: 'week' },
                ] as Array<{ label: string; val: TimeFilter }>).map((item) => {
                  const isSelected = filterState.timeRange === item.val;
                  return (
                    <button
                      key={item.val}
                      onClick={() => onFilterChange({ timeRange: item.val })}
                      className={`py-1.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer border text-center ${
                        isSelected
                          ? 'bg-[#111827] text-white border-[#111827]'
                          : 'bg-[#F6F7FB] text-[#6B7280] border-[#E5E7EB] hover:bg-[#E5E7EB]/50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

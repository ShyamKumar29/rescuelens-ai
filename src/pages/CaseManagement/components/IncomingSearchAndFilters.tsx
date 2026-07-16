import React from 'react';
import { Search, Filter, RotateCcw } from 'lucide-react';
import type { CitizenDisasterType } from '../../../types';

export interface IncomingFilterState {
  searchQuery: string;
  confidenceFilter: 'all' | 'medium' | 'low';
  priorityFilter: string;
  disasterTypeFilter: string;
  regionFilter: string;
  timeFilter: string;
  statusFilter: string;
}

interface IncomingSearchAndFiltersProps {
  filters: IncomingFilterState;
  onFilterChange: (updated: Partial<IncomingFilterState>) => void;
  onReset: () => void;
  resultsCount: number;
}

const DISASTER_TYPES: CitizenDisasterType[] = [
  'Flood',
  'Fire',
  'Earthquake',
  'Landslide',
  'Storm',
  'Medical Emergency',
  'Road Block',
  'Bridge Damage',
  'Other',
];

export const IncomingSearchAndFilters: React.FC<IncomingSearchAndFiltersProps> = ({
  filters,
  onFilterChange,
  onReset,
  resultsCount,
}) => {
  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-5 shadow-xs flex flex-col gap-4 select-none">
      {/* Top Search Bar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
          <input
            type="text"
            value={filters.searchQuery}
            onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
            placeholder="Search by report ID, disaster type, location or citizen..."
            className="w-full pl-11 pr-4 py-3 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#111827] outline-none focus:ring-2 focus:ring-[#111827] transition-all"
          />
        </div>

        <div className="flex items-center justify-between md:justify-end gap-3 shrink-0">
          <div className="text-xs font-bold text-[#6B7280] flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-[#6B7280]" />
            <span>Showing <strong className="text-[#111827]">{resultsCount}</strong> Reports</span>
          </div>

          <button
            onClick={onReset}
            className="px-4 py-2.5 bg-[#F9FAFB] hover:bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Filters</span>
          </button>
        </div>
      </div>

      {/* Bottom Filter Dropdowns Row */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2 border-t border-[#F3F4F6]">
        {/* AI Confidence Filter (Only Medium 60-89% and Low <60% appear here) */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">AI Confidence</label>
          <select
            value={filters.confidenceFilter}
            onChange={(e) => onFilterChange({ confidenceFilter: e.target.value as any })}
            className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] cursor-pointer"
          >
            <option value="all">All Confidence Tiers</option>
            <option value="medium">60–89% (Medium / Review Required)</option>
            <option value="low">Below 60% (Low / Needs Attention)</option>
          </select>
        </div>

        {/* Priority Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Priority</label>
          <select
            value={filters.priorityFilter}
            onChange={(e) => onFilterChange({ priorityFilter: e.target.value })}
            className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] cursor-pointer"
          >
            <option value="all">All Priorities</option>
            <option value="Critical">Critical Priority</option>
            <option value="High">High Priority</option>
            <option value="Medium">Medium Priority</option>
            <option value="Low">Low Priority</option>
          </select>
        </div>

        {/* Disaster Type Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Disaster Type</label>
          <select
            value={filters.disasterTypeFilter}
            onChange={(e) => onFilterChange({ disasterTypeFilter: e.target.value })}
            className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] cursor-pointer"
          >
            <option value="all">All Disaster Types</option>
            {DISASTER_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Region Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Region</label>
          <select
            value={filters.regionFilter}
            onChange={(e) => onFilterChange({ regionFilter: e.target.value })}
            className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] cursor-pointer"
          >
            <option value="all">All Regions / Sectors</option>
            <option value="Sector 1">Sector 1 (North Highway Pass)</option>
            <option value="Sector 2">Sector 2 (West Ridge Foothills)</option>
            <option value="Sector 3">Sector 3 (East Industrial Yard)</option>
            <option value="Sector 4">Sector 4 (North River Corridor)</option>
          </select>
        </div>

        {/* Time Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Time Window</label>
          <select
            value={filters.timeFilter}
            onChange={(e) => onFilterChange({ timeFilter: e.target.value })}
            className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] cursor-pointer"
          >
            <option value="all">All Time</option>
            <option value="1h">Last 1 Hour</option>
            <option value="6h">Last 6 Hours</option>
            <option value="24h">Last 24 Hours</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">Queue Status</label>
          <select
            value={filters.statusFilter}
            onChange={(e) => onFilterChange({ statusFilter: e.target.value })}
            className="w-full px-3 py-2 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] cursor-pointer"
          >
            <option value="all">All Queue Statuses</option>
            <option value="Awaiting Verification">Awaiting Verification</option>
            <option value="Under Review">Under Review</option>
            <option value="Flagged">Flagged</option>
          </select>
        </div>
      </div>
    </div>
  );
};
export default IncomingSearchAndFilters;

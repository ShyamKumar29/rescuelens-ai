import React from 'react';
import {
  Search,
  Layers,
  Filter,
  Navigation,
  RotateCw,
  Play,
  SlidersHorizontal,
  Flame,
} from 'lucide-react';
import type { DisasterFilter, FilterState, RiskLevel } from '../types';

interface MapToolbarProps {
  filterState: FilterState;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onToggleLayersPanel: () => void;
  isLayersPanelOpen: boolean;
  onToggleFiltersPanel: () => void;
  isFiltersPanelOpen: boolean;
  onLocateMe: () => void;
  onRefreshTelemetry: () => void;
  isRefreshing: boolean;
}

export const MapToolbar: React.FC<MapToolbarProps> = ({
  filterState,
  onFilterChange,
  onToggleLayersPanel,
  isLayersPanelOpen,
  onToggleFiltersPanel,
  isFiltersPanelOpen,
  onLocateMe,
  onRefreshTelemetry,
  isRefreshing,
}) => {
  return (
    <div className="w-full bg-white rounded-[20px] border border-[#E5E7EB] px-4 py-3 mb-3 flex flex-wrap items-center justify-between gap-3 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.03)] select-none z-20 relative">
      {/* Search Bar */}
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
        <input
          type="text"
          value={filterState.searchQuery}
          onChange={(e) => onFilterChange({ searchQuery: e.target.value })}
          placeholder="Search location, sector, or incident ID..."
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-xs text-[#111827] placeholder-[#6B7280] focus:outline-none focus:ring-2 focus:ring-[#111827] transition-all"
        />
      </div>

      {/* Control Tools Group */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        {/* Layers Button */}
        <button
          onClick={onToggleLayersPanel}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
            isLayersPanelOpen
              ? 'bg-[#111827] text-white border-[#111827] shadow-sm'
              : 'bg-[#F6F7FB] text-[#111827] border-[#E5E7EB] hover:bg-[#E5E7EB]/50'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Layers</span>
        </button>

        {/* Disaster Type Filter Dropdown */}
        <div className="relative">
          <select
            value={filterState.disasterType}
            onChange={(e) => onFilterChange({ disasterType: e.target.value as DisasterFilter })}
            className="appearance-none cursor-pointer flex items-center gap-2 pl-3.5 pr-8 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] font-semibold text-xs hover:bg-[#E5E7EB]/50 focus:outline-none focus:ring-2 focus:ring-[#111827]"
          >
            <option value="all">All Disasters</option>
            <option value="flood">Flood</option>
            <option value="wildfire">Wildfire</option>
            <option value="landslide">Landslide</option>
            <option value="storm">Storm</option>
            <option value="earthquake">Earthquake</option>
          </select>
          <Flame className="w-3.5 h-3.5 text-[#6B7280] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Risk Filter Dropdown */}
        <div className="relative">
          <select
            value={filterState.riskLevel}
            onChange={(e) => onFilterChange({ riskLevel: e.target.value as 'all' | RiskLevel })}
            className="appearance-none cursor-pointer flex items-center gap-2 pl-3.5 pr-8 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] font-semibold text-xs hover:bg-[#E5E7EB]/50 focus:outline-none focus:ring-2 focus:ring-[#111827]"
          >
            <option value="all">All Risks</option>
            <option value="Critical">Critical</option>
            <option value="High">High</option>
            <option value="Moderate">Moderate</option>
            <option value="Low">Low</option>
          </select>
          <Filter className="w-3.5 h-3.5 text-[#6B7280] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        </div>

        {/* Advanced Filters Button */}
        <button
          onClick={onToggleFiltersPanel}
          className={`flex items-center gap-2 px-3.5 py-2 rounded-xl border transition-all cursor-pointer ${
            isFiltersPanelOpen
              ? 'bg-[#111827] text-white border-[#111827] shadow-sm'
              : 'bg-[#F6F7FB] text-[#111827] border-[#E5E7EB] hover:bg-[#E5E7EB]/50'
          }`}
        >
          <SlidersHorizontal className="w-4 h-4" />
          <span>Filters</span>
        </button>
      </div>

      {/* Right Action Toolbar Buttons */}
      <div className="flex items-center gap-2 text-xs font-semibold">
        {/* Locate Me */}
        <button
          onClick={onLocateMe}
          title="Reset map view to operational center"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] hover:bg-[#E5E7EB]/60 transition-all cursor-pointer shadow-2xs"
        >
          <Navigation className="w-3.5 h-3.5 text-[#3B82F6]" />
          <span className="hidden sm:inline">Locate Me</span>
        </button>

        {/* Refresh */}
        <button
          onClick={onRefreshTelemetry}
          title="Refresh AI & Telemetry feeds"
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] hover:bg-[#E5E7EB]/60 transition-all cursor-pointer shadow-2xs"
        >
          <RotateCw className={`w-3.5 h-3.5 text-emerald-600 ${isRefreshing ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh</span>
        </button>

        {/* Simulation (Disabled per requirement) */}
        <button
          disabled
          title="Disaster Simulation Engine (Disabled in Live EOC Node)"
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F3F4F6] border border-[#E5E7EB] text-[#9CA3AF] opacity-60 cursor-not-allowed select-none"
        >
          <Play className="w-3.5 h-3.5 text-[#9CA3AF]" />
          <span>Simulation</span>
        </button>
      </div>
    </div>
  );
};

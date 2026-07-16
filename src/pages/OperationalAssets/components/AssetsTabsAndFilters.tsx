import React from 'react';
import { motion } from 'framer-motion';
import { Users, Truck, Home, Activity, Package, UserCheck, Search, Filter, ArrowUpDown, X } from 'lucide-react';

export type AssetTabType = 'teams' | 'vehicles' | 'shelters' | 'hospitals' | 'equipment' | 'personnel';

interface AssetsTabsAndFiltersProps {
  activeTab: AssetTabType;
  onTabChange: (tab: AssetTabType) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  statusFilter: string;
  onStatusFilterChange: (status: string) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  resultsCount: number;
}

export const AssetsTabsAndFilters: React.FC<AssetsTabsAndFiltersProps> = ({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  sortBy,
  onSortChange,
  resultsCount,
}) => {
  const tabs: Array<{ id: AssetTabType; label: string; icon: React.FC<{ className?: string; strokeWidth?: number }> }> = [
    { id: 'teams', label: 'Teams', icon: Users },
    { id: 'vehicles', label: 'Vehicles', icon: Truck },
    { id: 'shelters', label: 'Shelters', icon: Home },
    { id: 'hospitals', label: 'Hospitals', icon: Activity },
    { id: 'equipment', label: 'Equipment', icon: Package },
    { id: 'personnel', label: 'Personnel', icon: UserCheck },
  ];

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-4 shadow-xs flex flex-col gap-4 select-none">
      {/* Top Row: Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5E7EB] pb-4">
        <div className="flex flex-wrap items-center gap-1.5 bg-[#F3F4F6] p-1.5 rounded-2xl border border-[#E5E7EB]/60">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`relative px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors outline-none cursor-pointer ${
                  isActive ? 'text-[#111827]' : 'text-[#6B7280] hover:text-[#111827]'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeOperationalTab"
                    className="absolute inset-0 bg-[#FFFFFF] rounded-xl shadow-xs border border-[#E5E7EB]"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <Icon className="w-4 h-4" strokeWidth={2} />
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="text-xs font-semibold text-[#6B7280] px-2">
          Showing <span className="text-[#111827] font-bold">{resultsCount}</span> {activeTab.toUpperCase()}
        </div>
      </div>

      {/* Bottom Row: Search, Filter & Sort Toolbar */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Search Bar */}
        <div className="relative flex-1 min-w-[280px]">
          <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2" strokeWidth={2} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={`Search ${activeTab} by name, location, status or mission...`}
            className="w-full bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl pl-10 pr-9 py-2 text-xs font-medium text-[#111827] placeholder-[#9CA3AF] focus:bg-[#FFFFFF] focus:border-[#111827] focus:outline-none transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => onSearchChange('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#111827] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Dropdown Filters & Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Status Filter */}
          <div className="flex items-center gap-1.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl px-3 py-1.5">
            <Filter className="w-3.5 h-3.5 text-[#6B7280]" />
            <span className="text-xs font-medium text-[#6B7280]">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => onStatusFilterChange(e.target.value)}
              className="bg-transparent text-xs font-semibold text-[#111827] focus:outline-none cursor-pointer"
            >
              <option value="All">All Statuses</option>
              <option value="Available">Available</option>
              <option value="Busy">Busy</option>
              <option value="En Route">En Route</option>
              <option value="Offline">Offline</option>
              {activeTab === 'vehicles' && <option value="Dispatched">Dispatched</option>}
              {activeTab === 'vehicles' && <option value="In Use">In Use</option>}
              {activeTab === 'shelters' && <option value="Active">Active</option>}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl px-3 py-1.5">
            <ArrowUpDown className="w-3.5 h-3.5 text-[#6B7280]" />
            <span className="text-xs font-medium text-[#6B7280]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value)}
              className="bg-transparent text-xs font-semibold text-[#111827] focus:outline-none cursor-pointer"
            >
              <option value="Readiness">Readiness</option>
              <option value="ETA">ETA</option>
              <option value="Name">Name</option>
              <option value="Members">Members / Staff</option>
              <option value="LastUpdated">Last Updated</option>
              {activeTab === 'shelters' && <option value="Capacity">Capacity</option>}
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};
export default AssetsTabsAndFilters;

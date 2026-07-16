import React from 'react';
import { Package, MapPin, ArrowRight } from 'lucide-react';
import type { Equipment } from '../../../types';
import { getTeamById, getMissionById } from '../../../services/resourceService';

interface EquipmentCardsGridProps {
  equipmentList: Equipment[];
  onSelectEquipment: (equipment: Equipment) => void;
}

export const EquipmentCardsGrid: React.FC<EquipmentCardsGridProps> = ({ equipmentList, onSelectEquipment }) => {
  if (equipmentList.length === 0) {
    return (
      <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <Package className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
        <h3 className="text-base font-bold text-[#111827]">No Equipment Found</h3>
        <p className="text-xs text-[#6B7280] max-w-md">
          There are currently no equipment items matching your search query or criteria.
        </p>
      </div>
    );
  }

  const getConditionBadge = (condition: Equipment['condition']) => {
    switch (condition) {
      case 'Optimal':
        return 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      case 'Good':
        return 'bg-[#EFF6FF] text-[#3B82F6] border-[#BFDBFE]';
      case 'Needs Service':
        return 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]';
      case 'Critical Wear':
        return 'bg-[#FEE2E2] text-[#EF4444] border-[#FECACA]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]';
    }
  };

  const getAvailabilityBadge = (avail: Equipment['availability']) => {
    switch (avail) {
      case 'Available':
        return 'bg-[#ECFDF5] text-[#10B981] font-bold';
      case 'Deployed':
        return 'bg-[#FEF3C7] text-[#D97706] font-bold';
      case 'Reserved':
        return 'bg-[#EEF2FF] text-[#6366F1] font-bold';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280] font-medium';
    }
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
      {equipmentList.map((eq) => {
        const team = eq.assignedTeamId ? getTeamById(eq.assignedTeamId) : null;
        const mission = eq.currentMissionId ? getMissionById(eq.currentMissionId) : null;

        return (
          <div
            key={eq.id}
            className="bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 text-left group"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB]/80 pb-3.5">
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                  {eq.id} • {eq.category}
                </span>
                <h3 className="text-base font-bold text-[#111827] tracking-tight group-hover:text-[#3B82F6] transition-colors">
                  {eq.name}
                </h3>
              </div>
              <span
                className={`px-2 py-0.5 rounded-md text-xs font-semibold border ${getConditionBadge(
                  eq.condition
                )} shrink-0`}
              >
                {eq.condition}
              </span>
            </div>

            {/* Middle Row */}
            <div className="flex flex-col gap-3">
              {/* Serial Number & Availability */}
              <div className="flex items-center justify-between text-xs bg-[#F9FAFB] px-3 py-2 rounded-xl border border-[#E5E7EB]/60">
                <span className="text-[#6B7280] font-mono">SN: {eq.serialNumber}</span>
                <span className={`px-2 py-0.5 rounded-full text-[11px] ${getAvailabilityBadge(eq.availability)}`}>
                  {eq.availability}
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6B7280]" />
                  Location:
                </span>
                <span className="font-semibold text-[#111827] truncate max-w-[180px]">
                  {eq.location}
                </span>
              </div>

              {/* Assigned Team & Mission */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-[#E5E7EB]/60">
                <div className="flex flex-col gap-0.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <span className="text-[10px] text-[#6B7280]">Assigned Team</span>
                  <span className="font-bold text-[#111827] truncate">
                    {team ? team.name : 'Unassigned Pool'}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <span className="text-[10px] text-[#6B7280]">Active Mission</span>
                  <span className="font-bold text-[#111827] truncate">
                    {mission ? mission.title : 'None'}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="pt-3 border-t border-[#E5E7EB]">
              <button
                onClick={() => onSelectEquipment(eq)}
                className="w-full py-2 px-3 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>Inspect Equipment Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default EquipmentCardsGrid;

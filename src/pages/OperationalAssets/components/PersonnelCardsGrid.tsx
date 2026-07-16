import React from 'react';
import { UserCheck, Phone, ArrowRight, Clock } from 'lucide-react';
import type { Personnel } from '../../../types';
import { getTeamById } from '../../../services/resourceService';

interface PersonnelCardsGridProps {
  personnelList: Personnel[];
  onSelectPersonnel: (personnel: Personnel) => void;
}

export const PersonnelCardsGrid: React.FC<PersonnelCardsGridProps> = ({ personnelList, onSelectPersonnel }) => {
  if (personnelList.length === 0) {
    return (
      <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <UserCheck className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
        <h3 className="text-base font-bold text-[#111827]">No Personnel Found</h3>
        <p className="text-xs text-[#6B7280] max-w-md">
          There are currently no personnel members matching your search query or criteria.
        </p>
      </div>
    );
  }

  const getStatusColor = (status: Personnel['status']) => {
    switch (status) {
      case 'On Duty':
        return 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      case 'Deployed':
        return 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]';
      case 'On Call':
        return 'bg-[#EFF6FF] text-[#3B82F6] border-[#BFDBFE]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]';
    }
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
      {personnelList.map((pers) => {
        const team = pers.assignedTeamId ? getTeamById(pers.assignedTeamId) : null;

        return (
          <div
            key={pers.id}
            className="bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 text-left group"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB]/80 pb-3.5">
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                  {pers.id} • {pers.role}
                </span>
                <h3 className="text-base font-bold text-[#111827] tracking-tight group-hover:text-[#3B82F6] transition-colors">
                  {pers.firstName} {pers.lastName}
                </h3>
                <span className="text-[11px] font-medium text-[#6B7280] truncate max-w-[210px]">
                  {pers.rankOrTitle}
                </span>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusColor(
                  pers.status
                )} shrink-0`}
              >
                {pers.status}
              </span>
            </div>

            {/* Middle Row */}
            <div className="flex flex-col gap-3">
              {/* Shift Schedule */}
              <div className="flex items-center justify-between text-xs bg-[#F9FAFB] px-3 py-2 rounded-xl border border-[#E5E7EB]/60">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-[#3B82F6]" />
                  Active Shift:
                </span>
                <span className="font-bold text-[#111827] truncate max-w-[170px]">
                  {pers.currentShift}
                </span>
              </div>

              {/* Specializations Tags */}
              <div className="flex flex-wrap items-center gap-1.5 pt-1">
                {pers.specialization.map((spec, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 bg-[#F3F4F6] text-[#374151] rounded-md text-[10px] font-semibold"
                  >
                    {spec}
                  </span>
                ))}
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
                  <span className="text-[10px] text-[#6B7280]">Contact Phone</span>
                  <span className="font-semibold text-[#111827] truncate flex items-center gap-1">
                    <Phone className="w-3 h-3" /> {pers.contactNumber}
                  </span>
                </div>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="pt-3 border-t border-[#E5E7EB]">
              <button
                onClick={() => onSelectPersonnel(pers)}
                className="w-full py-2 px-3 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Specialist Roster Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default PersonnelCardsGrid;

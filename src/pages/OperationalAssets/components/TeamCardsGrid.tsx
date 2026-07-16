import React from 'react';
import { Users, Truck, Clock, MapPin, ShieldAlert, ArrowRight, CheckCircle2, Wrench } from 'lucide-react';
import type { Team } from '../../../types';
import { getMissionById, getVehicleById, getActiveIncidents } from '../../../services/resourceService';

interface TeamCardsGridProps {
  teams: Team[];
  onSelectTeam: (team: Team) => void;
  onDispatchTeam: (team: Team) => void;
  onLocateOnMap: (team: Team) => void;
}

export const TeamCardsGrid: React.FC<TeamCardsGridProps> = ({
  teams,
  onSelectTeam,
  onDispatchTeam,
  onLocateOnMap,
}) => {
  if (teams.length === 0) {
    return (
      <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <Users className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
        <h3 className="text-base font-bold text-[#111827]">No Operational Teams Found</h3>
        <p className="text-xs text-[#6B7280] max-w-md">
          There are currently no teams matching your active search query or status filter criteria.
        </p>
      </div>
    );
  }

  const getStatusBadge = (status: Team['status']) => {
    switch (status) {
      case 'Available':
      case 'Staged':
        return 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      case 'En Route':
        return 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]';
      case 'Busy':
        return 'bg-[#FEE2E2] text-[#EF4444] border-[#FECACA]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]';
    }
  };

  const activeIncidents = getActiveIncidents();

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
      {teams.map((team) => {
        const mission = team.currentMissionId ? getMissionById(team.currentMissionId) : null;
        const vehicle = team.assignedVehicleId ? getVehicleById(team.assignedVehicleId) : null;
        const recommendedByIncident = activeIncidents.find((inc) => inc.recommendedTeamIds?.includes(team.id));

        return (
          <div
            key={team.id}
            className={
              recommendedByIncident
                ? 'bg-red-50/30 rounded-2xl border-2 border-red-500 p-5 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 group relative overflow-hidden'
                : 'bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 group'
            }
          >
            {recommendedByIncident ? (
              <div className="bg-red-600 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-t-xl -mt-5 -mx-5 mb-1 flex items-center justify-between shadow-2xs">
                <span className="flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 animate-pulse" />
                  Recommended for Deployment ({recommendedByIncident.type})
                </span>
                <span className="text-[10px] bg-red-700 px-1.5 py-0.5 rounded font-mono">
                  Priority 1
                </span>
              </div>
            ) : null}

            {/* Top Row: Header */}
            <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB]/80 pb-3.5">
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                  {team.id} • {team.type}
                </span>
                <h3 className="text-base font-bold text-[#111827] tracking-tight group-hover:text-[#3B82F6] transition-colors">
                  {team.name}
                </h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                  team.status
                )} flex items-center gap-1.5 shrink-0`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {team.status}
              </span>
            </div>

            {/* Middle Row: Metrics & Specs */}
            <div className="flex flex-col gap-3 text-left">
              {/* Mission */}
              <div className="flex items-center justify-between text-xs bg-[#F9FAFB] px-3 py-2 rounded-xl border border-[#E5E7EB]">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <ShieldAlert className="w-3.5 h-3.5 text-[#3B82F6]" />
                  Mission:
                </span>
                <span className="font-bold text-[#111827] truncate max-w-[170px]">
                  {mission ? mission.title : 'Standby / Unassigned'}
                </span>
              </div>

              {/* Location */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6B7280]" />
                  Location:
                </span>
                <span className="font-semibold text-[#111827] truncate max-w-[180px]">
                  {team.baseLocation}
                </span>
              </div>

              {/* Vehicle & Members */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <Truck className="w-3.5 h-3.5 text-[#6B7280]" />
                  <span className="text-[#6B7280]">Vehicle:</span>
                  <span className="font-bold text-[#111827] truncate">
                    {vehicle ? vehicle.name : 'None'}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <Users className="w-3.5 h-3.5 text-[#6B7280]" />
                  <span className="text-[#6B7280]">Members:</span>
                  <span className="font-bold text-[#111827]">{team.members.length} Staff</span>
                </div>
              </div>

              {/* Readiness & ETA */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex flex-col items-start gap-1 w-[55%]">
                  <div className="flex items-center justify-between w-full text-xs">
                    <span className="font-medium text-[#6B7280]">Readiness</span>
                    <span className="font-bold text-[#111827]">{team.readiness}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        team.readiness >= 95 ? 'bg-[#10B981]' : 'bg-[#3B82F6]'
                      }`}
                      style={{ width: `${team.readiness}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-center gap-1.5 bg-[#F3F4F6] px-2.5 py-1.5 rounded-xl border border-[#E5E7EB]">
                  <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                  <span className="text-xs font-bold text-[#111827]">
                    {team.estimatedArrival || 'On Scene'}
                  </span>
                </div>
              </div>

              {/* Equipment Preview Tags */}
              <div className="flex items-center gap-1.5 flex-wrap pt-1 border-t border-[#E5E7EB]/60">
                <span className="text-[10px] font-semibold text-[#6B7280] uppercase flex items-center gap-1">
                  <Wrench className="w-3 h-3" /> Gear:
                </span>
                {team.assignedEquipmentIds.map((eqId) => (
                  <span
                    key={eqId}
                    className="px-2 py-0.5 bg-[#F3F4F6] text-[#374151] rounded-md text-[10px] font-semibold"
                  >
                    {eqId}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Row: Actions */}
            <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E5E7EB]">
              <button
                onClick={() => onSelectTeam(team)}
                className="flex-1 py-2 px-3 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1 cursor-pointer"
              >
                <span>View Details</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={() => onDispatchTeam(team)}
                disabled={team.status === 'En Route' || team.status === 'Busy'}
                className={`py-2 px-3 rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  team.status === 'En Route' || team.status === 'Busy'
                    ? 'bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed'
                    : 'bg-[#111827] hover:bg-[#1F2937] text-white shadow-xs'
                }`}
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{team.status === 'En Route' ? 'En Route' : 'Dispatch'}</span>
              </button>

              <button
                onClick={() => onLocateOnMap(team)}
                title="Locate on Map"
                className="p-2 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] rounded-xl transition-colors cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default TeamCardsGrid;

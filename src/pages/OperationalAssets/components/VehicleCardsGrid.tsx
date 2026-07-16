import React from 'react';
import { Truck, MapPin, Fuel, Users, ArrowRight } from 'lucide-react';
import type { Vehicle } from '../../../types';
import { getMissionById, getTeamById } from '../../../services/resourceService';

interface VehicleCardsGridProps {
  vehicles: Vehicle[];
  onSelectVehicle: (vehicle: Vehicle) => void;
}

export const VehicleCardsGrid: React.FC<VehicleCardsGridProps> = ({ vehicles, onSelectVehicle }) => {
  if (vehicles.length === 0) {
    return (
      <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <Truck className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
        <h3 className="text-base font-bold text-[#111827]">No Vehicles Found</h3>
        <p className="text-xs text-[#6B7280] max-w-md">
          There are currently no vehicles matching your search query or status filter criteria.
        </p>
      </div>
    );
  }

  const getStatusBadge = (status: Vehicle['status']) => {
    switch (status) {
      case 'Available':
        return 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      case 'Dispatched':
        return 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]';
      case 'In Use':
        return 'bg-[#EFF6FF] text-[#3B82F6] border-[#BFDBFE]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]';
    }
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
      {vehicles.map((vehicle) => {
        const team = vehicle.assignedTeamId ? getTeamById(vehicle.assignedTeamId) : null;
        const mission = vehicle.assignedMissionId ? getMissionById(vehicle.assignedMissionId) : null;

        return (
          <div
            key={vehicle.id}
            className="bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 text-left group"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB]/80 pb-3.5">
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                  {vehicle.id} • {vehicle.callsign}
                </span>
                <h3 className="text-base font-bold text-[#111827] tracking-tight group-hover:text-[#3B82F6] transition-colors">
                  {vehicle.name}
                </h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getStatusBadge(
                  vehicle.status
                )} flex items-center gap-1.5 shrink-0`}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {vehicle.status}
              </span>
            </div>

            {/* Middle Row */}
            <div className="flex flex-col gap-3">
              {/* Type & Location */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6B7280]" />
                  Location:
                </span>
                <span className="font-semibold text-[#111827] truncate max-w-[180px]">
                  {vehicle.location}
                </span>
              </div>

              {/* Fuel Level */}
              <div className="flex flex-col gap-1.5 bg-[#F9FAFB] p-3 rounded-xl border border-[#E5E7EB]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                    <Fuel className="w-3.5 h-3.5 text-[#3B82F6]" />
                    Fuel / Battery
                  </span>
                  <span className="font-bold text-[#111827]">{vehicle.fuelLevel}%</span>
                </div>
                <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      vehicle.fuelLevel >= 90 ? 'bg-[#10B981]' : 'bg-[#F59E0B]'
                    }`}
                    style={{ width: `${vehicle.fuelLevel}%` }}
                  />
                </div>
              </div>

              {/* Capacity */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#6B7280]" />
                  Capacity:
                </span>
                <span className="font-bold text-[#111827]">
                  {vehicle.capacity.passengers} pax {vehicle.capacity.cargoKg ? `• ${vehicle.capacity.cargoKg}kg cargo` : ''}
                </span>
              </div>

              {/* Assigned Team & Mission */}
              <div className="grid grid-cols-2 gap-2 text-xs pt-1 border-t border-[#E5E7EB]/60">
                <div className="flex flex-col gap-0.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <span className="text-[10px] text-[#6B7280]">Assigned Team</span>
                  <span className="font-bold text-[#111827] truncate">
                    {team ? team.name : 'Standby / Pool'}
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
                onClick={() => onSelectVehicle(vehicle)}
                className="w-full py-2 px-3 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Specs & Telemetry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default VehicleCardsGrid;

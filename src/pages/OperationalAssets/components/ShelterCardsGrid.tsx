import React from 'react';
import { Home, MapPin, HeartPulse, Shield, ArrowRight, Phone } from 'lucide-react';
import type { Shelter } from '../../../types';
import { getHospitalById } from '../../../services/resourceService';

interface ShelterCardsGridProps {
  shelters: Shelter[];
  onSelectShelter: (shelter: Shelter) => void;
}

export const ShelterCardsGrid: React.FC<ShelterCardsGridProps> = ({ shelters, onSelectShelter }) => {
  if (shelters.length === 0) {
    return (
      <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <Home className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
        <h3 className="text-base font-bold text-[#111827]">No Shelters Found</h3>
        <p className="text-xs text-[#6B7280] max-w-md">
          There are currently no shelters matching your search query or criteria.
        </p>
      </div>
    );
  }

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
      {shelters.map((shelter) => {
        const hospital = shelter.nearestHospitalId ? getHospitalById(shelter.nearestHospitalId) : null;
        const occupancyRate = Math.round((shelter.currentOccupancy / shelter.capacity) * 100);

        return (
          <div
            key={shelter.id}
            className="bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 text-left group"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB]/80 pb-3.5">
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                  {shelter.id}
                </span>
                <h3 className="text-base font-bold text-[#111827] tracking-tight group-hover:text-[#3B82F6] transition-colors">
                  {shelter.name}
                </h3>
              </div>
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold border bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0] flex items-center gap-1 shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-current" />
                {shelter.status}
              </span>
            </div>

            {/* Middle Row */}
            <div className="flex flex-col gap-3">
              {/* Location */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#6B7280]" />
                  Location:
                </span>
                <span className="font-semibold text-[#111827] truncate max-w-[190px]">
                  {shelter.location}
                </span>
              </div>

              {/* Occupancy Progress */}
              <div className="flex flex-col gap-1.5 bg-[#F9FAFB] p-3 rounded-xl border border-[#E5E7EB]">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#6B7280]">Capacity & Occupancy</span>
                  <span className="font-bold text-[#111827]">
                    {shelter.currentOccupancy} / {shelter.capacity} ({occupancyRate}%)
                  </span>
                </div>
                <div className="w-full h-1.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full ${
                      occupancyRate >= 90 ? 'bg-[#EF4444]' : 'bg-[#10B981]'
                    }`}
                    style={{ width: `${occupancyRate}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-[11px] font-semibold text-[#10B981] pt-0.5">
                  <span>Available Beds:</span>
                  <span className="text-sm font-extrabold">{shelter.availableBeds} beds</span>
                </div>
              </div>

              {/* Medical & Supplies */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-center gap-1.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <HeartPulse className="w-3.5 h-3.5 text-[#EF4444]" />
                  <span className="text-[#6B7280]">Medical:</span>
                  <span className="font-bold text-[#111827] truncate">
                    {shelter.medicalStaffCount} Staff
                  </span>
                </div>
                <div className="flex items-center gap-1.5 bg-[#F9FAFB] p-2 rounded-xl border border-[#E5E7EB]/60">
                  <Shield className="w-3.5 h-3.5 text-[#3B82F6]" />
                  <span className="text-[#6B7280]">Supplies:</span>
                  <span className="font-bold text-[#111827]">{shelter.foodSuppliesDays}d Food</span>
                </div>
              </div>

              {/* Nearest Hospital & Contact */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#E5E7EB]/60">
                <span className="text-[#6B7280] truncate max-w-[160px]">
                  Nearest: <b className="text-[#111827]">{hospital ? hospital.name : 'Unknown'}</b>
                </span>
                <span className="font-semibold text-[#6B7280] flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {shelter.contactPhone}
                </span>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="pt-3 border-t border-[#E5E7EB]">
              <button
                onClick={() => onSelectShelter(shelter)}
                className="w-full py-2 px-3 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Shelter Dashboard</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default ShelterCardsGrid;

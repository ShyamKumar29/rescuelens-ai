import React from 'react';
import { Activity, MapPin, UserCheck, Phone, ArrowRight } from 'lucide-react';
import type { Hospital } from '../../../types';

interface HospitalCardsGridProps {
  hospitals: Hospital[];
  onSelectHospital: (hospital: Hospital) => void;
}

export const HospitalCardsGrid: React.FC<HospitalCardsGridProps> = ({ hospitals, onSelectHospital }) => {
  if (hospitals.length === 0) {
    return (
      <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-12 flex flex-col items-center justify-center text-center gap-3">
        <Activity className="w-10 h-10 text-[#9CA3AF]" strokeWidth={1.5} />
        <h3 className="text-base font-bold text-[#111827]">No Hospitals Found</h3>
        <p className="text-xs text-[#6B7280] max-w-md">
          There are currently no hospitals matching your search query or criteria.
        </p>
      </div>
    );
  }

  const getEmergencyBadge = (status: Hospital['emergencyStatus']) => {
    switch (status) {
      case 'Normal':
        return 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]';
      case 'Elevated Surge':
        return 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]';
      case 'Critical Surge':
      case 'Diversion':
        return 'bg-[#FEE2E2] text-[#EF4444] border-[#FECACA]';
      default:
        return 'bg-[#F3F4F6] text-[#6B7280] border-[#E5E7EB]';
    }
  };

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 select-none">
      {hospitals.map((hospital) => {
        return (
          <div
            key={hospital.id}
            className="bg-[#FFFFFF] rounded-2xl border border-[#E5E7EB] p-5 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between gap-4 text-left group"
          >
            {/* Top Row */}
            <div className="flex items-start justify-between gap-2 border-b border-[#E5E7EB]/80 pb-3.5">
              <div className="flex flex-col items-start gap-0.5">
                <span className="text-[10px] font-bold text-[#6B7280] uppercase tracking-wider">
                  {hospital.id} • {hospital.traumaCapability}
                </span>
                <h3 className="text-base font-bold text-[#111827] tracking-tight group-hover:text-[#3B82F6] transition-colors">
                  {hospital.name}
                </h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${getEmergencyBadge(
                  hospital.emergencyStatus
                )} shrink-0`}
              >
                {hospital.emergencyStatus}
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
                  {hospital.location}
                </span>
              </div>

              {/* Beds Availability */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex flex-col gap-1 bg-[#F9FAFB] p-3 rounded-xl border border-[#E5E7EB]">
                  <span className="text-[10px] font-medium text-[#6B7280]">Emergency Beds</span>
                  <div className="text-base font-extrabold text-[#111827]">
                    {hospital.availableEmergencyBeds} <span className="text-xs font-normal text-[#6B7280]">/ {hospital.totalEmergencyBeds}</span>
                  </div>
                </div>

                <div className="flex flex-col gap-1 bg-[#F9FAFB] p-3 rounded-xl border border-[#E5E7EB]">
                  <span className="text-[10px] font-medium text-[#6B7280]">ICU Beds Ready</span>
                  <div className="text-base font-extrabold text-[#10B981]">
                    {hospital.availableIcuBeds} <span className="text-xs font-normal text-[#6B7280]">/ {hospital.totalIcuBeds}</span>
                  </div>
                </div>
              </div>

              {/* Medical Staff */}
              <div className="flex items-center justify-between text-xs bg-[#F9FAFB] px-3 py-2 rounded-xl border border-[#E5E7EB]/60">
                <span className="font-medium text-[#6B7280] flex items-center gap-1.5">
                  <UserCheck className="w-3.5 h-3.5 text-[#3B82F6]" />
                  Active Medical Staff:
                </span>
                <span className="font-bold text-[#111827]">
                  {hospital.doctorCount} Docs • {hospital.nurseCount} Nurses
                </span>
              </div>

              {/* Helipad & Contact */}
              <div className="flex items-center justify-between text-xs pt-1 border-t border-[#E5E7EB]/60">
                <span className={`text-[11px] font-semibold ${hospital.helipadAvailable ? 'text-[#10B981]' : 'text-[#6B7280]'}`}>
                  {hospital.helipadAvailable ? '✓ Helipad Active' : 'No Helipad'}
                </span>
                <span className="font-semibold text-[#6B7280] flex items-center gap-1">
                  <Phone className="w-3 h-3" /> {hospital.contactPhone}
                </span>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="pt-3 border-t border-[#E5E7EB]">
              <button
                onClick={() => onSelectHospital(hospital)}
                className="w-full py-2 px-3 bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#111827] text-xs font-semibold rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>View Hospital Telemetry</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default HospitalCardsGrid;

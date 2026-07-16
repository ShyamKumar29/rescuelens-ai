import React from 'react';
import { Users, Truck, Home, Activity, UserCheck, Package } from 'lucide-react';
import {
  getTeams,
  getAvailableVehicles,
  getVehicles,
  getAvailableShelters,
  getHospitals,
  getPersonnel,
  getEquipment,
} from '../../../services/resourceService';

export const AssetsSummaryRow: React.FC = () => {
  const teams = getTeams();
  const activeTeamsCount = teams.filter((t) => t.status === 'Busy' || t.status === 'En Route').length;
  const totalTeamsCount = teams.length;

  const availableVehiclesCount = getAvailableVehicles().length;
  const totalVehiclesCount = getVehicles().length;

  const availableSheltersCount = getAvailableShelters().length;
  const totalBedsAvailable = getAvailableShelters().reduce((acc, s) => acc + s.availableBeds, 0);

  const hospitalsReadyCount = getHospitals().length;
  const totalIcuBeds = getHospitals().reduce((acc, h) => acc + h.availableIcuBeds, 0);

  const personnelCount = getPersonnel().filter((p) => p.status === 'On Duty' || p.status === 'Deployed').length;
  const totalPersonnel = getPersonnel().length;

  const equipmentReadyCount = getEquipment().filter((e) => e.availability === 'Available').length;
  const totalEquipment = getEquipment().length;

  const summaryCards = [
    {
      label: 'Active Teams',
      value: `${activeTeamsCount} / ${totalTeamsCount}`,
      trend: `${totalTeamsCount - activeTeamsCount} Available / Staged`,
      icon: Users,
      badgeColor: 'text-[#3B82F6] bg-[#EFF6FF]',
    },
    {
      label: 'Available Vehicles',
      value: `${availableVehiclesCount}`,
      trend: `${totalVehiclesCount} Total Fleet Units`,
      icon: Truck,
      badgeColor: 'text-[#10B981] bg-[#ECFDF5]',
    },
    {
      label: 'Available Shelters',
      value: `${availableSheltersCount}`,
      trend: `${totalBedsAvailable} Open Emergency Beds`,
      icon: Home,
      badgeColor: 'text-[#8B5CF6] bg-[#F5F3FF]',
    },
    {
      label: 'Hospitals Ready',
      value: `${hospitalsReadyCount}`,
      trend: `${totalIcuBeds} Available ICU Beds`,
      icon: Activity,
      badgeColor: 'text-[#F59E0B] bg-[#FEF3C7]',
    },
    {
      label: 'Personnel On Duty',
      value: `${personnelCount}`,
      trend: `${totalPersonnel} Total Specialist Roster`,
      icon: UserCheck,
      badgeColor: 'text-[#06B6D4] bg-[#ECFEFF]',
    },
    {
      label: 'Equipment Ready',
      value: `${equipmentReadyCount}`,
      trend: `${totalEquipment - equipmentReadyCount} Currently Deployed`,
      icon: Package,
      badgeColor: 'text-[#6366F1] bg-[#EEF2FF]',
    },
  ];

  return (
    <div className="w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 select-none">
      {summaryCards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div
            key={idx}
            className="bg-[#FFFFFF] rounded-2xl p-4 border border-[#E5E7EB] shadow-xs hover:shadow-sm transition-all duration-200 flex flex-col justify-between gap-3 text-left"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                {card.label}
              </span>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.badgeColor}`}>
                <Icon className="w-4 h-4" strokeWidth={2.2} />
              </div>
            </div>
            <div>
              <div className="text-2xl font-extrabold text-[#111827] tracking-tight">
                {card.value}
              </div>
              <div className="text-[11px] font-medium text-[#6B7280] mt-0.5 truncate">
                {card.trend}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default AssetsSummaryRow;

import React from 'react';
import { AlertTriangle, Home, BellRing, PhoneCall } from 'lucide-react';

export const CitizenTopSummaryCards: React.FC = () => {
  const summaryItems = [
    {
      id: 'risk',
      title: 'Current Risk',
      value: 'Moderate (Level 2/5)',
      description: 'River Basin Flood Watch active across Sector 4.',
      icon: AlertTriangle,
      badgeColor: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
      iconBg: 'bg-[#FEF2F2] text-[#EF4444]',
    },
    {
      id: 'shelter',
      title: 'Nearby Shelter',
      value: 'Central Community Gym',
      description: '0.8 mi away • 140 beds available & hot meals.',
      icon: Home,
      badgeColor: 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]',
      iconBg: 'bg-[#ECFDF5] text-[#10B981]',
    },
    {
      id: 'alert',
      title: 'Latest Alert',
      value: 'Flash Flood Warning',
      description: 'Avoid low-lying underpasses until 20:00 EST.',
      icon: BellRing,
      badgeColor: 'bg-[#FEE2E2] text-[#DC2626] border-[#FECACA]',
      iconBg: 'bg-[#EFF6FF] text-[#3B82F6]',
    },
    {
      id: 'contacts',
      title: 'Emergency Contacts',
      value: '911 Direct Life Safety',
      description: 'EOC Citizen Helpline: +1-800-RESCUE-AI (Ext 4)',
      icon: PhoneCall,
      badgeColor: 'bg-[#F3F4F6] text-[#374151] border-[#E5E7EB]',
      iconBg: 'bg-[#F3F4F6] text-[#111827]',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 select-none">
      {summaryItems.map((item) => {
        const Icon = item.icon;
        return (
          <div
            key={item.id}
            className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-3 transition-all hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                {item.title}
              </span>
              <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${item.iconBg}`}>
                <Icon className="w-4 h-4" strokeWidth={2.2} />
              </div>
            </div>

            <div>
              <div className="text-base font-bold text-[#111827] mb-1">
                {item.value}
              </div>
              <p className="text-xs text-[#6B7280] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default CitizenTopSummaryCards;

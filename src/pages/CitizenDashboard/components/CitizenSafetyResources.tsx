import React from 'react';
import { Home, Phone, HeartPulse, MapPin, ExternalLink } from 'lucide-react';

export const CitizenSafetyResources: React.FC = () => {
  const resourceCards = [
    {
      id: 'shelter',
      title: 'Nearby Shelter',
      heading: 'Central EOC Community Gym',
      description: '100 East Main St • Open 24/7. Hot meals, medical triage, and sleeping cots available for all displaced residents and pets.',
      icon: Home,
      iconColor: 'text-[#10B981] bg-[#ECFDF5]',
      actionText: 'View Shelter Details & Directions',
    },
    {
      id: 'numbers',
      title: 'Emergency Numbers',
      heading: '24/7 Citizen Help Directory',
      description: 'Immediate Life Safety: 911 • Regional EOC Helpline: +1-800-RESCUE-AI • Poison Control Center: 1-800-222-1222 • Road Conditions: 511.',
      icon: Phone,
      iconColor: 'text-[#EF4444] bg-[#FEF2F2]',
      actionText: 'Quick Tap Direct Dial',
    },
    {
      id: 'first-aid',
      title: 'First Aid Tips',
      heading: 'Immediate Field Triage',
      description: 'CPR: 30 chest compressions to 2 rescue breaths • Severe Bleeding: Apply direct firm pressure with clean cloth • Burns: Flush with cool water.',
      icon: HeartPulse,
      iconColor: 'text-[#3B82F6] bg-[#EFF6FF]',
      actionText: 'Read Full First Aid Manual',
    },
    {
      id: 'evac',
      title: 'Evacuation Guide',
      heading: 'Know Your Sector Routes',
      description: 'Grab your 72-hour Go-Bag (Water, prescriptions, flashlight, power bank). Follow designated blue evacuation signs heading away from flood basins.',
      icon: MapPin,
      iconColor: 'text-[#D97706] bg-[#FEF3C7]',
      actionText: 'Download Sector 4 Evacuation Map',
    },
  ];

  return (
    <div className="flex flex-col gap-4 select-none">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-[#111827] tracking-tight">
          Safety Resources & Emergency Guides
        </h3>
        <span className="text-xs font-semibold text-[#6B7280]">
          Prepared by RescueLens EOC Citizen Safety Command
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {resourceCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.id}
              className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-5 shadow-xs flex flex-col justify-between gap-4 transition-all hover:shadow-sm"
            >
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#6B7280] uppercase tracking-wider">
                    {card.title}
                  </span>
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${card.iconColor}`}>
                    <Icon className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                </div>

                <div>
                  <div className="text-sm font-bold text-[#111827] mb-1.5">
                    {card.heading}
                  </div>
                  <p className="text-xs text-[#4B5563] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-[#F3F4F6]">
                <span className="text-xs font-bold text-[#111827] flex items-center gap-1 hover:underline cursor-pointer">
                  <span>{card.actionText}</span>
                  <ExternalLink className="w-3 h-3 text-[#6B7280]" />
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CitizenSafetyResources;

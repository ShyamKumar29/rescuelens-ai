import React from 'react';
import { motion } from 'framer-motion';
import { Inbox, CheckCircle2, Archive, type LucideIcon } from 'lucide-react';

export type CaseManagementTabType = 'incoming' | 'verified' | 'resolved';

interface CaseManagementTabsProps {
  activeTab: CaseManagementTabType;
  onTabChange: (tab: CaseManagementTabType) => void;
}

export const CaseManagementTabs: React.FC<CaseManagementTabsProps> = ({
  activeTab,
  onTabChange,
}) => {
  const tabs: Array<{ id: CaseManagementTabType; label: string; icon: LucideIcon }> = [
    { id: 'incoming', label: 'Incoming Reports', icon: Inbox },
    { id: 'verified', label: 'Verified Cases', icon: CheckCircle2 },
    { id: 'resolved', label: 'Resolved Cases', icon: Archive },
  ];

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-4 shadow-xs select-none">
      <div className="flex flex-wrap items-center gap-1.5 bg-[#F3F4F6] p-1.5 rounded-2xl border border-[#E5E7EB]/60 w-fit">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`relative px-5 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 transition-colors outline-none cursor-pointer ${
                isActive ? 'text-[#111827]' : 'text-[#6B7280] hover:text-[#111827]'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="caseManagementActiveTab"
                  className="absolute inset-0 bg-[#FFFFFF] rounded-xl shadow-xs border border-[#E5E7EB]"
                  transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <Icon
                  className={`w-4 h-4 transition-colors ${
                    isActive ? 'text-[#111827]' : 'text-[#6B7280]'
                  }`}
                  strokeWidth={2}
                />
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
export default CaseManagementTabs;

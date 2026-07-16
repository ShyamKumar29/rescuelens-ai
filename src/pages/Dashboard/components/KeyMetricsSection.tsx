import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertOctagon, FileCheck2, Users, Home } from 'lucide-react';
import { KEY_METRICS_DATA } from '../dashboardData';
import { clsx } from 'clsx';
import { subscribeToDataChanges, getActiveIncidents, getIncidents, getShelters } from '../../../services/resourceService';

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  AlertOctagon,
  FileCheck2,
  Users,
  Home,
};

const ACCENT_CLASSES = {
  red: {
    bg: 'bg-red-50',
    text: 'text-[#EF4444]',
    border: 'border-red-100',
    indicator: 'bg-[#EF4444]',
    badgeBg: 'bg-red-50 text-red-700 border-red-200',
  },
  blue: {
    bg: 'bg-blue-50',
    text: 'text-[#2563EB]',
    border: 'border-blue-100',
    indicator: 'bg-[#2563EB]',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
  },
  orange: {
    bg: 'bg-amber-50',
    text: 'text-[#F59E0B]',
    border: 'border-amber-100',
    indicator: 'bg-[#F59E0B]',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  green: {
    bg: 'bg-emerald-50',
    text: 'text-[#22C55E]',
    border: 'border-emerald-100',
    indicator: 'bg-[#22C55E]',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
};

export const KeyMetricsSection: React.FC = () => {
  const [, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => setTick((t) => t + 1));
    const handleEvent = () => setTick((t) => t + 1);
    window.addEventListener('rescuelens-data-change', handleEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('rescuelens-data-change', handleEvent);
    };
  }, []);

  const activeIncidents = getActiveIncidents();
  const allIncidents = getIncidents();
  const shelters = getShelters();

  const criticalCount = activeIncidents.filter((i) => i.status === 'Critical').length;
  const verifiedCount = allIncidents.length;
  const totalCitizensAtRisk = activeIncidents.reduce((sum, i) => sum + (i.affectedPopulationEstimated || 0), 0);
  const availableSheltersCount = shelters.filter((s) => (s.capacity || 0) > (s.currentOccupancy || 0)).length;

  return (
    <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {KEY_METRICS_DATA.map((card, index) => {
        const IconComponent = ICON_MAP[card.icon] || AlertOctagon;
        const styles = ACCENT_CLASSES[card.accent];

        let dynamicValue = '0';
        let dynamicTrend = card.trend;

        if (card.title.includes('Critical')) {
          dynamicValue = `${criticalCount}`;
          dynamicTrend = criticalCount === 0 ? 'No Critical Cases' : `+${criticalCount} Active`;
        } else if (card.title.includes('Verified')) {
          dynamicValue = `${verifiedCount}`;
          dynamicTrend = verifiedCount === 0 ? 'No Verified Reports' : `${verifiedCount} Total Cases`;
        } else if (card.title.includes('Citizens')) {
          dynamicValue = totalCitizensAtRisk.toLocaleString();
          dynamicTrend = totalCitizensAtRisk === 0 ? '0 Affected Population' : 'Affected Population';
        } else if (card.title.includes('Shelters')) {
          dynamicValue = `${availableSheltersCount}`;
          dynamicTrend = shelters.length === 0 ? 'No Shelters Configured' : `${availableSheltersCount}/${shelters.length} Standby`;
        }

        return (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: index * 0.06, ease: 'easeOut' }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className="w-full bg-[#FFFFFF] rounded-[24px] p-6 border border-[#E5E7EB] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md hover:border-[#D1D5DB] transition-all duration-200 flex flex-col justify-between relative overflow-hidden group cursor-pointer"
          >
            {/* Top accent bar indicator */}
            <div
              className={clsx(
                'absolute top-0 left-6 right-6 h-1 rounded-b-full transition-opacity duration-200 opacity-80 group-hover:opacity-100',
                styles.indicator
              )}
            />

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                  {card.title}
                </p>
                <h3 className="text-3xl font-bold text-[#111827] mt-2 tracking-tight">
                  {dynamicValue}
                </h3>
              </div>

              <div
                className={clsx(
                  'w-12 h-12 rounded-2xl flex items-center justify-center border shrink-0 transition-transform duration-200 group-hover:scale-105',
                  styles.bg,
                  styles.text,
                  styles.border
                )}
              >
                <IconComponent className="w-6 h-6" />
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#F3F4F6]">
              <span
                className={clsx(
                  'text-xs font-semibold px-2.5 py-1 rounded-full border tracking-wide',
                  styles.badgeBg
                )}
              >
                {dynamicTrend}
              </span>
              <span className="text-[11px] text-[#6B7280] font-medium">
                Live Feed
              </span>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

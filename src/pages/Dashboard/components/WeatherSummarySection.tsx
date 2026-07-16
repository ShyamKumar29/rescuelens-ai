import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CloudRain, Waves, Thermometer, Wind } from 'lucide-react';
import { WEATHER_SUMMARY_DATA } from '../dashboardData';
import { clsx } from 'clsx';
import { getActiveIncidents, subscribeToDataChanges } from '../../../services/resourceService';

const WEATHER_ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  CloudRain,
  Waves,
  Thermometer,
  Wind,
};

const WEATHER_COLOR_CLASSES: Record<string, { bg: string; text: string; border: string }> = {
  rainfall: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-100' },
  'river-level': { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-100' },
  temperature: { bg: 'bg-amber-50', text: 'text-amber-600', border: 'border-amber-100' },
  'wind-speed': { bg: 'bg-indigo-50', text: 'text-indigo-600', border: 'border-indigo-100' },
};

export const WeatherSummarySection: React.FC = () => {
  const [, setTick] = useState<number>(0);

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

  return (
    <div className="w-full grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {WEATHER_SUMMARY_DATA.map((item, index) => {
        const IconComponent = WEATHER_ICON_MAP[item.icon] || CloudRain;
        const styles = WEATHER_COLOR_CLASSES[item.id] || { bg: 'bg-gray-50', text: 'text-gray-600', border: 'border-gray-100' };

        let dynamicValue = item.value;
        let dynamicTrend = item.trend;

        if (activeIncidents.length === 0) {
          if (item.id === 'rainfall') {
            dynamicValue = '0.0 mm/h';
            dynamicTrend = 'Normal';
          } else if (item.id === 'river-level') {
            dynamicValue = '3.2 m';
            dynamicTrend = 'Baseline';
          } else if (item.id === 'temperature') {
            dynamicValue = '64°F / 18°C';
            dynamicTrend = 'Stable';
          } else if (item.id === 'wind-speed') {
            dynamicValue = '6 mph N';
            dynamicTrend = 'Calm';
          }
        }

        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: index * 0.05, ease: 'easeOut' }}
            whileHover={{ y: -3, transition: { duration: 0.18 } }}
            className="bg-[#FFFFFF] rounded-[20px] p-4 border border-[#E5E7EB] shadow-2xs hover:shadow-sm transition-all duration-200 flex items-center justify-between gap-3 cursor-pointer select-none"
          >
            <div className="flex items-center gap-3">
              <div
                className={clsx(
                  'w-11 h-11 rounded-2xl flex items-center justify-center border shrink-0',
                  styles.bg,
                  styles.text,
                  styles.border
                )}
              >
                <IconComponent className="w-5 h-5" />
              </div>

              <div>
                <p className="text-xs font-semibold text-[#6B7280] uppercase tracking-wider">
                  {item.label}
                </p>
                <p className="text-lg font-bold text-[#111827] mt-0.5 tracking-tight">
                  {dynamicValue}
                </p>
              </div>
            </div>

            <div
              className={clsx(
                'px-2 py-1 rounded-lg text-xs font-semibold shrink-0 border',
                dynamicTrend === 'Normal' || dynamicTrend === 'Baseline' || dynamicTrend === 'Stable' || dynamicTrend === 'Calm'
                  ? 'bg-gray-50 text-gray-600 border-gray-200'
                  : item.trendUp
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200'
              )}
            >
              {dynamicTrend}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

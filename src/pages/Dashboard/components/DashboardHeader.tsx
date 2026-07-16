import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export const DashboardHeader: React.FC = () => {
  const [currentTime, setCurrentTime] = useState<string>('09:42 AM');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const formatted = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
      });
      setCurrentTime(formatted);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="w-full flex flex-col sm:flex-row sm:items-center sm:justify-between pb-6 border-b border-[#E5E7EB] gap-4"
    >
      <div>
        <h1 className="text-2xl font-bold text-[#111827] tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-[#6B7280] font-normal mt-1">
          Real-time disaster intelligence and decision support
        </p>
      </div>

      <div className="flex flex-col sm:items-end justify-center bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl px-4 py-2.5 shadow-2xs self-start sm:self-auto">
        <div className="text-base font-semibold text-[#111827] font-mono tracking-tight">
          {currentTime}
        </div>
        <div className="flex items-center gap-2 mt-1">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#22C55E] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#22C55E]"></span>
          </span>
          <span className="text-xs font-semibold text-[#22C55E] uppercase tracking-wider">
            System Healthy
          </span>
        </div>
      </div>
    </motion.div>
  );
};

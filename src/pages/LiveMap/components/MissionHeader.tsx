import React, { useState, useEffect } from 'react';
import { Activity, ShieldCheck, Radio } from 'lucide-react';

interface MissionHeaderProps {
  monitoredRegionsCount: number;
}

export const MissionHeader: React.FC<MissionHeaderProps> = ({ monitoredRegionsCount }) => {
  const [currentTime, setCurrentTime] = useState<string>(() =>
    new Date().toLocaleTimeString('en-US', { hour12: false }) + ' UTC'
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('en-US', { hour12: false }) + ' UTC');
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E5E7EB] px-6 py-4 mb-4 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] select-none">
      {/* Left Title & Subtitle */}
      <div>
        <div className="flex items-center gap-2.5">
          <div className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-ping" />
          <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#111827] flex items-center gap-2 font-mono uppercase">
            <span>Mission Control</span>
            <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-[#F6F7FB] border border-[#E5E7EB] text-[#6B7280] normal-case font-sans">
              EOC Live Node
            </span>
          </h1>
        </div>
        <p className="text-xs md:text-sm text-[#6B7280] font-medium mt-1">
          Live operational intelligence and AI-assisted emergency coordination
        </p>
      </div>

      {/* Right Telemetry & Status Badges */}
      <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs font-semibold">
        {/* Live Clock */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] font-mono tracking-wider shadow-2xs">
          <Radio className="w-3.5 h-3.5 text-[#3B82F6] animate-pulse" />
          <span>{currentTime}</span>
        </div>

        {/* Monitored Regions Badge */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] shadow-2xs">
          <Activity className="w-3.5 h-3.5 text-[#6B7280]" />
          <span>Monitoring <strong className="text-[#111827]">{monitoredRegionsCount} Regions</strong></span>
        </div>

        {/* Healthy System Status */}
        <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 shadow-2xs">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
          </span>
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="font-bold uppercase tracking-wider text-[11px]">System Healthy</span>
        </div>
      </div>
    </div>
  );
};

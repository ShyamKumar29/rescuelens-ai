import React from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  CloudRain,
  Activity,
  Satellite,
  Users,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import type { AICommanderIncidentData } from '../types';
import { REUSABLE_SIMULATION_INCIDENT } from '../mockSimulationData';

interface ReasoningTimelineProps {
  incident?: AICommanderIncidentData;
}

export const ReasoningTimeline: React.FC<ReasoningTimelineProps> = ({
  incident = REUSABLE_SIMULATION_INCIDENT,
}) => {
  const events = incident.reasoningTimeline || REUSABLE_SIMULATION_INCIDENT.reasoningTimeline!;

  const getTimelineIcon = (iconName?: string) => {
    switch (iconName) {
      case 'CloudRain':
        return <CloudRain className="w-4 h-4 text-blue-600" />;
      case 'Activity':
        return <Activity className="w-4 h-4 text-emerald-600" />;
      case 'Satellite':
        return <Satellite className="w-4 h-4 text-purple-600" />;
      case 'Users':
        return <Users className="w-4 h-4 text-amber-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-4 h-4 text-emerald-600" />;
      default:
        return <CheckCircle2 className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: 0.1, ease: 'easeOut' }}
      className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-6 sm:p-7 shadow-[0_8px_30px_rgba(0,0,0,0.04)] select-none mt-0 space-y-6"
    >
      {/* Section Header */}
      <div className="flex items-center justify-between pb-5 border-b border-[#F3F4F6]">
        <div className="flex items-start gap-3.5">
          <div className="p-3 rounded-2xl bg-blue-50 border border-blue-100 text-blue-700 shrink-0 mt-0.5">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block">
              Explainable AI (XAI) Section 3
            </span>
            <h3 className="text-lg font-black text-[#111827] mt-0.5 tracking-tight font-mono">
              AI Reasoning Timeline
            </h3>
            <p className="text-xs text-[#6B7280] font-medium mt-1">
              Chronological synthesis showing how telemetry vectors converged to establish certainty.
            </p>
          </div>
        </div>

        <span className="hidden sm:inline-block text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200 font-mono">
          Investigation Complete &bull; {events.length} Milestones
        </span>
      </div>

      {/* Vertical Investigation Timeline */}
      <div className="relative pl-3 sm:pl-6 pt-2">
        {/* Animated Connector Line */}
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'calc(100% - 40px)' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeInOut' }}
          className="absolute left-[27px] sm:left-[39px] top-6 w-[2px] bg-gradient-to-b from-blue-500 via-purple-500 to-emerald-500"
        />

        <div className="space-y-6">
          {events.map((evt, index) => {
            const isLast = index === events.length - 1;

            return (
              <motion.div
                key={evt.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.35, delay: index * 0.12 }}
                className="relative flex items-start gap-4 sm:gap-5 group"
              >
                {/* Timeline Node Icon */}
                <div
                  className={`relative z-10 w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border-2 shadow-sm transition-all duration-200 ${
                    isLast
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-700 scale-110 shadow-md ring-4 ring-emerald-100'
                      : 'bg-white border-[#E5E7EB] group-hover:border-purple-400 group-hover:bg-purple-50/50'
                  }`}
                >
                  {getTimelineIcon(evt.iconName)}
                </div>

                {/* Event Content Card */}
                <div
                  className={`flex-1 p-4 sm:p-5 rounded-2xl border transition-all ${
                    isLast
                      ? 'bg-emerald-50/40 border-emerald-300 shadow-2xs'
                      : 'bg-[#F6F7FB] border-[#E5E7EB] group-hover:bg-white group-hover:border-gray-300 group-hover:shadow-2xs'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                    <span className="text-xs sm:text-sm font-black text-[#111827] font-mono uppercase tracking-tight">
                      {evt.title}
                    </span>
                    <span
                      className={`text-xs font-black px-2.5 py-0.5 rounded-lg font-mono self-start sm:self-auto ${
                        isLast
                          ? 'bg-emerald-600 text-white'
                          : 'bg-[#111827] text-white shadow-2xs'
                      }`}
                    >
                      {evt.time}
                    </span>
                  </div>

                  <p className="text-xs font-medium text-[#374151] leading-relaxed">
                    {evt.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

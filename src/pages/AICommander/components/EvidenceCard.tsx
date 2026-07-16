import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Satellite,
  CloudRain,
  Activity,
  Users,
  Database,
  ShieldAlert,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  AlertTriangle,
  Info,
} from 'lucide-react';
import type { EvidenceItemData } from '../types';

interface EvidenceCardProps {
  item: EvidenceItemData;
}

export const EvidenceCard: React.FC<EvidenceCardProps> = ({ item }) => {
  const [isExpanded, setIsExpanded] = useState<boolean>(false);

  const getSourceIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Satellite':
        return <Satellite className="w-5 h-5 text-purple-600" />;
      case 'CloudRain':
        return <CloudRain className="w-5 h-5 text-blue-600" />;
      case 'Activity':
        return <Activity className="w-5 h-5 text-emerald-600" />;
      case 'Users':
        return <Users className="w-5 h-5 text-amber-600" />;
      case 'Database':
        return <Database className="w-5 h-5 text-cyan-600" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5 text-red-600" />;
      default:
        return <Info className="w-5 h-5 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    if (status === 'Verified' || status === 'Triangulated') {
      return (
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold font-mono">
          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    if (status === 'Critical') {
      return (
        <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-50 border border-red-200 text-red-800 text-[11px] font-bold font-mono">
          <AlertTriangle className="w-3.5 h-3.5 text-red-600 shrink-0" />
          <span>{status}</span>
        </span>
      );
    }
    return (
      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-blue-50 border border-blue-200 text-blue-800 text-[11px] font-bold font-mono">
        <Info className="w-3.5 h-3.5 text-blue-600 shrink-0" />
        <span>{status}</span>
      </span>
    );
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={`rounded-2xl border transition-all select-none overflow-hidden ${
        isExpanded
          ? 'bg-white border-purple-300 shadow-md ring-1 ring-purple-100'
          : 'bg-white border-[#E5E7EB] hover:border-gray-300 shadow-2xs hover:shadow-sm'
      }`}
    >
      {/* Clickable Header/Summary Card Area */}
      <div
        onClick={() => setIsExpanded(!isExpanded)}
        className="p-5 sm:p-6 cursor-pointer flex flex-col justify-between h-full"
      >
        <div>
          <div className="flex items-start justify-between gap-3 mb-3.5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] shrink-0">
                {getSourceIcon(item.iconName)}
              </div>
              <div>
                <h4 className="text-sm sm:text-base font-black text-[#111827] tracking-tight font-mono">
                  {item.title}
                </h4>
                <span className="text-[11px] text-[#6B7280] font-medium block mt-0.5 font-mono">
                  {item.timestamp}
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              {getStatusBadge(item.status)}
              <span className="text-[11px] font-black text-[#111827] font-mono">
                Confidence: <span className="text-emerald-600">{item.confidence}%</span>
              </span>
            </div>
          </div>

          <p className="text-xs font-medium text-[#374151] leading-relaxed">
            {item.summary}
          </p>
        </div>

        <div className="mt-4 pt-3 border-t border-[#F3F4F6] flex items-center justify-between text-[11px] font-bold text-[#6B7280] hover:text-[#111827]">
          <span>{isExpanded ? 'Hide Raw Evidence' : 'View Raw Evidence & Telemetry'}</span>
          {isExpanded ? (
            <ChevronUp className="w-4 h-4 text-purple-600" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </div>
      </div>

      {/* Expanded Accordion Area with Detailed Evidence */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-[#E5E7EB] bg-[#F6F7FB]/70"
          >
            <div className="p-5 sm:p-6 space-y-3.5 text-xs">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#6B7280] font-mono block mb-2">
                  Verified Data Points
                </span>
                <ul className="space-y-1.5">
                  {item.expandedDetails.dataPoints.map((dp, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-[#111827] font-bold bg-white p-2.5 rounded-xl border border-[#E5E7EB]"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-600 mt-1.5 shrink-0" />
                      <span>{dp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1 font-mono">
                <div className="p-3 rounded-xl bg-white border border-[#E5E7EB]">
                  <span className="text-[9px] font-bold uppercase text-[#6B7280] block">
                    Verification Source
                  </span>
                  <span className="text-[11px] font-bold text-[#111827] block mt-0.5 truncate">
                    {item.expandedDetails.verificationSource}
                  </span>
                </div>

                {item.expandedDetails.rawSensorValue && (
                  <div className="p-3 rounded-xl bg-white border border-[#E5E7EB]">
                    <span className="text-[9px] font-bold uppercase text-[#6B7280] block">
                      Raw Telemetry Value
                    </span>
                    <span className="text-[11px] font-bold text-purple-700 block mt-0.5 truncate">
                      {item.expandedDetails.rawSensorValue}
                    </span>
                  </div>
                )}
              </div>

              {item.expandedDetails.crossCheckedWith && (
                <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-purple-900 font-medium text-[11px] flex items-center gap-2">
                  <span className="font-bold font-mono">Cross-Checked:</span>
                  <span>{item.expandedDetails.crossCheckedWith}</span>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

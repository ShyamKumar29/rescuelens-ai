import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Bot,
  Sparkles,
  Image as ImageIcon,
  Video,
  HelpCircle,
  Archive,
} from 'lucide-react';
import type { CitizenReport } from '../../../types';

interface CaseReportCardProps {
  report: CitizenReport;
  activeTab: 'incoming' | 'verified' | 'resolved';
  onVerify?: (id: string) => void;
  onReject?: (id: string) => void;
  onResolve?: (id: string) => void;
}

export const CaseReportCard: React.FC<CaseReportCardProps> = ({
  report,
  activeTab,
  onVerify,
  onReject,
  onResolve,
}) => {
  const [showTooltip, setShowTooltip] = useState<boolean>(false);

  const conf = report.aiConfidence || 75;
  const isHigh = conf >= 90;
  const isMedium = conf >= 60 && conf < 90;
  const isLow = conf < 60;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.22 }}
      className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs flex flex-col gap-5 transition-all hover:shadow-sm select-none"
    >
      {/* Top Header Row */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-[#F3F4F6] pb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs ${
              isHigh
                ? 'bg-[#ECFDF5] text-[#10B981] border border-[#A7F3D0]'
                : isMedium
                ? 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]'
                : 'bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]'
            }`}
          >
            <AlertTriangle className="w-5 h-5" strokeWidth={2.2} />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-extrabold text-[#111827]">
                {report.disasterType}
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-bold uppercase bg-[#F3F4F6] text-[#6B7280]">
                {report.id}
              </span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mt-0.5">
              <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
              <span>Reported {report.timestamp}</span>
              {report.verifiedTimestamp && (
                <span className="text-[#10B981] font-semibold">• {report.verifiedTimestamp}</span>
              )}
            </div>
          </div>
        </div>

        {/* AI Confidence Badge & Tooltip Wrapper */}
        <div className="flex flex-wrap items-center gap-2 relative">
          {/* High Confidence Badge */}
          {isHigh && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#ECFDF5] border border-[#A7F3D0] text-[#10B981] font-bold text-xs rounded-xl shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Confidence: {conf}% • Verified</span>
            </div>
          )}

          {/* Medium Confidence Badge */}
          {isMedium && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FEF3C7] border border-[#FDE68A] text-[#D97706] font-bold text-xs rounded-xl shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Confidence: {conf}% • Review Required</span>
            </div>
          )}

          {/* Low Confidence Badge + Needs Attention Pill */}
          {isLow && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] font-bold text-xs rounded-xl shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI Confidence: {conf}% • Low</span>
              </div>
              <span className="px-2.5 py-1 bg-[#EF4444] text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg shadow-xs animate-pulse">
                Needs Attention
              </span>
            </div>
          )}

          {/* Tooltip Explanation Trigger */}
          <div className="relative">
            <button
              onMouseEnter={() => setShowTooltip(true)}
              onMouseLeave={() => setShowTooltip(false)}
              onClick={() => setShowTooltip(!showTooltip)}
              className="w-7 h-7 rounded-lg bg-[#F3F4F6] hover:bg-[#E5E7EB] text-[#6B7280] flex items-center justify-center transition-colors cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
            </button>

            {showTooltip && (
              <div className="absolute right-0 top-9 w-64 bg-[#111827] text-white text-xs font-medium p-3 rounded-xl shadow-xl z-30 border border-[#374151] pointer-events-none">
                <div className="font-bold mb-1 text-[#38BDF8]">Workflow Routing Reason:</div>
                {isHigh && 'Confidence ≥ 90%. Automatically verified by AI Neural Engine without requiring manual officer triage.'}
                {isMedium && 'Confidence between 60% and 89%. Routed to Incoming queue for human officer verification.'}
                {isLow && 'Confidence below 60%. Flagged with Low Confidence and Needs Attention badge for manual inspection.'}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Narrative & Location Information */}
      <div className="flex flex-col gap-3">
        <p className="text-xs md:text-sm font-medium text-[#111827] bg-[#F9FAFB] p-3.5 rounded-xl border border-[#E5E7EB] leading-relaxed italic">
          "{report.description}"
        </p>

        <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#4B5563] px-1">
          <div className="flex items-center gap-1.5 font-bold text-[#111827]">
            <MapPin className="w-4 h-4 text-[#EF4444]" />
            <span>{report.region}</span>
            <span className="font-mono font-normal text-[#6B7280]">
              ({report.coordinates.lat.toFixed(4)}° N, {report.coordinates.lng.toFixed(4)}° W)
            </span>
          </div>
        </div>
      </div>

      {/* Evidence Media Preview Grid */}
      {report.mediaList && report.mediaList.length > 0 && (
        <div className="flex flex-col gap-2">
          <span className="text-[11px] font-bold text-[#6B7280] uppercase tracking-wider">
            Attached Field Evidence ({report.mediaList.length})
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {report.mediaList.map((m) => (
              <div
                key={m.id}
                className="group relative bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl overflow-hidden shadow-2xs aspect-video flex flex-col justify-end p-2.5"
              >
                <img
                  src={m.url}
                  alt={m.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="relative z-10 text-white flex items-center gap-1.5 text-[11px] font-bold truncate">
                  {m.type === 'photo' ? (
                    <ImageIcon className="w-3 h-3 text-[#38BDF8] shrink-0" />
                  ) : (
                    <Video className="w-3 h-3 text-[#4ADE80] shrink-0" />
                  )}
                  <span className="truncate">{m.name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* AI Verification Telemetry Box */}
      {report.aiVerificationNotes && (
        <div className="bg-[#EFF6FF]/60 border border-[#BFDBFE] rounded-xl p-3.5 flex items-start gap-3 text-xs text-[#1E3A8A]">
          <div className="w-7 h-7 rounded-lg bg-[#3B82F6] text-white flex items-center justify-center shrink-0 shadow-2xs mt-0.5">
            <Bot className="w-4 h-4" />
          </div>
          <div>
            <div className="font-bold text-[#1E3A8A] flex items-center gap-1.5">
              <span>AI Verification Engine Synthesis</span>
              <span className="text-[10px] px-2 py-0.5 bg-white/80 rounded-md font-mono border border-[#BFDBFE]">
                Neural Model v4.2
              </span>
            </div>
            <p className="mt-1 text-[#1E40AF] leading-relaxed">
              {report.aiVerificationNotes}
            </p>
          </div>
        </div>
      )}

      {/* Action Footer (Workflow Operations based on active tab) */}
      <div className="pt-3 border-t border-[#F3F4F6] flex flex-wrap items-center justify-between gap-3">
        {activeTab === 'incoming' && (
          <>
            <div className="text-xs text-[#6B7280]">
              Status: <strong className="text-[#D97706]">Awaiting Human Officer Verification</strong>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                onClick={() => onReject && onReject(report.id)}
                className="px-4 py-2 bg-[#F9FAFB] hover:bg-[#FEE2E2] hover:text-[#DC2626] border border-[#E5E7EB] text-[#374151] rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <XCircle className="w-4 h-4 text-[#EF4444]" />
                <span>Dismiss / False Alarm</span>
              </button>

              <button
                onClick={() => onVerify && onVerify(report.id)}
                className="px-5 py-2 bg-[#10B981] hover:bg-[#059669] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>Verify & Approve Case</span>
              </button>
            </div>
          </>
        )}

        {activeTab === 'verified' && (
          <>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#065F46]">
              <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
              <span>Official Emergency Case • Active across Mission Control & AI Commander</span>
            </div>

            <button
              onClick={() => onResolve && onResolve(report.id)}
              className="px-5 py-2 bg-[#111827] hover:bg-[#1F2937] text-white rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
            >
              <Archive className="w-4 h-4" />
              <span>Mark Operation Resolved</span>
            </button>
          </>
        )}

        {activeTab === 'resolved' && (
          <>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#6B7280]">
              <Archive className="w-4 h-4 text-[#6B7280]" />
              <span>Operation Closed • {report.resolvedTimestamp || 'Historical Case'}</span>
            </div>

            <span className="px-3 py-1 bg-[#F3F4F6] text-[#374151] font-bold text-xs rounded-lg border border-[#E5E7EB]">
              Read-Only Historical Record
            </span>
          </>
        )}
      </div>
    </motion.div>
  );
};
export default CaseReportCard;

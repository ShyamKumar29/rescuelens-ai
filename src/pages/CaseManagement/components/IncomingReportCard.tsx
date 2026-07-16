import React from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  Clock,
  MapPin,
  Sparkles,
  Eye,
  User,
  Image as ImageIcon,
  MessageSquarePlus,
  ShieldAlert,
} from 'lucide-react';
import type { CitizenReport } from '../../../types';

interface IncomingReportCardProps {
  report: CitizenReport;
  onOpenReview: (report: CitizenReport) => void;
}

export const IncomingReportCard: React.FC<IncomingReportCardProps> = ({
  report,
  onOpenReview,
}) => {
  const conf = report.aiConfidence || 75;
  const isMedium = conf >= 60;
  const isLow = conf < 60;

  const priority = report.priority || 'Medium';
  const isInfoRequested = report.verificationState === 'info_requested' || report.requestInfoSent === true;
  const isAssigned = Boolean(report.assignedOfficer);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col gap-5 select-none cursor-pointer group"
      onClick={() => onOpenReview(report)}
    >
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#F3F4F6] pb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs shrink-0 ${
              isMedium
                ? 'bg-[#FEF3C7] text-[#D97706] border border-[#FDE68A]'
                : 'bg-[#FEF2F2] text-[#EF4444] border border-[#FECACA]'
            }`}
          >
            <AlertTriangle className="w-5 h-5" strokeWidth={2.2} />
          </div>

          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-base font-extrabold text-[#111827] group-hover:text-[#3B82F6] transition-colors">
                {report.disasterType}
              </h3>
              <span className="px-2 py-0.5 rounded-md text-[11px] font-mono font-bold uppercase bg-[#F3F4F6] text-[#6B7280]">
                {report.id}
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider ${
                  priority === 'Critical'
                    ? 'bg-[#FEE2E2] text-[#DC2626] border border-[#FECACA]'
                    : priority === 'High'
                    ? 'bg-[#FFEDD5] text-[#C2410C] border border-[#FED7AA]'
                    : 'bg-[#F3F4F6] text-[#374151]'
                }`}
              >
                {priority} Priority
              </span>

              {/* Report-Specific Status Badges */}
              {isInfoRequested && (
                <span className="flex items-center gap-1 px-2.5 py-0.5 bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] rounded-md text-[10px] font-bold">
                  <MessageSquarePlus className="w-3 h-3" />
                  <span>More information requested</span>
                </span>
              )}

              {isAssigned && !isInfoRequested && (
                <span className="flex items-center gap-1 px-2.5 py-0.5 bg-[#F0FDF4] text-[#16A34A] border border-[#BBF7D0] rounded-md text-[10px] font-bold">
                  <ShieldAlert className="w-3 h-3" />
                  <span>Assigned to {report.assignedOfficer}</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#6B7280] mt-1 flex-wrap">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
                {report.timestamp}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1 font-mono">
                <User className="w-3.5 h-3.5 text-[#6B7280]" />
                {report.citizenId || 'Citizen #C-8492-X'}
              </span>
            </div>
          </div>
        </div>

        {/* AI Confidence Badges */}
        <div className="flex items-center gap-2 shrink-0">
          {isMedium && (
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FEF3C7] border border-[#FDE68A] text-[#D97706] font-bold text-xs rounded-xl shadow-2xs">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI: {conf}% • Needs Officer Review</span>
            </div>
          )}

          {isLow && (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] font-bold text-xs rounded-xl shadow-2xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI: {conf}% • Low Confidence</span>
              </div>
              <span className="px-2.5 py-1 bg-[#EF4444] text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg shadow-xs animate-pulse">
                Needs Attention
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Main Content Body: Thumbnail Image + Short Description + Location */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        {/* Thumbnail Image */}
        <div className="md:col-span-1 relative bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl overflow-hidden aspect-video md:aspect-4/3 flex items-center justify-center shadow-2xs">
          {report.mediaList && report.mediaList[0] ? (
            <>
              <img
                src={report.mediaList[0].url}
                alt={report.mediaList[0].name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-1.5 left-2 text-[10px] text-white font-bold flex items-center gap-1 truncate max-w-[90%]">
                <ImageIcon className="w-3 h-3 text-[#38BDF8]" />
                <span className="truncate">{report.mediaList[0].name}</span>
              </div>
            </>
          ) : (
            <div className="text-[11px] text-[#6B7280] italic flex flex-col items-center gap-1">
              <ImageIcon className="w-5 h-5 text-[#9CA3AF]" />
              <span>No Thumbnail</span>
            </div>
          )}
        </div>

        {/* Narrative & Location Info */}
        <div className="md:col-span-3 flex flex-col justify-between h-full gap-3">
          <p className="text-xs md:text-sm font-medium text-[#111827] bg-[#F9FAFB] p-3.5 rounded-xl border border-[#E5E7EB] leading-relaxed italic line-clamp-2">
            "{report.description}"
          </p>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-1.5 font-bold text-xs text-[#111827]">
              <MapPin className="w-4 h-4 text-[#EF4444]" />
              <span>{report.region}</span>
              <span className="font-mono font-normal text-[#6B7280]">
                ({report.coordinates.lat.toFixed(4)}° N, {report.coordinates.lng.toFixed(4)}° W)
              </span>
            </div>

            {/* Primary Review Report Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenReview(report);
              }}
              className="px-5 py-2.5 bg-[#111827] group-hover:bg-[#3B82F6] text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-md transition-all shrink-0 cursor-pointer"
            >
              <Eye className="w-4 h-4" />
              <span>Review Report</span>
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
export default IncomingReportCard;

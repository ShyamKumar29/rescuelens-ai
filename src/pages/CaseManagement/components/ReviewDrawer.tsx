import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  AlertTriangle,
  MapPin,
  Clock,
  User,
  Image as ImageIcon,
  Video,
  CloudRain,
  Thermometer,
  Wind,
  Droplets,
  Satellite,
  Bot,
  CheckCircle2,
  AlertCircle,
  ArrowRightLeft,
  MessageSquarePlus,
  Loader2,
  ZoomIn,
  Send,
  FileText,
  History,
  UserCheck,
} from 'lucide-react';
import type { CitizenReport } from '../../../types';

interface ReviewDrawerProps {
  report: CitizenReport | null;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onMerge: (id: string) => void;
  onRequestInfo: (id: string) => void;
  onAssignOfficer?: (id: string, officerName: string) => void;
  onAddNote?: (id: string, noteText: string) => void;
}

export const ReviewDrawer: React.FC<ReviewDrawerProps> = ({
  report,
  onClose,
  onApprove,
  onReject,
  onMerge,
  onRequestInfo,
  onAssignOfficer,
  onAddNote,
}) => {
  // Action status strictly scoped to the active report ID
  const [actionStatus, setActionStatus] = useState<{
    reportId: string;
    type: 'approve' | 'reject' | 'merge' | 'info' | 'assign' | 'note' | null;
    status: 'loading' | 'success' | null;
    message: string;
  }>({ reportId: '', type: null, status: null, message: '' });

  const [zoomedImage, setZoomedImage] = useState<string | null>(null);
  const [newNoteText, setNewNoteText] = useState<string>('');
  const [selectedOfficerInput, setSelectedOfficerInput] = useState<string>('Command Officer Vance');

  // Reset action status and local inputs when the active report changes
  useEffect(() => {
    if (report && actionStatus.reportId !== report.id) {
      setActionStatus({ reportId: report.id, type: null, status: null, message: '' });
      setNewNoteText('');
      setSelectedOfficerInput(report.assignedOfficer || 'Command Officer Vance');
    }
  }, [report, actionStatus.reportId]);

  if (!report) return null;

  const conf = report.aiConfidence || 75;
  const isMedium = conf >= 60 && conf < 90;
  const isLow = conf < 60;

  const env = report.environmentalContext || {
    weather: 'Heavy Rain Storm • 24 mm/hr',
    rainfall: '3.2 inches over 6h',
    temperature: '58°F / 14°C',
    windSpeed: '22 mph SSW gusts',
    riverLevel: '+4.8 ft above flood stage (Rising)',
  };

  const sat = report.satelliteContext || {
    latestObservation: 'Sentinel-2A Optical & SAR Synthetic Aperture',
    lastUpdated: '14 minutes ago',
    nearbyHazard: 'River Basin Alpha Overflow Buffer',
    aiSummary: 'SAR backscatter confirms water encroachment along north levee buffer and localized soil liquefaction near bridge footing.',
  };

  const checklist = report.aiChecklist || [
    '✓ Weather supports report (Precipitation match)',
    '✓ Nearby citizen reports inside Sector 4',
    '✓ Satellite telemetry partially confirms hazard',
    '⚠ Image quality is low / partial obstruction',
  ];

  const nearbyReportsList = [
    {
      id: 'CIT-FLOOD-9701',
      distance: '0.3 mi away',
      status: 'Verified',
      disasterType: 'Flood',
      color: 'text-[#10B981] bg-[#ECFDF5] border-[#A7F3D0]',
    },
    {
      id: 'CIT-ROAD-6804',
      distance: '0.7 mi away',
      status: 'Awaiting Verification',
      disasterType: 'Road Block',
      color: 'text-[#D97706] bg-[#FEF3C7] border-[#FDE68A]',
    },
    {
      id: 'CIT-STORM-8102',
      distance: '1.2 mi away',
      status: 'Awaiting Verification',
      disasterType: 'Storm',
      color: 'text-[#3B82F6] bg-[#EFF6FF] border-[#BFDBFE]',
    },
  ];

  const handleTriggerAction = (type: 'approve' | 'reject' | 'merge' | 'info' | 'assign' | 'note') => {
    const activeId = report.id;
    if (type === 'approve') {
      setActionStatus({ reportId: activeId, type, status: 'loading', message: 'Approving...' });
      setTimeout(() => {
        setActionStatus({ reportId: activeId, type, status: 'success', message: 'Report approved. Moved to Verified Cases.' });
        setTimeout(() => {
          onApprove(activeId);
          onClose();
        }, 1000);
      }, 900);
    } else if (type === 'reject') {
      setActionStatus({ reportId: activeId, type, status: 'loading', message: 'Rejecting report...' });
      setTimeout(() => {
        setActionStatus({ reportId: activeId, type, status: 'success', message: 'Report rejected and dismissed.' });
        setTimeout(() => {
          onReject(activeId);
          onClose();
        }, 900);
      }, 700);
    } else if (type === 'merge') {
      setActionStatus({ reportId: activeId, type, status: 'loading', message: 'Merging with existing case...' });
      setTimeout(() => {
        setActionStatus({ reportId: activeId, type, status: 'success', message: 'Merged into existing verified case CIT-FLOOD-9701.' });
        setTimeout(() => {
          onMerge(activeId);
          onClose();
        }, 1000);
      }, 900);
    } else if (type === 'info') {
      setActionStatus({ reportId: activeId, type, status: 'loading', message: 'Requesting more info...' });
      setTimeout(() => {
        setActionStatus({ reportId: activeId, type, status: 'success', message: `More information requested from ${report.citizenId || 'Citizen #C-8492-X'}.` });
        setTimeout(() => {
          onRequestInfo(activeId);
        }, 800);
      }, 700);
    } else if (type === 'assign') {
      if (!selectedOfficerInput.trim()) return;
      setActionStatus({ reportId: activeId, type, status: 'loading', message: 'Assigning officer...' });
      setTimeout(() => {
        setActionStatus({ reportId: activeId, type, status: 'success', message: `Assigned to ${selectedOfficerInput}` });
        if (onAssignOfficer) onAssignOfficer(activeId, selectedOfficerInput);
      }, 600);
    } else if (type === 'note') {
      if (!newNoteText.trim()) return;
      setActionStatus({ reportId: activeId, type, status: 'loading', message: 'Saving investigation note...' });
      setTimeout(() => {
        setActionStatus({ reportId: activeId, type, status: 'success', message: 'Note added to investigation history.' });
        if (onAddNote) onAddNote(activeId, newNoteText.trim());
        setNewNoteText('');
      }, 500);
    }
  };

  const isInfoRequested = report.verificationState === 'info_requested' || report.requestInfoSent === true;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-2xs select-none">
        {/* Backdrop click to close */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 cursor-pointer"
        />

        {/* Slide-over Right Drawer Panel */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 350 }}
          className="relative w-full max-w-2xl bg-[#FFFFFF] h-full shadow-2xl flex flex-col justify-between z-10 overflow-hidden border-l border-[#E5E7EB]"
        >
          {/* Drawer Header */}
          <div className="p-6 bg-[#111827] text-white flex items-center justify-between gap-4 border-b border-[#374151]">
            <div className="flex items-center gap-3">
              <div
                className={`w-11 h-11 rounded-2xl flex items-center justify-center shadow-xs shrink-0 ${
                  isMedium ? 'bg-[#FEF3C7] text-[#D97706]' : 'bg-[#FEF2F2] text-[#EF4444]'
                }`}
              >
                <AlertTriangle className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold uppercase text-[#38BDF8] bg-white/10 px-2 py-0.5 rounded-md">
                    {report.id}
                  </span>
                  <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-md bg-white/10 text-white">
                    {report.priority || 'Medium'} Priority
                  </span>
                  {isInfoRequested && (
                    <span className="text-xs font-bold uppercase px-2 py-0.5 rounded-md bg-[#3B82F6] text-white">
                      More Info Requested
                    </span>
                  )}
                </div>
                <h2 className="text-lg font-bold text-white mt-1">
                  Investigation Workspace: {report.disasterType}
                </h2>
              </div>
            </div>

            <button
              onClick={onClose}
              className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Scrollable Content Area */}
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-8 text-xs">
            {/* Report-Specific Independent Status Banner */}
            <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-2xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-xl bg-[#111827] text-white flex items-center justify-center shrink-0">
                  <FileText className="w-4 h-4 text-[#38BDF8]" />
                </div>
                <div>
                  <div className="font-bold text-[#111827] flex items-center gap-2">
                    <span>Workflow State:</span>
                    <span className="text-xs font-extrabold uppercase px-2 py-0.5 rounded-md bg-[#E5E7EB] text-[#374151]">
                      {report.verificationState?.toUpperCase() || 'UNVERIFIED'}
                    </span>
                  </div>
                  <div className="text-[11px] text-[#6B7280] mt-0.5">
                    Officer Decision: <strong className="text-[#111827]">{report.officerDecision?.toUpperCase() || 'PENDING'}</strong>
                    {report.assignedOfficer && ` • Assigned to ${report.assignedOfficer}`}
                  </div>
                </div>
              </div>

              {/* Quick Officer Assign Box */}
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <input
                  type="text"
                  value={selectedOfficerInput}
                  onChange={(e) => setSelectedOfficerInput(e.target.value)}
                  placeholder="Officer Name..."
                  className="px-3 py-1.5 bg-white border border-[#E5E7EB] rounded-xl text-xs font-semibold text-[#111827] outline-none focus:ring-1 focus:ring-[#111827] w-full sm:w-44"
                />
                <button
                  onClick={() => handleTriggerAction('assign')}
                  className="px-3 py-1.5 bg-[#111827] hover:bg-[#374151] text-white font-bold rounded-xl text-xs flex items-center gap-1 shrink-0 transition-colors cursor-pointer"
                  title="Assign Officer"
                >
                  <UserCheck className="w-3.5 h-3.5" />
                  <span>Assign</span>
                </button>
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 1: CITIZEN SUBMISSION */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    1
                  </span>
                  <span>Citizen Submission Telemetry</span>
                </span>
                <span className="font-mono text-[11px] text-[#6B7280] flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#6B7280]" />
                  {report.citizenId || 'Citizen #C-8492-X'}
                </span>
              </div>

              {/* Uploaded Media Previews */}
              <div className="grid grid-cols-2 gap-3">
                {report.mediaList && report.mediaList.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => setZoomedImage(m.url)}
                    className="group relative bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl overflow-hidden aspect-video cursor-pointer shadow-2xs hover:shadow-md transition-all flex flex-col justify-end p-2.5"
                  >
                    <img
                      src={m.url}
                      alt={m.name}
                      className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>
                    <div className="relative z-10 text-white flex items-center gap-1.5 text-[11px] font-bold truncate">
                      {m.type === 'photo' ? (
                        <ImageIcon className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
                      ) : (
                        <Video className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                      )}
                      <span className="truncate">{m.name}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Citizen Narrative & Timestamp/GPS Box */}
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3">
                <div>
                  <span className="text-[11px] font-bold text-[#6B7280] uppercase block mb-1">Citizen Narrative:</span>
                  <p className="text-xs md:text-sm font-medium text-[#111827] bg-white p-3 rounded-xl border border-[#E5E7EB] leading-relaxed italic">
                    "{report.description}"
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-1 font-mono text-[11px]">
                  <div className="bg-white p-2.5 rounded-xl border border-[#E5E7EB] flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#6B7280]" />
                    <span>{report.timestamp}</span>
                  </div>
                  <div className="bg-white p-2.5 rounded-xl border border-[#E5E7EB] flex items-center gap-2 col-span-2">
                    <MapPin className="w-4 h-4 text-[#EF4444]" />
                    <span>{report.region} ({report.coordinates.lat.toFixed(4)}° N, {report.coordinates.lng.toFixed(4)}° W)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 2: ENVIRONMENTAL CONTEXT (Simulation) */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    2
                  </span>
                  <span>Environmental Context (Simulated Field Sensors)</span>
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-[#EFF6FF] text-[#3B82F6] border border-[#BFDBFE]">
                  Sector 4 Hydrometeorology
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                    <CloudRain className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] block">Weather Conditions</span>
                    <span className="font-bold text-[#111827] block truncate">{env.weather}</span>
                  </div>
                </div>

                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] block">Precipitation / Rainfall</span>
                    <span className="font-bold text-[#111827] block">{env.rainfall}</span>
                  </div>
                </div>

                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#FEF2F2] text-[#EF4444] flex items-center justify-center shrink-0">
                    <Thermometer className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] block">Temperature</span>
                    <span className="font-bold text-[#111827] block">{env.temperature}</span>
                  </div>
                </div>

                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#F3F4F6] text-[#374151] flex items-center justify-center shrink-0">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] block">Wind Speed</span>
                    <span className="font-bold text-[#111827] block truncate">{env.windSpeed}</span>
                  </div>
                </div>

                <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3 flex items-center gap-3 col-span-2">
                  <div className="w-9 h-9 rounded-xl bg-[#FEF3C7] text-[#D97706] flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] block">Hydrological River Level</span>
                    <span className="font-bold text-[#D97706] block">{env.riverLevel}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 3: SATELLITE CONTEXT (Simulation) */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    3
                  </span>
                  <span>Satellite Orbital Telemetry & Synthetic Aperture Radar</span>
                </span>
                <span className="text-[10px] font-mono font-bold text-[#6B7280]">
                  Updated {sat.lastUpdated}
                </span>
              </div>

              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-3 border-b border-[#E5E7EB]">
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] uppercase block">Latest Observation Asset:</span>
                    <span className="font-bold text-[#111827] flex items-center gap-1.5 mt-0.5">
                      <Satellite className="w-4 h-4 text-[#3B82F6]" />
                      {sat.latestObservation}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-[#6B7280] uppercase block">Nearby Corridor Hazard:</span>
                    <span className="font-bold text-[#EF4444] mt-0.5 block">{sat.nearbyHazard}</span>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-[#6B7280] uppercase block mb-1">AI Satellite SAR Synthesis:</span>
                  <p className="bg-white p-3 rounded-xl border border-[#E5E7EB] text-xs font-medium text-[#111827] leading-relaxed">
                    "{sat.aiSummary}"
                  </p>
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 4: AI VERIFICATION & REASONING CHECKLIST */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    4
                  </span>
                  <span>AI Neural Engine Verification Analysis</span>
                </span>
              </div>

              <div className="bg-[#111827] text-white rounded-2xl p-5 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
                <div className="flex items-center gap-4">
                  <div
                    className={`w-20 h-20 rounded-2xl flex flex-col items-center justify-center font-extrabold shadow-lg shrink-0 border-2 ${
                      isLow
                        ? 'bg-[#FEF2F2] text-[#EF4444] border-[#FECACA]'
                        : isMedium
                        ? 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]'
                        : 'bg-[#ECFDF5] text-[#10B981] border-[#A7F3D0]'
                    }`}
                  >
                    <span className="text-2xl">{conf}%</span>
                    <span className="text-[9px] uppercase tracking-wider font-bold mt-0.5">Confidence</span>
                  </div>

                  <div>
                    <div className="text-sm font-bold flex items-center gap-1.5 text-[#38BDF8]">
                      <Bot className="w-4 h-4" />
                      <span>Neural Triage Decision</span>
                    </div>
                    <p className="text-xs text-gray-300 mt-1 max-w-sm leading-relaxed">
                      {isLow
                        ? 'Low Confidence (<60%). Image quality or field sensor discrepancy detected. Manual attention required before verified alert issuance.'
                        : isMedium
                        ? 'Medium Confidence (60–89%). Environmental telemetry confirms hazard but field imagery requires human officer structural triage.'
                        : 'High Confidence (≥90%). Verified field telemetry.'}
                    </p>
                  </div>
                </div>

                {/* Checklist Summary Table */}
                <div className="w-full sm:w-auto bg-white/10 rounded-xl p-3 flex flex-col gap-1.5 text-[11px] font-semibold">
                  {checklist.map((item, idx) => {
                    const isWarn = item.startsWith('⚠');
                    return (
                      <div
                        key={idx}
                        className={`flex items-center gap-1.5 ${
                          isWarn ? 'text-[#FCA5A5]' : 'text-[#86EFAC]'
                        }`}
                      >
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 5: NEARBY REPORTS (Simulated Radius) */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    5
                  </span>
                  <span>Corroborating Reports within 2.0 mi Radius</span>
                </span>
                <span className="text-[10px] font-bold text-[#6B7280]">
                  Triangulated Sector 4 Cluster
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {nearbyReportsList.map((nr) => (
                  <div
                    key={nr.id}
                    className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-xl p-3 flex flex-col justify-between gap-2 shadow-2xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[11px] font-bold text-[#111827]">{nr.id}</span>
                      <span className={`px-2 py-0.5 rounded-md text-[9px] font-bold border ${nr.color}`}>
                        {nr.status}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs font-bold text-[#4B5563] pt-1 border-t border-[#E5E7EB]">
                      <span>{nr.disasterType}</span>
                      <span className="text-[10px] font-mono text-[#6B7280]">{nr.distance}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 6: INVESTIGATION NOTES & VERIFICATION HISTORY */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    6
                  </span>
                  <span>Investigation Notes & Verification Timeline ({report.id})</span>
                </span>
                <span className="text-[10px] font-mono text-[#6B7280] flex items-center gap-1">
                  <History className="w-3.5 h-3.5" />
                  <span>Report Audit Trail</span>
                </span>
              </div>

              {/* Add Investigation Note Box */}
              <div className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-4 flex flex-col gap-3">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newNoteText}
                    onChange={(e) => setNewNoteText(e.target.value)}
                    placeholder="Add specific investigation note for this report..."
                    className="flex-1 px-3 py-2 bg-white border border-[#E5E7EB] rounded-xl text-xs font-medium text-[#111827] outline-none focus:ring-1 focus:ring-[#111827]"
                  />
                  <button
                    onClick={() => handleTriggerAction('note')}
                    disabled={!newNoteText.trim()}
                    className="px-4 py-2 bg-[#111827] hover:bg-[#374151] disabled:opacity-40 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shrink-0 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Add Note</span>
                  </button>
                </div>

                {/* Existing Notes List */}
                {report.investigationNotes && report.investigationNotes.length > 0 ? (
                  <div className="flex flex-col gap-2 pt-2 border-t border-[#E5E7EB]">
                    <span className="text-[10px] font-bold text-[#6B7280] uppercase">Report Notes ({report.investigationNotes.length}):</span>
                    {report.investigationNotes.map((note, idx) => (
                      <div key={idx} className="bg-white p-2.5 rounded-xl border border-[#E5E7EB] text-xs font-medium text-[#374151] flex items-start gap-2">
                        <FileText className="w-3.5 h-3.5 text-[#3B82F6] shrink-0 mt-0.5" />
                        <span>{note}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span className="text-[11px] text-[#9CA3AF] italic">No investigation notes recorded for this report yet.</span>
                )}

                {/* Verification History Audit Trail */}
                {report.verificationHistory && report.verificationHistory.length > 0 && (
                  <div className="flex flex-col gap-2 pt-3 border-t border-[#E5E7EB]">
                    <span className="text-[10px] font-bold text-[#6B7280] uppercase">Timeline Trail:</span>
                    <div className="flex flex-col gap-1.5 pl-2 border-l-2 border-[#E5E7EB]">
                      {report.verificationHistory.map((entry, idx) => (
                        <div key={idx} className="text-[11px] flex flex-col text-[#4B5563]">
                          <div className="flex items-center justify-between font-bold text-[#111827]">
                            <span>{entry.action}</span>
                            <span className="text-[10px] font-mono text-[#6B7280] font-normal">{entry.timestamp}</span>
                          </div>
                          <span className="text-[10px] text-[#6B7280]">Officer: {entry.officer}</span>
                          {entry.note && <span className="italic text-[#374151]">"{entry.note}"</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* ========================================================= */}
            {/* SECTION 7: OFFICER DECISION & PRIMARY ACTIONS */}
            {/* ========================================================= */}
            <div className="flex flex-col gap-3 pt-2">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
                <span className="text-sm font-extrabold text-[#111827] flex items-center gap-2">
                  <span className="w-6 h-6 rounded-lg bg-[#F3F4F6] flex items-center justify-center text-[#111827]">
                    7
                  </span>
                  <span>Officer Verification Decision & Disposition</span>
                </span>
              </div>

              {/* Simulation Status Banner scoped strictly to active report */}
              {actionStatus.status && actionStatus.reportId === report.id && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-2xl flex items-center justify-center gap-3 font-bold text-xs shadow-md ${
                    actionStatus.status === 'loading'
                      ? 'bg-[#111827] text-white'
                      : 'bg-[#ECFDF5] text-[#10B981] border-2 border-[#10B981]'
                  }`}
                >
                  {actionStatus.status === 'loading' && <Loader2 className="w-5 h-5 animate-spin" />}
                  {actionStatus.status === 'success' && <CheckCircle2 className="w-6 h-6 animate-bounce" />}
                  <span className="text-sm">{actionStatus.message}</span>
                </motion.div>
              )}

              {/* Action Buttons Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTriggerAction('approve')}
                  disabled={actionStatus.status === 'loading'}
                  className="p-3.5 bg-[#10B981] hover:bg-[#059669] text-white rounded-2xl text-xs font-bold flex flex-col items-center justify-center gap-1.5 shadow-md transition-all cursor-pointer disabled:opacity-50"
                >
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Approve Report</span>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTriggerAction('reject')}
                  disabled={actionStatus.status === 'loading'}
                  className="p-3.5 bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] rounded-2xl text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <AlertCircle className="w-5 h-5" />
                  <span>Reject Report</span>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTriggerAction('info')}
                  disabled={actionStatus.status === 'loading'}
                  className="p-3.5 bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#2563EB] rounded-2xl text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <MessageSquarePlus className="w-5 h-5" />
                  <span>Request Info</span>
                </motion.button>

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleTriggerAction('merge')}
                  disabled={actionStatus.status === 'loading'}
                  className="p-3.5 bg-[#F3F4F6] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-[#374151] rounded-2xl text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-50"
                >
                  <ArrowRightLeft className="w-5 h-5" />
                  <span>Merge Case</span>
                </motion.button>
              </div>
            </div>
          </div>

          {/* Drawer Footer */}
          <div className="p-4 bg-[#F9FAFB] border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#6B7280]">
            <span>RescueLens AI Investigation Workspace v4.2 • Report ID: {report.id}</span>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-lg bg-[#E5E7EB] hover:bg-[#D1D5DB] text-[#111827] font-bold transition-colors cursor-pointer"
            >
              Close Workspace
            </button>
          </div>
        </motion.div>

        {/* Optional Lightbox Modal for Image Zoom */}
        {zoomedImage && (
          <div
            onClick={() => setZoomedImage(null)}
            className="fixed inset-0 z-60 bg-black/90 flex items-center justify-center p-4 cursor-pointer"
          >
            <div className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
              <img src={zoomedImage} alt="Zoomed evidence" className="w-full h-full object-contain" />
              <button
                onClick={() => setZoomedImage(null)}
                className="absolute top-4 right-4 px-4 py-2 bg-black/70 text-white font-bold rounded-xl border border-white/30 hover:bg-black"
              >
                Close Zoom
              </button>
            </div>
          </div>
        )}
      </div>
    </AnimatePresence>
  );
};
export default ReviewDrawer;

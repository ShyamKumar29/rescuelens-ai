import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ShieldAlert,
  MapPin,
  Satellite,
  CloudRain,
  Waves,
  Users,
  AlertCircle,
  Home,
  Clock,
  Sparkles,
  Send,
  BellRing,
  History,
  Wind,
  PhoneCall,
  Bed,
} from 'lucide-react';
import type { MapMarkerData } from '../types';
import { MARKER_TYPE_CONFIG } from '../mockMapData';

interface IncidentDrawerProps {
  marker: MapMarkerData | null;
  onClose: () => void;
  onDispatchResources?: (markerId: string) => void;
  onGenerateAlert?: (markerId: string) => void;
}

export const IncidentDrawer: React.FC<IncidentDrawerProps> = ({
  marker,
  onClose,
  onDispatchResources,
  onGenerateAlert,
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'timeline'>('overview');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  if (!marker) return null;

  const config = MARKER_TYPE_CONFIG[marker.type] || {
    label: marker.type,
    color: '#111827',
    bgColor: 'bg-gray-800',
    borderColor: 'border-gray-900',
  };

  const handleDispatch = () => {
    if (onDispatchResources) onDispatchResources(marker.id);
    setToastMsg(`Resources dispatched to ${marker.title}! Emergency command notified.`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  const handleAlert = () => {
    if (onGenerateAlert) onGenerateAlert(marker.id);
    setToastMsg(`Public Emergency Alert broadcasted across ${marker.regionBlock} sector.`);
    setTimeout(() => setToastMsg(null), 4000);
  };

  return (
    <AnimatePresence>
      <motion.div
        key="incident-drawer-backdrop"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/20 backdrop-blur-2xs z-40 sm:hidden"
      />

      <motion.div
        key="incident-drawer-panel"
        initial={{ x: '100%', opacity: 0.5 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0.5 }}
        transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-[80px] right-0 bottom-0 w-full sm:w-[420px] lg:w-[450px] bg-white border-l border-[#E5E7EB] shadow-[-16px_0_48px_rgba(0,0,0,0.12)] z-50 overflow-y-auto flex flex-col select-none"
      >
        {/* Toast feedback banner */}
        <AnimatePresence>
          {toastMsg && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="m-4 mb-0 p-3 rounded-xl bg-[#111827] text-white text-xs font-semibold flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0 animate-spin" />
              <span>{toastMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Drawer Header */}
        <div className="p-5 border-b border-[#F3F4F6] flex items-start justify-between bg-[#F6F7FB]/50 sticky top-0 z-10 backdrop-blur-md">
          <div className="flex items-start gap-3">
            <div
              className="p-2.5 rounded-2xl text-white shadow-md shrink-0 flex items-center justify-center mt-0.5"
              style={{ backgroundColor: config.color }}
            >
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-md bg-white border border-[#E5E7EB] text-[#6B7280]">
                  Incident Intelligence
                </span>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-md ${
                    marker.risk === 'Critical'
                      ? 'bg-red-50 text-[#EF4444] border border-red-200'
                      : marker.risk === 'High'
                      ? 'bg-orange-50 text-[#F97316] border border-orange-200'
                      : 'bg-yellow-50 text-[#EAB308] border border-yellow-200'
                  }`}
                >
                  {marker.risk} Risk
                </span>
              </div>
              <h2 className="text-base font-black text-[#111827] mt-1.5 leading-snug tracking-tight">
                {marker.title}
              </h2>
              <div className="flex items-center gap-1.5 text-xs text-[#6B7280] mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#3B82F6]" />
                <span className="font-medium">{marker.locationName}</span>
                <span>&bull;</span>
                <span className="font-bold text-[#111827]">{marker.regionBlock}</span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-[#6B7280] hover:bg-[#E5E7EB]/50 transition-all cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-[#E5E7EB] px-6 bg-white">
          <button
            onClick={() => setActiveTab('overview')}
            className={`py-3 font-bold text-xs border-b-2 mr-6 transition-all cursor-pointer ${
              activeTab === 'overview'
                ? 'border-[#111827] text-[#111827]'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            Telemetry & Intelligence
          </button>
          <button
            onClick={() => setActiveTab('timeline')}
            className={`py-3 font-bold text-xs border-b-2 transition-all cursor-pointer flex items-center gap-1.5 ${
              activeTab === 'timeline'
                ? 'border-[#111827] text-[#111827]'
                : 'border-transparent text-[#6B7280] hover:text-[#111827]'
            }`}
          >
            <span>Incident Timeline</span>
            <span className="px-1.5 py-0.2 rounded-full bg-[#F3F4F6] text-[10px]">
              {marker.details.timeline.length}
            </span>
          </button>
        </div>

        {/* Drawer Body */}
        <div className="p-6 space-y-6 flex-1 overflow-y-auto">
          {activeTab === 'overview' ? (
            <>
              {/* AI Verification Banner */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#111827] to-[#1E293B] text-white shadow-md flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      AI Verification Score
                    </div>
                    <div className="text-xs text-gray-300">Neural synthesis & drone cross-check</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-black font-mono tracking-tight">
                    {marker.details.aiVerification}%
                  </div>
                  <div className="text-[10px] font-semibold text-emerald-400 uppercase">High Confidence</div>
                </div>
              </div>

              {/* Key Intelligence Grid */}
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-3">
                  Key Operational Metrics
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs text-[#3B82F6]">
                      <Satellite className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#6B7280] block">Satellite Match</span>
                      <span className="text-xs font-bold text-[#111827]">{marker.details.satelliteMatch} Precision</span>
                    </div>
                  </div>

                  {marker.details.rainfall && (
                    <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white shadow-2xs text-[#3B82F6]">
                        <CloudRain className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#6B7280] block">Precipitation</span>
                        <span className="text-xs font-bold text-[#111827]">{marker.details.rainfall}</span>
                      </div>
                    </div>
                  )}

                  {marker.details.riverLevel && (
                    <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3 col-span-2 sm:col-span-1">
                      <div className="p-2 rounded-lg bg-white shadow-2xs text-[#EF4444]">
                        <Waves className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#6B7280] block">River Level</span>
                        <span className="text-xs font-bold text-[#111827]">{marker.details.riverLevel}</span>
                      </div>
                    </div>
                  )}

                  {marker.details.windSpeed && (
                    <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-white shadow-2xs text-[#F97316]">
                        <Wind className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#6B7280] block">Wind Velocity</span>
                        <span className="text-xs font-bold text-[#111827]">{marker.details.windSpeed}</span>
                      </div>
                    </div>
                  )}

                  {marker.details.capacity && (
                    <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3 col-span-2">
                      <div className="p-2 rounded-lg bg-white shadow-2xs text-emerald-600">
                        <Bed className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#6B7280] block">Asset Capacity</span>
                        <span className="text-xs font-bold text-[#111827]">{marker.details.capacity}</span>
                      </div>
                    </div>
                  )}

                  {marker.details.contact && (
                    <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3 col-span-2">
                      <div className="p-2 rounded-lg bg-white shadow-2xs text-indigo-600">
                        <PhoneCall className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-[11px] font-medium text-[#6B7280] block">Direct Officer Contact</span>
                        <span className="text-xs font-bold text-[#111827]">{marker.details.contact}</span>
                      </div>
                    </div>
                  )}

                  <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs text-amber-500">
                      <Users className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#6B7280] block">Affected Population</span>
                      <span className="text-xs font-bold text-[#111827]">
                        {marker.details.affectedPopulation.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs text-yellow-600">
                      <AlertCircle className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#6B7280] block">Citizen Reports</span>
                      <span className="text-xs font-bold text-[#111827]">
                        {marker.details.citizenReportsCount} Confirmed
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs text-emerald-600">
                      <Home className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#6B7280] block">Nearby Shelters</span>
                      <span className="text-xs font-bold text-[#111827]">
                        {marker.details.nearbySheltersCount} Available
                      </span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-white shadow-2xs text-blue-600">
                      <ShieldAlert className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-medium text-[#6B7280] block">Emergency Teams</span>
                      <span className="text-xs font-bold text-[#111827]">
                        {marker.details.nearbyTeamsCount} Deployed
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recommended Actions Section */}
              <div className="pt-2 border-t border-[#F3F4F6]">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#111827] mb-3 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#EF4444]" />
                  <span>AI Recommended Actions</span>
                </h3>
                <div className="space-y-2">
                  {marker.details.recommendedActions.map((action, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-xl bg-red-50/60 border border-red-100 flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-5 h-5 rounded-full bg-red-500 text-white flex items-center justify-center text-[11px] font-bold shrink-0">
                          {idx + 1}
                        </div>
                        <span className="text-xs font-bold text-[#111827]">{action}</span>
                      </div>
                      <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-white text-red-600 border border-red-200">
                        Priority
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            /* Timeline Tab */
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#6B7280] mb-2 flex items-center gap-2">
                <History className="w-4 h-4 text-[#111827]" />
                <span>Incident Chronology & Telemetry</span>
              </h3>
              <div className="relative pl-6 space-y-5 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-[#E5E7EB]">
                {marker.details.timeline.map((entry, idx) => (
                  <div key={entry.id || idx} className="relative">
                    <div
                      className={`absolute -left-6 top-1 w-4 h-4 rounded-full border-2 border-white shadow-xs ${
                        idx === 0 ? 'bg-[#EF4444] animate-pulse' : 'bg-[#111827]'
                      }`}
                    />
                    <div className="p-3.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB]">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[11px] font-bold font-mono text-[#111827]">{entry.time}</span>
                        {idx === 0 && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                            Latest Telemetry
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#4B5563] leading-relaxed">{entry.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Drawer Action Footer Buttons */}
        <div className="p-5 border-t border-[#E5E7EB] bg-[#F6F7FB] flex flex-col gap-2.5 sticky bottom-0 z-10">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={handleDispatch}
              className="w-full py-2.5 px-4 rounded-xl bg-[#111827] text-white font-bold text-xs hover:bg-[#1E293B] transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Dispatch Resources</span>
            </button>
            <button
              onClick={handleAlert}
              className="w-full py-2.5 px-4 rounded-xl bg-[#EF4444] text-white font-bold text-xs hover:bg-red-600 transition-all flex items-center justify-center gap-2 shadow-sm cursor-pointer"
            >
              <BellRing className="w-3.5 h-3.5" />
              <span>Generate Alert</span>
            </button>
          </div>
          <button
            onClick={() => setActiveTab(activeTab === 'overview' ? 'timeline' : 'overview')}
            className="w-full py-2 px-4 rounded-xl bg-white border border-[#E5E7EB] text-[#111827] font-semibold text-xs hover:bg-gray-50 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Clock className="w-3.5 h-3.5 text-[#6B7280]" />
            <span>{activeTab === 'overview' ? 'View Full Incident Timeline' : 'Back to Overview'}</span>
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

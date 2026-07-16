import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, CheckCircle2, Clock, Shield, MapPin, Users, Activity } from 'lucide-react';
import type { RiskLevel, IncidentStatus, IncidentRow } from '../types';
import { clsx } from 'clsx';
import { subscribeToDataChanges, getActiveIncidents } from '../../../services/resourceService';

const RISK_BADGE_STYLES: Record<RiskLevel, string> = {
  Critical: 'bg-red-50 text-red-700 border border-red-200',
  High: 'bg-orange-50 text-orange-700 border border-orange-200',
  Moderate: 'bg-amber-50 text-amber-700 border border-amber-200',
  Low: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
};

const RISK_DOT_STYLES: Record<RiskLevel, string> = {
  Critical: 'bg-[#EF4444]',
  High: 'bg-orange-500',
  Moderate: 'bg-[#F59E0B]',
  Low: 'bg-[#22C55E]',
};

const STATUS_BADGE_STYLES: Record<IncidentStatus, string> = {
  Active: 'bg-red-50 text-red-700 border border-red-200',
  Investigating: 'bg-blue-50 text-blue-700 border border-blue-200',
  Contained: 'bg-purple-50 text-purple-700 border border-purple-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
};

export const LiveIncidentTable: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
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

  const activeFromStore = getActiveIncidents().map((inc): IncidentRow => ({
    id: inc.id,
    incident: inc.type,
    location: inc.regionBlock,
    verification: 'Verified',
    risk: inc.status === 'Critical' ? 'Critical' : inc.severityLevel >= 4 ? 'High' : 'Moderate',
    assignedTeam: inc.recommendedTeamIds?.[0] ? inc.recommendedTeamIds[0].replace('TEAM-', 'Team ') : 'Unassigned',
    status: inc.status === 'Critical' || inc.status === 'Active' ? 'Active' : inc.status === 'Contained' ? 'Contained' : 'Resolved',
    lastUpdated: inc.lastUpdated || 'Just now',
  }));

  const combinedRows = activeFromStore;

  const filteredRows = combinedRows.filter((row) => {
    const matchesSearch =
      row.incident.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.assignedTeam.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || row.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.25, ease: 'easeOut' }}
      className="w-full bg-[#FFFFFF] rounded-[24px] border border-[#E5E7EB] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] overflow-hidden"
    >
      {/* Table Header Bar */}
      <div className="p-6 border-b border-[#E5E7EB] flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-[#FFFFFF]">
        <div>
          <h3 className="text-lg font-bold text-[#111827] tracking-tight flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#2563EB]" />
            Live Incident Table
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5">
            Operational Command Center &bull; Real-time field units and risk intelligence
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1 bg-[#F6F7FB] p-1 rounded-xl border border-[#E5E7EB]">
            {['All', 'Active', 'Investigating', 'Contained', 'Resolved'].map((tab) => {
              const isSelected = statusFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setStatusFilter(tab)}
                  className={clsx(
                    'px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer',
                    isSelected
                      ? 'bg-[#111827] text-white shadow-2xs'
                      : 'text-[#6B7280] hover:text-[#111827] hover:bg-[#E5E7EB]/50'
                  )}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[220px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search incidents or teams..."
              className="w-full bg-[#F6F7FB] border border-[#E5E7EB] rounded-xl pl-9 pr-3 py-1.5 text-xs text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:border-[#111827] transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Responsive Table Wrapper */}
      <div className="w-full overflow-x-auto no-scrollbar">
        <table className="w-full text-left border-collapse select-none">
          <thead>
            <tr className="bg-[#F6F7FB] border-b border-[#E5E7EB]">
              <th className="py-3.5 pl-6 pr-4 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                Incident
              </th>
              <th className="py-3.5 px-4 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                Location
              </th>
              <th className="py-3.5 px-4 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                AI Verification
              </th>
              <th className="py-3.5 px-4 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                Risk
              </th>
              <th className="py-3.5 px-4 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                Assigned Team
              </th>
              <th className="py-3.5 px-4 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                Status
              </th>
              <th className="py-3.5 pl-4 pr-6 text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider text-right">
                Last Updated
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            <AnimatePresence>
              {filteredRows.map((row) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="hover:bg-[#F3F4F6] transition-colors duration-150 cursor-pointer group"
                >
                  {/* Incident */}
                  <td className="py-4 pl-6 pr-4 text-sm font-bold text-[#111827]">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-[#F6F7FB] group-hover:bg-[#FFFFFF] border border-[#E5E7EB] flex items-center justify-center transition-colors">
                        <Shield className="w-4 h-4 text-[#111827]" />
                      </div>
                      <div>
                        <div>{row.incident}</div>
                        <div className="text-[10px] text-[#6B7280] font-normal font-mono">{row.id}</div>
                      </div>
                    </div>
                  </td>

                  {/* Location */}
                  <td className="py-4 px-4 text-xs font-semibold text-[#111827]">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-[#6B7280] shrink-0" />
                      <span>{row.location}</span>
                    </div>
                  </td>

                  {/* AI Verification */}
                  <td className="py-4 px-4">
                    {row.verification === 'Verified' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-[#22C55E] text-xs font-semibold border border-emerald-200">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-[#F59E0B] text-xs font-semibold border border-amber-200">
                        <Clock className="w-3.5 h-3.5 animate-pulse" />
                        Pending
                      </span>
                    )}
                  </td>

                  {/* Risk Badge */}
                  <td className="py-4 px-4">
                    <span
                      className={clsx(
                        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold',
                        RISK_BADGE_STYLES[row.risk]
                      )}
                    >
                      <span className={clsx('w-1.5 h-1.5 rounded-full', RISK_DOT_STYLES[row.risk])} />
                      {row.risk}
                    </span>
                  </td>

                  {/* Assigned Team */}
                  <td className="py-4 px-4 text-xs font-semibold text-[#111827]">
                    <div className="flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-[#6B7280]" />
                      <span>{row.assignedTeam}</span>
                    </div>
                  </td>

                  {/* Status Badge */}
                  <td className="py-4 px-4">
                    <span
                      className={clsx(
                        'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold',
                        STATUS_BADGE_STYLES[row.status]
                      )}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-75" />
                      {row.status}
                    </span>
                  </td>

                  {/* Last Updated */}
                  <td className="py-4 pl-4 pr-6 text-xs text-[#6B7280] font-medium text-right font-mono">
                    {row.lastUpdated}
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>

      {filteredRows.length === 0 && (
        <div className="p-12 text-center text-[#6B7280]">
          <Shield className="w-8 h-8 mx-auto text-[#6B7280]/60 mb-2" />
          <p className="text-sm font-semibold text-[#111827]">
            {combinedRows.length === 0
              ? 'No Verified Operations Active — Command Center on Standby'
              : 'No incidents found matching criteria'}
          </p>
          <p className="text-xs mt-1">
            {combinedRows.length === 0
              ? 'Incoming citizen reports will appear here once verified by AI or Officers.'
              : 'Try adjusting your status filter or search query.'}
          </p>
        </div>
      )}

      {/* Table Footer */}
      <div className="px-6 py-3.5 bg-[#F6F7FB] border-t border-[#E5E7EB] flex items-center justify-between text-xs text-[#6B7280]">
        <span>Showing <strong>{filteredRows.length}</strong> of <strong>{combinedRows.length}</strong> operational units</span>
        <span className="flex items-center gap-1 font-medium">
          <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
          Command Center Active &bull; Low Latency Feed
        </span>
      </div>
    </motion.div>
  );
};

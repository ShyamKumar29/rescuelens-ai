import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Inbox, CheckCircle2, Archive, AlertTriangle, ShieldCheck, History } from 'lucide-react';
import { CaseManagementHeader } from './components/CaseManagementHeader';
import { CaseManagementTabs, type CaseManagementTabType } from './components/CaseManagementTabs';
import { CaseReportCard } from './components/CaseReportCard';
import { IncomingSearchAndFilters, type IncomingFilterState } from './components/IncomingSearchAndFilters';
import { IncomingReportCard } from './components/IncomingReportCard';
import { ReviewDrawer } from './components/ReviewDrawer';
import {
  getIncomingReports,
  getVerifiedCases,
  getResolvedCases,
  getReportById,
  verifyCaseReport,
  rejectCaseReport,
  resolveCaseReport,
  requestInfoForCaseReport,
  mergeCaseReport,
  assignOfficerToCaseReport,
  addInvestigationNoteToReport,
} from '../../services/citizenReportService';
import type { CitizenReport } from '../../types';

export const CaseManagementPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CaseManagementTabType>('incoming');
  const [, setRefresh] = useState<number>(0);

  // Phase 7B Investigation Workspace State
  const [selectedReviewReport, setSelectedReviewReport] = useState<CitizenReport | null>(null);
  const [incomingFilters, setIncomingFilters] = useState<IncomingFilterState>({
    searchQuery: '',
    confidenceFilter: 'all',
    priorityFilter: 'all',
    disasterTypeFilter: 'all',
    regionFilter: 'all',
    timeFilter: 'all',
    statusFilter: 'all',
  });

  // Trigger re-render when simulation state updates
  const triggerRefresh = () => setRefresh((prev) => prev + 1);

  const handleVerify = (id: string) => {
    verifyCaseReport(id);
    triggerRefresh();
    if (selectedReviewReport && selectedReviewReport.id === id) {
      setSelectedReviewReport(getReportById(id) || null);
    }
  };

  const handleReject = (id: string) => {
    rejectCaseReport(id);
    triggerRefresh();
    if (selectedReviewReport && selectedReviewReport.id === id) {
      setSelectedReviewReport(getReportById(id) || null);
    }
  };

  const handleResolve = (id: string) => {
    resolveCaseReport(id);
    triggerRefresh();
  };

  const handleMerge = (id: string) => {
    mergeCaseReport(id);
    triggerRefresh();
    if (selectedReviewReport && selectedReviewReport.id === id) {
      setSelectedReviewReport(getReportById(id) || null);
    }
  };

  const handleRequestInfo = (id: string) => {
    requestInfoForCaseReport(id);
    triggerRefresh();
    if (selectedReviewReport && selectedReviewReport.id === id) {
      setSelectedReviewReport(getReportById(id) || null);
    }
  };

  const handleAssignOfficer = (id: string, officerName: string) => {
    assignOfficerToCaseReport(id, officerName);
    triggerRefresh();
    if (selectedReviewReport && selectedReviewReport.id === id) {
      setSelectedReviewReport(getReportById(id) || null);
    }
  };

  const handleAddNote = (id: string, noteText: string) => {
    addInvestigationNoteToReport(id, noteText);
    triggerRefresh();
    if (selectedReviewReport && selectedReviewReport.id === id) {
      setSelectedReviewReport(getReportById(id) || null);
    }
  };

  const handleUpdateIncomingFilters = (updated: Partial<IncomingFilterState>) => {
    setIncomingFilters((prev) => ({ ...prev, ...updated }));
  };

  const handleResetIncomingFilters = () => {
    setIncomingFilters({
      searchQuery: '',
      confidenceFilter: 'all',
      priorityFilter: 'all',
      disasterTypeFilter: 'all',
      regionFilter: 'all',
      timeFilter: 'all',
      statusFilter: 'all',
    });
  };

  const incomingList = getIncomingReports();
  const verifiedList = getVerifiedCases();
  const resolvedList = getResolvedCases();

  // Filtered Incoming Reports (Strictly only Medium 60-89% and Low <60% confidence appear in queue)
  const filteredIncomingReports = useMemo(() => {
    return incomingList.filter((report) => {
      const conf = report.aiConfidence || 75;
      // Do NOT show >=90% in Incoming Reports tab per Phase 7B rules
      if (conf >= 90) return false;

      // Confidence filter
      if (incomingFilters.confidenceFilter === 'medium' && (conf < 60 || conf >= 90)) return false;
      if (incomingFilters.confidenceFilter === 'low' && conf >= 60) return false;

      // Priority filter
      if (
        incomingFilters.priorityFilter !== 'all' &&
        (report.priority || 'Medium') !== incomingFilters.priorityFilter
      ) {
        return false;
      }

      // Disaster type filter
      if (
        incomingFilters.disasterTypeFilter !== 'all' &&
        report.disasterType !== incomingFilters.disasterTypeFilter
      ) {
        return false;
      }

      // Region filter
      if (
        incomingFilters.regionFilter !== 'all' &&
        !report.region.toLowerCase().includes(incomingFilters.regionFilter.toLowerCase())
      ) {
        return false;
      }

      // Status filter
      if (
        incomingFilters.statusFilter !== 'all' &&
        report.status !== incomingFilters.statusFilter
      ) {
        return false;
      }

      // Search Query
      if (incomingFilters.searchQuery.trim() !== '') {
        const query = incomingFilters.searchQuery.toLowerCase();
        const matchesId = report.id.toLowerCase().includes(query);
        const matchesType = report.disasterType.toString().toLowerCase().includes(query);
        const matchesDesc = report.description.toLowerCase().includes(query);
        const matchesRegion = report.region.toLowerCase().includes(query);
        const matchesCitizen = (report.citizenId || '').toLowerCase().includes(query);
        if (!matchesId && !matchesType && !matchesDesc && !matchesRegion && !matchesCitizen) {
          return false;
        }
      }

      return true;
    });
  }, [incomingList, incomingFilters]);

  return (
    <div className="w-full max-w-[1920px] mx-auto flex flex-col gap-6 select-none pb-12">
      {/* Page Header */}
      <CaseManagementHeader />

      {/* Horizontal Tab Navigation */}
      <CaseManagementTabs
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Tab Content Container */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="w-full flex flex-col gap-6"
        >
          {/* Workflow Explanation Banner for Active Tab */}
          {activeTab === 'incoming' && (
            <div className="bg-[#FEF3C7]/60 border border-[#FDE68A] text-[#92400E] p-4 rounded-2xl flex items-center gap-3 text-xs md:text-sm font-semibold shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-[#FEF3C7] flex items-center justify-center shrink-0 text-[#D97706]">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block">Human Officer Verification Queue</span>
                These reports require human review because the AI could not verify them with high confidence (Medium confidence: 60–89% or Low confidence: &lt;60%). High confidence reports (≥90%) are automatically verified into Verified Cases.
              </div>
            </div>
          )}

          {activeTab === 'verified' && (
            <div className="bg-[#ECFDF5]/60 border border-[#A7F3D0] text-[#065F46] p-4 rounded-2xl flex items-center gap-3 text-xs md:text-sm font-semibold shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] flex items-center justify-center shrink-0 text-[#10B981]">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block">Verified Emergency Cases Directory</span>
                Verified emergency cases currently being managed by RescueLens. Includes AI automatically verified reports (≥90%) and officer approved field cases. Available across Mission Control, AI Commander, and Operational Assets.
              </div>
            </div>
          )}

          {activeTab === 'resolved' && (
            <div className="bg-[#EFF6FF]/60 border border-[#BFDBFE] text-[#1E40AF] p-4 rounded-2xl flex items-center gap-3 text-xs md:text-sm font-semibold shadow-2xs">
              <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] flex items-center justify-center shrink-0 text-[#3B82F6]">
                <History className="w-4 h-4" />
              </div>
              <div>
                <span className="font-bold block">Resolved Operations History</span>
                Completed emergency cases. Read-only historical list of finalized operations across regional sectors.
              </div>
            </div>
          )}

          {/* ========================================================= */}
          {/* INCOMING REPORTS WORKSPACE (TOP: Search/Filters, BOTTOM: Cards) */}
          {/* ========================================================= */}
          {activeTab === 'incoming' && (
            <div className="flex flex-col gap-6">
              <IncomingSearchAndFilters
                filters={incomingFilters}
                onFilterChange={handleUpdateIncomingFilters}
                onReset={handleResetIncomingFilters}
                resultsCount={filteredIncomingReports.length}
              />

              {filteredIncomingReports.length > 0 ? (
                <div className="flex flex-col gap-4">
                  <AnimatePresence>
                    {filteredIncomingReports.map((report) => (
                      <IncomingReportCard
                        key={report.id}
                        report={report}
                        onOpenReview={(r) => setSelectedReviewReport(r)}
                      />
                    ))}
                  </AnimatePresence>
                </div>
              ) : (
                <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-16 shadow-xs flex flex-col items-center justify-center text-center gap-4 min-h-[320px]">
                  <div className="w-12 h-12 rounded-2xl bg-[#F3F4F6] border border-[#E5E7EB] flex items-center justify-center text-[#6B7280]">
                    <Inbox className="w-6 h-6 text-[#6B7280]" strokeWidth={1.8} />
                  </div>
                  <div className="flex flex-col gap-1 max-w-md">
                    <h3 className="text-base font-bold text-[#111827]">
                      No Matching Incoming Reports Found
                    </h3>
                    <p className="text-xs font-medium text-[#6B7280] leading-relaxed">
                      Try adjusting or resetting your search query and filters, or all low/medium confidence telemetry has already been triaged.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ========================================================= */}
          {/* VERIFIED & RESOLVED CASES TABS */}
          {/* ========================================================= */}
          {activeTab === 'verified' && (
            verifiedList.length > 0 ? (
              <div className="flex flex-col gap-4">
                <AnimatePresence>
                  {verifiedList.map((report) => (
                    <CaseReportCard
                      key={report.id}
                      report={report}
                      activeTab="verified"
                      onResolve={handleResolve}
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-16 shadow-xs flex flex-col items-center justify-center text-center gap-4 min-h-[320px]">
                <div className="w-12 h-12 rounded-2xl bg-[#F3F4F6] border border-[#E5E7EB] flex items-center justify-center text-[#6B7280]">
                  <CheckCircle2 className="w-6 h-6 text-[#10B981]" strokeWidth={1.8} />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                  <h3 className="text-base font-bold text-[#111827]">No Active Verified Cases</h3>
                  <p className="text-xs font-medium text-[#6B7280] leading-relaxed">
                    There are currently no verified emergency cases active across sectors.
                  </p>
                </div>
              </div>
            )
          )}

          {activeTab === 'resolved' && (
            resolvedList.length > 0 ? (
              <div className="flex flex-col gap-4">
                <AnimatePresence>
                  {resolvedList.map((report) => (
                    <CaseReportCard
                      key={report.id}
                      report={report}
                      activeTab="resolved"
                    />
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="w-full bg-[#FFFFFF] border border-[#E5E7EB] rounded-2xl p-16 shadow-xs flex flex-col items-center justify-center text-center gap-4 min-h-[320px]">
                <div className="w-12 h-12 rounded-2xl bg-[#F3F4F6] border border-[#E5E7EB] flex items-center justify-center text-[#6B7280]">
                  <Archive className="w-6 h-6 text-[#3B82F6]" strokeWidth={1.8} />
                </div>
                <div className="flex flex-col gap-1 max-w-md">
                  <h3 className="text-base font-bold text-[#111827]">No Resolved Cases Recorded</h3>
                  <p className="text-xs font-medium text-[#6B7280] leading-relaxed">
                    Completed emergency operations will be archived and displayed here.
                  </p>
                </div>
              </div>
            )
          )}
        </motion.div>
      </AnimatePresence>

      {/* Slide-over Right Review Drawer for Incoming Reports Investigation */}
      <ReviewDrawer
        report={selectedReviewReport}
        onClose={() => setSelectedReviewReport(null)}
        onApprove={handleVerify}
        onReject={handleReject}
        onMerge={handleMerge}
        onRequestInfo={handleRequestInfo}
        onAssignOfficer={handleAssignOfficer}
        onAddNote={handleAddNote}
      />
    </div>
  );
};
export default CaseManagementPage;

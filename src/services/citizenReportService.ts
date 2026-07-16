import type { CitizenReport, VerificationHistoryEntry } from '../types';
import { syncIncidentFromReport, resolveOrRejectIncidentFromReport, notifyDataListeners } from './resourceService';

// In-memory simulation repository combining Citizen Reports and Case Management verification workflow
let mockCitizenReports: CitizenReport[] = [];

/**
 * Get all citizen/case management records
 */
export const getAllCaseRecords = (): CitizenReport[] => {
  return [...mockCitizenReports];
};

/**
 * Get single report by ID
 */
export const getReportById = (reportId: string): CitizenReport | undefined => {
  return mockCitizenReports.find((r) => r.id === reportId);
};

/**
 * Get Incoming Reports (Medium & Low confidence requiring Officer Review, or marked info requested)
 */
export const getIncomingReports = (): CitizenReport[] => {
  return mockCitizenReports.filter(
    (r) => r.status === 'Awaiting Verification' || r.status === 'Under Review' || r.status === 'Flagged'
  );
};

/**
 * Get Verified Cases (High confidence auto-verified or officer approved)
 */
export const getVerifiedCases = (): CitizenReport[] => {
  return mockCitizenReports.filter((r) => r.status === 'Verified' || r.status === 'Merged');
};

/**
 * Get Resolved Cases (Completed EOC Operations)
 */
export const getResolvedCases = (): CitizenReport[] => {
  return mockCitizenReports.filter((r) => r.status === 'Resolved');
};

/**
 * Officer Action: Verify/Approve an Incoming Report -> Updates only the specific report by ID
 */
export const verifyCaseReport = (reportId: string, officerName: string = 'Command Officer Vance'): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: 'Approved Report & Escalated to Verified Case',
      officer: officerName,
      timestamp: 'Just now',
    },
  ];

  const updated: CitizenReport = {
    ...current,
    status: 'Verified',
    verificationState: 'verified',
    officerDecision: 'approved',
    assignedOfficer: officerName,
    verifiedTimestamp: `Just now by ${officerName}`,
    aiVerificationNotes: `${current.aiVerificationNotes} • Manually reviewed and approved by ${officerName}. Escalated to Verified Emergency Case status.`,
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  syncIncidentFromReport(updated);
  notifyDataListeners();
  return updated;
};

/**
 * Officer Action: Reject / Dismiss an Incoming Report -> Updates only the specific report by ID
 */
export const rejectCaseReport = (reportId: string, officerName: string = 'Command Officer Vance'): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: 'Rejected Report (Dismissed from Queue)',
      officer: officerName,
      timestamp: 'Just now',
    },
  ];

  const updated: CitizenReport = {
    ...current,
    status: 'Rejected',
    verificationState: 'rejected',
    officerDecision: 'rejected',
    assignedOfficer: officerName,
    aiVerificationNotes: `Report reviewed by ${officerName} and marked false positive / duplicate. Dismissed from queue.`,
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  resolveOrRejectIncidentFromReport(updated);
  notifyDataListeners();
  return updated;
};

/**
 * Officer Action: Request More Information from Citizen -> Updates only the specific report by ID
 */
export const requestInfoForCaseReport = (reportId: string, officerName: string = 'Command Officer Vance'): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: 'Requested More Information from Citizen',
      officer: officerName,
      timestamp: 'Just now',
    },
  ];

  const updated: CitizenReport = {
    ...current,
    status: 'Under Review',
    verificationState: 'info_requested',
    officerDecision: 'info_requested',
    requestInfoSent: true,
    assignedOfficer: officerName,
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  notifyDataListeners();
  return updated;
};

/**
 * Officer Action: Merge with Existing Case -> Updates only the specific report by ID
 */
export const mergeCaseReport = (
  reportId: string,
  targetId: string = 'CIT-FLOOD-9701',
  officerName: string = 'Command Officer Vance'
): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: `Merged into Existing Case ${targetId}`,
      officer: officerName,
      timestamp: 'Just now',
    },
  ];

  const updated: CitizenReport = {
    ...current,
    status: 'Merged',
    verificationState: 'merged',
    officerDecision: 'merged',
    mergeTarget: targetId,
    assignedOfficer: officerName,
    verifiedTimestamp: `Just now by ${officerName} (Merged with ${targetId})`,
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  notifyDataListeners();
  return updated;
};

/**
 * Officer Action: Assign Officer -> Updates only the specific report by ID
 */
export const assignOfficerToCaseReport = (reportId: string, officerName: string): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: `Assigned Investigation Officer: ${officerName}`,
      officer: officerName,
      timestamp: 'Just now',
    },
  ];

  const updated: CitizenReport = {
    ...current,
    assignedOfficer: officerName,
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  notifyDataListeners();
  return updated;
};

/**
 * Officer Action: Add Investigation Notes -> Updates only the specific report by ID
 */
export const addInvestigationNoteToReport = (
  reportId: string,
  noteText: string,
  officerName: string = 'Command Officer Vance'
): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const existingNotes = Array.isArray(current.investigationNotes)
    ? current.investigationNotes
    : current.investigationNotes
    ? [current.investigationNotes]
    : [];

  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: 'Added Investigation Note',
      officer: officerName,
      timestamp: 'Just now',
      note: noteText,
    },
  ];

  const updated: CitizenReport = {
    ...current,
    investigationNotes: [...existingNotes, `${noteText} (${officerName})`],
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  notifyDataListeners();
  return updated;
};

/**
 * Officer Action: Mark Verified Case as Resolved -> Moves to Resolved Cases
 */
export const resolveCaseReport = (reportId: string, officerName: string = 'Command Officer Vance'): CitizenReport | null => {
  const index = mockCitizenReports.findIndex((r) => r.id === reportId);
  if (index === -1) return null;

  const current = mockCitizenReports[index];
  const history: VerificationHistoryEntry[] = [
    ...(current.verificationHistory || []),
    {
      action: 'Marked Operation Resolved & Archived',
      officer: officerName,
      timestamp: 'Just now',
    },
  ];

  const updated: CitizenReport = {
    ...current,
    status: 'Resolved',
    assignedOfficer: officerName,
    resolvedTimestamp: `Just now by ${officerName}`,
    verificationHistory: history,
  };

  mockCitizenReports[index] = updated;
  resolveOrRejectIncidentFromReport(updated);
  notifyDataListeners();
  return updated;
};

/**
 * Submit a new citizen report from Citizen Dashboard with automated AI confidence assignment
 */
export const submitCitizenReport = (report: Omit<CitizenReport, 'id' | 'timestamp' | 'status'>): CitizenReport => {
  const randomNum = Math.floor(1000 + Math.random() * 9000);
  const newId = `CIT-${report.disasterType.toString().toUpperCase().replace(/\s+/g, '-')}-${randomNum}`;

  // Simulate AI verification engine confidence calculation
  let aiConf = 85;
  if (report.disasterType.toString().toLowerCase().includes('flood') || report.disasterType.toString().toLowerCase().includes('fire')) {
    aiConf = 93 + Math.floor(Math.random() * 6); // 93% - 98% High Confidence -> Auto Verify
  } else if (report.disasterType.toString().toLowerCase().includes('other') || report.disasterType.toString().toLowerCase().includes('random')) {
    aiConf = 42 + Math.floor(Math.random() * 15); // 42% - 56% Low Confidence -> Needs Attention
  } else {
    aiConf = 68 + Math.floor(Math.random() * 18); // 68% - 85% Medium Confidence -> Officer Review
  }

  const aiLevel: 'High' | 'Medium' | 'Low' = aiConf >= 90 ? 'High' : aiConf >= 60 ? 'Medium' : 'Low';
  const autoVerified = aiConf >= 90;

  const newReport: CitizenReport = {
    ...report,
    id: newId,
    timestamp: 'Just now',
    status: autoVerified ? 'Verified' : 'Awaiting Verification',
    verificationState: autoVerified ? 'verified' : 'unverified',
    officerDecision: autoVerified ? 'approved' : 'pending',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: autoVerified
          ? 'Automatically Verified by AI Neural Engine'
          : 'Report Received in EOC Verification Queue',
        officer: 'AI Neural Engine v4.2',
        timestamp: 'Just now',
      },
    ],
    aiConfidence: aiConf,
    aiConfidenceLevel: aiLevel,
    priority: autoVerified ? 'Critical' : aiLevel === 'Low' ? 'Low' : 'High',
    citizenId: `Citizen #C-${Math.floor(1000 + Math.random() * 9000)}-X`,
    aiVerificationNotes: autoVerified
      ? `Neural Engine verified ${report.disasterType} signatures with ${aiConf}% confidence. Automatically verified and escalated to active Case Management.`
      : aiLevel === 'Low'
      ? `Low neural confidence (${aiConf}%). Submitted field narrative requires officer review before escalation.`
      : `Medium neural confidence (${aiConf}%). Requires human officer triage to verify operational severity.`,
    verifiedTimestamp: autoVerified ? 'Just now (Auto-Verified by AI Engine)' : undefined,
    environmentalContext: {
      weather: autoVerified ? 'Heavy Storm & High Winds' : 'Squall / Moderate Rain',
      rainfall: autoVerified ? '3.5 inches' : '1.2 inches',
      temperature: '58°F / 14°C',
      windSpeed: '18 mph SW',
      riverLevel: autoVerified ? '+4.5 ft (High)' : 'Normal (+0.3 ft)',
    },
    satelliteContext: {
      latestObservation: 'Sentinel-2A Optical & SAR Synthetic Aperture',
      lastUpdated: 'Just now',
      nearbyHazard: `Sector 4 Regional Hazard Buffer`,
      aiSummary: `Satellite SAR interferometry registered surface changes matching reported ${report.disasterType} coordinates.`,
    },
    aiChecklist: autoVerified
      ? [
          '✓ Weather telemetry confirms severe storm system',
          '✓ Multiple corroborating citizen reports nearby',
          '✓ Satellite SAR confirms water/smoke plume',
          '✓ High-resolution optical clarity verified',
        ]
      : [
          '✓ Weather conditions partially match reported event',
          '✓ GPS coordinates validated within active emergency sector',
          '⚠ Satellite observation partially obstructed by cloud cover',
          '⚠ Single citizen field report / review required',
        ],
  };

  mockCitizenReports = [newReport, ...mockCitizenReports];
  if (autoVerified) {
    syncIncidentFromReport(newReport);
  }
  notifyDataListeners();
  return newReport;
};

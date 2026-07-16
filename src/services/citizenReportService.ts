import type { CitizenReport, VerificationHistoryEntry } from '../types';

// In-memory simulation repository combining Citizen Reports and Case Management verification workflow
let mockCitizenReports: CitizenReport[] = [
  // ==========================================
  // 1. INCOMING REPORTS QUEUE (Requires Officer Review: 60-89% Medium or <60% Low)
  // ==========================================
  {
    id: 'CIT-BRIDGE-7412',
    disasterType: 'Bridge Damage',
    description: 'Structural fracture visible on the lower concrete pillar of Main St Bridge following high water pressure. Traffic moving over stressed span.',
    coordinates: { lat: 34.0588, lng: -118.2391 },
    region: 'Sector 4 • River Crossing Alpha',
    priority: 'Critical',
    citizenId: 'Citizen #C-8492-X',
    mediaList: [
      {
        id: 'MED-1',
        url: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'bridge_pillar_fracture.jpg',
      },
    ],
    timestamp: '12 minutes ago',
    status: 'Awaiting Verification',
    verificationState: 'unverified',
    officerDecision: 'pending',
    requestInfoSent: false,
    investigationNotes: [
      'Initial drone sweep requested for lower bridge span.',
      'Checking structural stress sensors with municipal transit authority.',
    ],
    verificationHistory: [
      {
        action: 'Report Received in EOC Verification Queue',
        officer: 'AI Neural Engine v4.2',
        timestamp: '12 minutes ago',
        note: 'Assigned Medium confidence threshold (74%). Structural triage required.',
      },
    ],
    aiConfidence: 74,
    aiConfidenceLevel: 'Medium',
    aiVerificationNotes: 'Neural Engine detected structural anomalies on pillar base (Confidence: 74%). Requires human structural engineering triage before official alert broadcast.',
    environmentalContext: {
      weather: 'Heavy Rain Storm • 24 mm/hr',
      rainfall: '3.2 inches over 6h',
      temperature: '58°F / 14°C',
      windSpeed: '22 mph SSW gusts',
      riverLevel: '+4.8 ft above flood stage (Rising)',
    },
    satelliteContext: {
      latestObservation: 'Sentinel-2A Optical & SAR Synthetic Aperture',
      lastUpdated: '14 minutes ago',
      nearbyHazard: 'River Basin Alpha Overflow Buffer',
      aiSummary: 'SAR backscatter confirms water encroachment along north levee buffer and localized soil liquefaction near bridge footing.',
    },
    aiChecklist: [
      '✓ Weather supports report (High precipitation)',
      '✓ Nearby citizen reports in Sector 4',
      '✓ Satellite partially confirms river swelling',
      '⚠ Image quality is low / partial obstruction',
    ],
  },
  {
    id: 'CIT-STORM-8102',
    disasterType: 'Storm',
    description: 'Downed transformer pole sparking dangerously across residential driveway on Pine Ave during high winds. Live lines arcing across roadway.',
    coordinates: { lat: 34.0611, lng: -118.2541 },
    region: 'Sector 3 • Central Residential Grid',
    priority: 'High',
    citizenId: 'Citizen #C-4518-K',
    mediaList: [
      {
        id: 'MED-STORM-1',
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'downed_transformer_arcing.jpg',
      },
    ],
    timestamp: '18 minutes ago',
    status: 'Awaiting Verification',
    verificationState: 'unverified',
    officerDecision: 'pending',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Report Received in EOC Verification Queue',
        officer: 'AI Neural Engine v4.2',
        timestamp: '18 minutes ago',
      },
    ],
    aiConfidence: 82,
    aiConfidenceLevel: 'Medium',
    aiVerificationNotes: 'Neural Engine verified arcing electrical signatures (Confidence: 82%). Needs officer verification to isolate grid sector 3B feeder.',
    environmentalContext: {
      weather: 'Severe Squall & Wind Gusts',
      rainfall: '0.9 inches',
      temperature: '61°F / 16°C',
      windSpeed: '42 mph SW Peak Gusts',
      riverLevel: 'Normal (+0.2 ft)',
    },
    satelliteContext: {
      latestObservation: 'GOES-18 Lightning Mapper & Infrared',
      lastUpdated: '6 minutes ago',
      nearbyHazard: 'Substation Transformer Feeder Line 4',
      aiSummary: 'GOES-18 optical lightning sensor registered localized electrical arc transient at coordinates 6 minutes ago.',
    },
    aiChecklist: [
      '✓ GOES-18 optical lightning sensor match',
      '✓ High wind speeds confirm pole vulnerability',
      '✓ Nearby reports of power flickering in Sector 3',
      '⚠ Nighttime image glare requires officer confirmation',
    ],
  },
  {
    id: 'CIT-ROAD-6804',
    disasterType: 'Road Block',
    description: 'Large oak tree and mudslide debris completely obstructing both northbound lanes of Ridge Canyon Rd near Mile Marker 14.',
    coordinates: { lat: 34.0912, lng: -118.2845 },
    region: 'Sector 2 • Ridge Foothills Corridor',
    priority: 'High',
    citizenId: 'Citizen #C-3104-B',
    mediaList: [
      {
        id: 'MED-2',
        url: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'mudslide_tree_blockage.jpg',
      },
    ],
    timestamp: '24 minutes ago',
    status: 'Awaiting Verification',
    verificationState: 'unverified',
    officerDecision: 'pending',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Report Received in EOC Verification Queue',
        officer: 'AI Neural Engine v4.2',
        timestamp: '24 minutes ago',
      },
    ],
    aiConfidence: 68,
    aiConfidenceLevel: 'Medium',
    aiVerificationNotes: 'Visual telemetry confirms road obstruction (Confidence: 68%). Partial shadow interference detected. Officer triage needed to dispatch heavy transport clearing units.',
    environmentalContext: {
      weather: 'Saturated Soil & Fog',
      rainfall: '1.8 inches over 12h',
      temperature: '54°F / 12°C',
      windSpeed: '15 mph WSW',
      riverLevel: 'Normal (+0.4 ft)',
    },
    satelliteContext: {
      latestObservation: 'Landsat-9 Thermal Infrared & SAR',
      lastUpdated: '22 minutes ago',
      nearbyHazard: 'Ridge Canyon Mile Marker 14 Landslide Zone',
      aiSummary: 'Thermal anomaly negative. SAR indicates topsoil movement across both northbound lanes of Ridge Canyon Rd.',
    },
    aiChecklist: [
      '✓ Historical mudslide zone corridor',
      '✓ Weather supports topsoil saturation',
      '✓ Satellite confirms roadway debris signature',
      '⚠ Single citizen report / no second witness yet',
    ],
  },
  {
    id: 'CIT-LANDSLIDE-5801',
    disasterType: 'Landslide',
    description: 'Rocks and loose dirt falling onto the shoulder of Coastal Route 1 near North Bluff. Minor rockfall ongoing along embankment.',
    coordinates: { lat: 34.1042, lng: -118.3112 },
    region: 'Sector 1 • North Coastal Route',
    priority: 'Medium',
    citizenId: 'Citizen #C-7721-P',
    mediaList: [
      {
        id: 'MED-LAND-1',
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'coastal_bluff_rockfall.jpg',
      },
    ],
    timestamp: '32 minutes ago',
    status: 'Awaiting Verification',
    verificationState: 'unverified',
    officerDecision: 'pending',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Report Received in EOC Verification Queue',
        officer: 'AI Neural Engine v4.2',
        timestamp: '32 minutes ago',
      },
    ],
    aiConfidence: 54,
    aiConfidenceLevel: 'Low',
    aiVerificationNotes: 'Neural analysis inconclusive (Confidence: 54%). Minor rockfall vs major slope failure cannot be differentiated from mobile photo.',
    environmentalContext: {
      weather: 'Overcast & Drizzle',
      rainfall: '0.4 inches over 24h',
      temperature: '59°F / 15°C',
      windSpeed: '12 mph WNW',
      riverLevel: 'N/A (Coastal Corridor)',
    },
    satelliteContext: {
      latestObservation: 'Sentinel-1 SAR Radar Interferometry',
      lastUpdated: '31 minutes ago',
      nearbyHazard: 'Coastal Bluff Erosion Sector 1A',
      aiSummary: 'Interferometry shows minor slope surface settling over the last 48 hours without catastrophic shear plane release.',
    },
    aiChecklist: [
      '✓ Known coastal erosion hazard zone',
      '✓ Satellite radar shows minor slope settling',
      '⚠ Photo shows minor rock debris only',
      '⚠ AI confidence below 60% threshold',
    ],
  },
  {
    id: 'CIT-UNVERIFIED-4109',
    disasterType: 'Other',
    description: 'Strange cloud formation and potential chemical odor reported near industrial zone. Photo submitted shows blurry skyline.',
    coordinates: { lat: 34.0321, lng: -118.2115 },
    region: 'Sector 3 • East Industrial Yard',
    priority: 'Low',
    citizenId: 'Citizen #C-9912-M',
    mediaList: [
      {
        id: 'MED-3',
        url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'blurry_skyline_capture.jpg',
      },
    ],
    timestamp: '8 minutes ago',
    status: 'Awaiting Verification',
    verificationState: 'unverified',
    officerDecision: 'pending',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Report Received in EOC Verification Queue',
        officer: 'AI Neural Engine v4.2',
        timestamp: '8 minutes ago',
      },
    ],
    aiConfidence: 41,
    aiConfidenceLevel: 'Low',
    aiVerificationNotes: 'Low neural confidence (Confidence: 41%). Submitted media lacks identifiable disaster signatures or hazardous plumes. Flagged for officer review and verification call.',
    environmentalContext: {
      weather: 'Clear & Calm',
      rainfall: '0.0 inches',
      temperature: '68°F / 20°C',
      windSpeed: '6 mph NNE',
      riverLevel: 'Normal (-0.2 ft)',
    },
    satelliteContext: {
      latestObservation: 'Sentinel-2B Optical High-Resolution',
      lastUpdated: '8 minutes ago',
      nearbyHazard: 'Sector 3 East Industrial Park Buffer',
      aiSummary: 'No thermal or particulate plumes detected over industrial yard. Optical clarity 99% with no hazardous signature.',
    },
    aiChecklist: [
      '⚠ Image quality is blurry and out of focus',
      '⚠ No chemical or thermal plume on satellite telemetry',
      '⚠ Weather clear (inconsistent with storm claims)',
      '✓ GPS coordinates verified inside Sector 3',
    ],
  },

  // ==========================================
  // 2. VERIFIED CASES (Official Emergency Cases: AI >=90% or Officer Approved)
  // ==========================================
  {
    id: 'CIT-FLOOD-9701',
    disasterType: 'Flood',
    description: 'Rapidly rising river waters breaking over the levee near Central Gym. Two parked vehicles submerged up to door panels. Immediate rescue boat triage required.',
    coordinates: { lat: 34.0522, lng: -118.2437 },
    region: 'Sector 4 • North River Corridor',
    priority: 'Critical',
    citizenId: 'Citizen #C-1102-A',
    mediaList: [
      {
        id: 'MED-4',
        url: 'https://images.unsplash.com/photo-1547683905-f686c993aae5?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'levee_breach_water_level.jpg',
      },
    ],
    timestamp: '35 minutes ago',
    status: 'Verified',
    verificationState: 'verified',
    officerDecision: 'approved',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Automatically Verified by AI Neural Engine (97% Confidence)',
        officer: 'AI Neural Engine v4.2',
        timestamp: '34 minutes ago',
      },
    ],
    aiConfidence: 97,
    aiConfidenceLevel: 'High',
    aiVerificationNotes: 'Neural Engine verified severe hydrological levee breach with 97% confidence. Automatically verified and escalated to active Case Management and AI Incident Commander.',
    verifiedTimestamp: '34 minutes ago (Auto-Verified by AI Engine)',
    environmentalContext: {
      weather: 'Heavy Torrential Rain',
      rainfall: '4.1 inches over 6h',
      temperature: '57°F / 14°C',
      windSpeed: '25 mph S',
      riverLevel: '+5.6 ft (Overflow)',
    },
  },
  {
    id: 'CIT-FIRE-9502',
    disasterType: 'Fire',
    description: 'Fast-moving dry brush wildfire ignited along the ridge above West Canyon residential zone. Flame heights exceeding 40 feet with strong southwest wind propagation.',
    coordinates: { lat: 34.0811, lng: -118.2912 },
    region: 'Sector 2 • West Ridge Foothills',
    priority: 'Critical',
    citizenId: 'Citizen #C-8819-F',
    mediaList: [
      {
        id: 'MED-5',
        url: 'https://images.unsplash.com/photo-1574482620811-1aa16ffe3c82?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'canyon_ridge_wildfire.jpg',
      },
    ],
    timestamp: '48 minutes ago',
    status: 'Verified',
    verificationState: 'verified',
    officerDecision: 'approved',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Automatically Verified by AI Neural Engine (95% Confidence)',
        officer: 'AI Neural Engine v4.2',
        timestamp: '47 minutes ago',
      },
    ],
    aiConfidence: 95,
    aiConfidenceLevel: 'High',
    aiVerificationNotes: 'High-definition thermal and optical telemetry confirmed active wildland fire ignition (Confidence: 95%). Automatically verified. Connected to Mission Control Sector 2 Taskforce.',
    verifiedTimestamp: '47 minutes ago (Auto-Verified by AI Engine)',
    environmentalContext: {
      weather: 'Hot & Dry Relative Humidity 12%',
      rainfall: '0.0 inches',
      temperature: '88°F / 31°C',
      windSpeed: '28 mph SW Gusts',
      riverLevel: 'Normal',
    },
  },

  // ==========================================
  // 3. RESOLVED CASES (Completed Emergency Operations)
  // ==========================================
  {
    id: 'CIT-LANDSLIDE-9205',
    disasterType: 'Landslide',
    description: 'Major mudslide across Highway 101 north tunnel entrance. Debris cleared by Team Bravo heavy machinery taskforce. All lanes reopened safely.',
    coordinates: { lat: 34.1124, lng: -118.3201 },
    region: 'Sector 1 • North Highway Pass',
    priority: 'High',
    citizenId: 'Citizen #C-5541-R',
    mediaList: [
      {
        id: 'MED-6',
        url: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'cleared_highway_tunnel.jpg',
      },
    ],
    timestamp: 'Yesterday at 14:20',
    status: 'Resolved',
    verificationState: 'verified',
    officerDecision: 'approved',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Case Resolved & Debris Cleared by Team Bravo',
        officer: 'Command Officer Rostova',
        timestamp: 'Yesterday at 18:45',
      },
    ],
    aiConfidence: 94,
    aiConfidenceLevel: 'High',
    aiVerificationNotes: 'Initial report verified automatically with 94% confidence. Case closed following verified field clearance report from Team Bravo.',
    verifiedTimestamp: 'Yesterday at 14:21',
    resolvedTimestamp: 'Yesterday at 18:45 by EOC Command Officer Rostova',
  },
  {
    id: 'CIT-STORM-8819',
    disasterType: 'Storm',
    description: 'Transformer explosion and downed high-voltage power lines across Elm St during severe thunderstorm. Power grid isolated and lines secured by municipal utility crew.',
    coordinates: { lat: 34.0415, lng: -118.2251 },
    region: 'Sector 3 • Central Urban District',
    priority: 'High',
    citizenId: 'Citizen #C-2109-S',
    mediaList: [
      {
        id: 'MED-7',
        url: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80',
        type: 'photo',
        name: 'downed_power_lines.jpg',
      },
    ],
    timestamp: '2 days ago',
    status: 'Resolved',
    verificationState: 'verified',
    officerDecision: 'approved',
    requestInfoSent: false,
    investigationNotes: [],
    verificationHistory: [
      {
        action: 'Operation Finalized & Hazard Neutralized',
        officer: 'Command Officer M. Vance',
        timestamp: 'Yesterday at 09:15',
      },
    ],
    aiConfidence: 88,
    aiConfidenceLevel: 'Medium',
    aiVerificationNotes: 'Medium confidence verification (88%). Officer approved and dispatched electrical containment unit. Hazard neutralized.',
    verifiedTimestamp: '2 days ago by Officer M. Vance',
    resolvedTimestamp: 'Yesterday at 09:15 by EOC Command Officer M. Vance',
  },
];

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
  return newReport;
};

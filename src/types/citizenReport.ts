export type CitizenDisasterType =
  | 'Flood'
  | 'Fire'
  | 'Earthquake'
  | 'Landslide'
  | 'Storm'
  | 'Medical Emergency'
  | 'Road Block'
  | 'Bridge Damage'
  | 'Other';

export interface CitizenReportMedia {
  id: string;
  url: string;
  type: 'photo' | 'video';
  name: string;
}

export interface EnvironmentalContext {
  weather: string;
  rainfall: string;
  temperature: string;
  windSpeed: string;
  riverLevel: string;
}

export interface SatelliteContext {
  latestObservation: string;
  lastUpdated: string;
  nearbyHazard: string;
  aiSummary: string;
}

export interface VerificationHistoryEntry {
  action: string;
  officer: string;
  timestamp: string;
  note?: string;
}

export interface CitizenReport {
  id: string;
  disasterType: CitizenDisasterType | string;
  description: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  region: string;
  mediaList: CitizenReportMedia[];
  timestamp: string;
  status: 'Awaiting Verification' | 'Under Review' | 'Flagged' | 'Verified' | 'Rejected' | 'Resolved' | 'Merged';
  verificationState?: 'unverified' | 'in_progress' | 'verified' | 'rejected' | 'merged' | 'info_requested';
  officerDecision?: 'pending' | 'approved' | 'rejected' | 'info_requested' | 'merged';
  aiConfidence?: number; // 0 - 100 percentage
  aiConfidenceLevel?: 'High' | 'Medium' | 'Low';
  aiVerificationNotes?: string;
  assignedOfficer?: string;
  verifiedTimestamp?: string;
  resolvedTimestamp?: string;
  priority?: 'Critical' | 'High' | 'Medium' | 'Low';
  citizenId?: string;
  environmentalContext?: EnvironmentalContext;
  satelliteContext?: SatelliteContext;
  aiChecklist?: string[];
  requestInfoSent?: boolean;
  mergeTarget?: string;
  investigationNotes?: string[];
  verificationHistory?: VerificationHistoryEntry[];
}

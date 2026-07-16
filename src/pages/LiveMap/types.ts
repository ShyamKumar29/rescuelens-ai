export type MarkerType =
  | 'flood'
  | 'wildfire'
  | 'landslide'
  | 'storm'
  | 'earthquake'
  | 'shelter'
  | 'hospital'
  | 'emergency-team'
  | 'citizen-report'
  | 'ngo'
  | 'road-closure';

export type RiskLevel = 'Critical' | 'High' | 'Moderate' | 'Low';
export type VerificationStatus = 'Verified' | 'Pending' | 'Rejected' | 'Resolved';
export type TimeFilter = 'all' | 'last-hour' | 'today' | 'week';
export type DisasterFilter = 'all' | 'flood' | 'wildfire' | 'landslide' | 'storm' | 'earthquake';

export interface TimelineEntry {
  id: string;
  time: string;
  text: string;
  status?: string;
}

export interface MapMarkerDetails {
  aiVerification: number; // e.g. 96
  satelliteMatch: 'High' | 'Moderate' | 'Low';
  rainfall?: string;
  riverLevel?: string;
  windSpeed?: string;
  containment?: string;
  affectedPopulation: number;
  citizenReportsCount: number;
  nearbySheltersCount: number;
  nearbyTeamsCount: number;
  timeline: TimelineEntry[];
  recommendedActions: string[];
  capacity?: string;
  contact?: string;
  resourcesAvailable?: number;
}

export interface MapMarkerData {
  id: string;
  type: MarkerType;
  title: string;
  locationName: string;
  regionBlock: string; // 'Block A', 'Block B', 'River Basin', etc.
  coordinates: [number, number]; // [lat, lng]
  risk: RiskLevel;
  status: VerificationStatus;
  timestamp: string;
  active: boolean; // pulses if true
  details: MapMarkerDetails;
}

export type LayerToggleState = Record<MarkerType, boolean>;

export interface RiskOverlayRegion {
  id: string;
  name: string; // 'Block A', 'Block B', 'River Basin', etc.
  center: [number, number];
  radius: number; // radius in meters for circular heatmap zone
  risk: RiskLevel;
  color: string;
  fillOpacity: number;
  threatScore: number;
  activeIncidents: number;
  recommendation: string;
}

export interface TelemetryFeedItem {
  id: string;
  time: string;
  title: string;
  description: string;
  type: MarkerType;
  region: string;
  verified: boolean;
}

export interface AISummaryData {
  overallThreat: number;
  threatStatus: RiskLevel;
  primaryHotspot: string;
  highestRiskRegion: string;
  monitoredRegionsCount: number;
  activeIncidentsCount: number;
  recommendation: string;
  updatedAgo: string;
}

export interface FilterState {
  searchQuery: string;
  disasterType: DisasterFilter;
  riskLevel: 'all' | RiskLevel;
  verification: 'all' | VerificationStatus;
  timeRange: TimeFilter;
}

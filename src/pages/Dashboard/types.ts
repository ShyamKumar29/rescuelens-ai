export type RiskLevel = 'Critical' | 'High' | 'Moderate' | 'Low';

export type VerificationStatus = 'Verified' | 'Pending';

export type IncidentStatus = 'Active' | 'Investigating' | 'Contained' | 'Resolved';

export interface IncidentRow {
  id: string;
  incident: string;
  location: string;
  verification: VerificationStatus;
  risk: RiskLevel;
  assignedTeam: string;
  status: IncidentStatus;
  lastUpdated: string;
}

export interface MetricCardData {
  id: string;
  title: string;
  value: string | number;
  trend: string;
  subLabel?: string;
  accent: 'red' | 'blue' | 'orange' | 'green';
  icon: string;
}

export interface HeatmapSector {
  id: string;
  code: string;
  name: string;
  risk: RiskLevel;
  activeIncidents: number;
  lastUpdated: string;
}

export interface TrendDataPoint {
  time: string;
  incidents: number;
}

export interface WeatherCardData {
  id: string;
  label: string;
  value: string;
  trend: string;
  trendUp?: boolean;
  icon: string;
}

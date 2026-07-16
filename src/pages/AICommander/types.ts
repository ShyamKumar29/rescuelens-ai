export interface AICommanderIncidentData {
  id: string;
  type: string;
  title: string;
  location: string;
  threatScore: number;
  threatLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  confidence: number;
  affectedPopulation: number;
  status: string;
  lastUpdated: string;
  aiProcessingStatus: 'Completed' | 'Processing' | 'Pending';
  overviewText: string;
  recommendedTeam: string;
  nearestShelter: string;
  estimatedArrival: string;
  telemetryCount?: number;
  citizenReportsCount?: number;
  weatherSnapshot?: {
    rainfallRate: string;
    windSpeed: string;
    temperature: string;
    riverLevel: string;
  };
  satelliteMetadata?: {
    satelliteId: string;
    lastPassUTC: string;
    resolution: string;
    sarConfidence: string;
  };
}

export interface SuggestedActionItem {
  id: string;
  label: string;
  category?: 'explanation' | 'prediction' | 'action' | 'summary';
}

export type CommandActionType =
  | 'Generate Report'
  | 'Generate Public Alert'
  | 'Export Incident'
  | 'Dispatch Resources';

export interface SimulationToastData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  type?: 'success' | 'info' | 'warning';
}

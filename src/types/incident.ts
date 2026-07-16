export interface Incident {
  id: string;
  title: string;
  type: 'Flood' | 'Wildfire' | 'Landslide' | 'Earthquake' | 'Industrial Accident' | 'Severe Storm' | string;
  regionBlock: string; // e.g., 'River Basin', 'Forest East', 'Hill Sector'
  coordinates: {
    lat: number;
    lng: number;
  };
  status: 'Critical' | 'Active' | 'Contained' | 'Resolved' | string;
  severityLevel: 1 | 2 | 3 | 4 | 5 | number; // 5 is maximum emergency state
  aiConfidence: number; // percentage 0-100
  threatScore: number; // percentage 0-100
  recommendedTeamIds: string[]; // Team IDs
  assignedMissionIds: string[]; // Mission IDs
  affectedPopulationEstimated: number;
  assignedShelterIds: string[]; // Shelter IDs
  assignedHospitalIds: string[]; // Hospital IDs
  generatedAlertIds: string[]; // Alert IDs originating from this incident
  startTime: string;
  lastUpdated: string;
  description: string;
  recommendedActions?: string[];
}

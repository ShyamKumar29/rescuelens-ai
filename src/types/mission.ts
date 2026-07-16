export interface Mission {
  id: string;
  title: string;
  type: 'Flood Response' | 'Wildfire Defense' | 'Search & Rescue' | 'Medical Evacuation' | 'Infrastructure Repair' | 'Logistics Supply';
  priority: 'Critical' | 'High' | 'Moderate' | 'Low';
  status: 'Pending' | 'In Progress' | 'Staged' | 'Completed' | 'Aborted';
  assignedIncidentId: string; // Incident ID
  assignedTeamIds: string[]; // Team IDs
  assignedVehicleIds: string[]; // Vehicle IDs
  assignedEquipmentIds: string[]; // Equipment IDs
  destinationLocation: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  objectives: string[];
  startTime: string;
  estimatedCompletionTime: string | null;
  actualCompletionTime?: string | null;
}

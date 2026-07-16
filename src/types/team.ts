export interface Team {
  id: string;
  name: string;
  type: string;
  status: 'Available' | 'Busy' | 'En Route' | 'Offline' | 'Staged';
  baseLocation: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  members: string[]; // Personnel IDs
  assignedVehicleId: string | null; // Vehicle ID
  assignedEquipmentIds: string[]; // Equipment IDs
  currentMissionId: string | null; // Mission ID
  assignedIncidentId: string | null; // Incident ID
  assignedShelterId: string | null; // Shelter ID
  assignedHospitalId: string | null; // Hospital ID
  readiness: number; // 0 - 100 percentage
  estimatedArrival: string | null;
  lastUpdated: string;
  notes?: string;
  communicationChannel?: string;
}

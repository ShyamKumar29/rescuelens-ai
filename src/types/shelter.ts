export interface Shelter {
  id: string;
  name: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  status: 'Active' | 'Standby' | 'At Capacity' | 'Closed';
  capacity: number; // Total occupancy limit
  currentOccupancy: number; // Currently housed
  availableBeds: number;
  medicalSupport: boolean;
  medicalStaffCount: number;
  foodSuppliesDays: number; // Days of food supplies remaining at current rate
  waterSuppliesDays: number; // Days of potable water remaining
  assignedTeamIds: string[]; // Team IDs deployed or assigned to this shelter
  assignedIncidentIds: string[]; // Incident IDs utilizing this shelter
  nearestHospitalId: string | null; // Hospital ID
  contactPhone: string;
}

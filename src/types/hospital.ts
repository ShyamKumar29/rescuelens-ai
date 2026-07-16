export interface Hospital {
  id: string;
  name: string;
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  emergencyStatus: 'Normal' | 'Elevated Surge' | 'Critical Surge' | 'Diversion';
  traumaCapability: 'Level I Trauma' | 'Level II Trauma' | 'Level III Trauma' | 'General Emergency';
  totalEmergencyBeds: number;
  availableEmergencyBeds: number;
  totalIcuBeds: number;
  availableIcuBeds: number;
  doctorCount: number;
  nurseCount: number;
  assignedShelterIds: string[]; // Shelter IDs supported by this hospital
  assignedTeamIds: string[]; // Team IDs operating or evacuating to this hospital
  activeIncidentIds: string[]; // Incident IDs generating casualties for this facility
  helipadAvailable: boolean;
  contactPhone: string;
}

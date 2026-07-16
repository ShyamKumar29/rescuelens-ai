export interface Personnel {
  id: string;
  firstName: string;
  lastName: string;
  role: 'Doctor' | 'Paramedic' | 'Firefighter' | 'Police Officer' | 'Civil Engineer' | 'Drone Pilot' | 'Logistics Coordinator' | 'Volunteer Leader';
  rankOrTitle: string;
  specialization: string[];
  status: 'On Duty' | 'Deployed' | 'Off Duty' | 'On Call';
  availability: 'Available' | 'Assigned' | 'Resting';
  currentShift: string; // e.g., '06:00 - 18:00 Alpha Shift'
  assignedTeamId: string | null; // Team ID
  assignedMissionId: string | null; // Mission ID
  contactNumber: string;
  medicalCertification?: string;
  badgeId?: string;
  assignedVehicleId?: string | null;
  assignedIncidentId?: string | null;
  experienceYears?: number;
  experienceLevel?: string;
  certifications?: string[];
  emergencyContact?: string;
  currentLocation?: string;
  lastActivity?: string;
  deploymentHistory?: Array<{
    missionTitle: string;
    date: string;
    roleOrOutcome: string;
  }>;
  readiness?: number;
}

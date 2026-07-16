export interface Equipment {
  id: string;
  name: string;
  category: 'Medical' | 'Water Rescue' | 'Surveillance & Recon' | 'Power & Lighting' | 'Communications' | 'Heavy Rescue';
  serialNumber: string;
  condition: 'Optimal' | 'Good' | 'Needs Service' | 'Critical Wear';
  availability: 'Available' | 'Deployed' | 'Reserved' | 'In Repair';
  assignedTeamId: string | null; // Team ID
  currentMissionId: string | null; // Mission ID
  location: string;
  batteryOrFuelLevel?: number; // 0 - 100 percentage
}

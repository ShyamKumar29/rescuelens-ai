export interface Vehicle {
  id: string;
  name: string;
  type: 'Rescue Boat' | 'Ambulance' | 'Fire Truck' | 'Medical Van' | 'Drone Unit' | 'Transport Truck' | 'Helicopter';
  callsign: string;
  status: 'Available' | 'In Use' | 'Maintenance' | 'Dispatched';
  fuelLevel: number; // 0 - 100 percentage
  capacity: {
    passengers: number;
    cargoKg?: number;
    stretchers?: number;
  };
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  assignedTeamId: string | null; // Team ID
  assignedMissionId: string | null; // Mission ID
  lastMaintenance: string;
}

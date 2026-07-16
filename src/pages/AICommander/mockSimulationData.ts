import type { AICommanderIncidentData } from './types';

export const REUSABLE_SIMULATION_INCIDENT: AICommanderIncidentData = {
  id: 'INC-001',
  type: 'Flood',
  title: 'Sacramento River Basin Overflow & Levee Seepage',
  location: 'River Basin',
  threatScore: 82,
  threatLevel: 'High',
  confidence: 96,
  affectedPopulation: 12430,
  status: 'Verified',
  recommendedTeam: 'Team Alpha',
  nearestShelter: 'Shelter #4',
  estimatedArrival: '6 minutes',
  lastUpdated: '12 seconds ago',
  aiProcessingStatus: 'Completed',
  overviewText:
    'Heavy rainfall combined with rapidly increasing river levels has significantly elevated flood risk across River Basin. Satellite imagery, weather forecasts, and verified citizen reports strongly indicate ongoing flood expansion toward the north-east sector.',
  telemetryCount: 42,
  citizenReportsCount: 18,
  weatherSnapshot: {
    rainfallRate: '45 mm/hr (Intense)',
    windSpeed: '28 knots WNW',
    temperature: '14°C / 57°F',
    riverLevel: '7.4m (+1.2m above flood crest)',
  },
  satelliteMetadata: {
    satelliteId: 'GOES-R / Sentinel-1 SAR Array #104',
    lastPassUTC: '11:42:18 UTC (Processed)',
    resolution: '10m Multi-Spectral Radiometer',
    sarConfidence: '98.4% Surface Water Inundation Match',
  },
};

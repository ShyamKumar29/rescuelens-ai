import type {
  MapMarkerData,
  RiskOverlayRegion,
  TelemetryFeedItem,
  AISummaryData,
  LayerToggleState,
  FilterState,
  MarkerType,
} from './types';

// Operational Center: River Basin & Metropolitan Emergency Grid (Sacramento Region coordinates as baseline)
export const OPERATIONAL_CENTER_COORDS: [number, number] = [38.5816, -121.4944];
export const DEFAULT_MAP_ZOOM = 12;

export const INITIAL_LAYER_STATE: LayerToggleState = {
  flood: true,
  wildfire: true,
  landslide: true,
  storm: true,
  earthquake: true,
  shelter: true,
  hospital: true,
  'emergency-team': true,
  'citizen-report': true,
  ngo: true,
  'road-closure': true,
};

export const INITIAL_FILTER_STATE: FilterState = {
  searchQuery: '',
  disasterType: 'all',
  riskLevel: 'all',
  verification: 'all',
  timeRange: 'all',
};

export const RISK_OVERLAY_REGIONS: RiskOverlayRegion[] = [
  {
    id: 'river-basin',
    name: 'River Basin Sector',
    center: [38.5816, -121.4944],
    radius: 3400,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
  {
    id: 'block-a',
    name: 'Block A (Northern Industrial Sector)',
    center: [38.618, -121.505],
    radius: 2800,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
  {
    id: 'block-b',
    name: 'Block B (Eastern Foothill Corridor)',
    center: [38.595, -121.435],
    radius: 2900,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
  {
    id: 'block-c',
    name: 'Block C (Southeastern Agricultural Basin)',
    center: [38.542, -121.442],
    radius: 3100,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
  {
    id: 'block-d',
    name: 'Block D (Southern Medical & Civic Center)',
    center: [38.535, -121.498],
    radius: 2700,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
  {
    id: 'block-e',
    name: 'Block E (Western Residential Zone)',
    center: [38.558, -121.565],
    radius: 3000,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
  {
    id: 'block-f',
    name: 'Block F (Northwestern Ridge & Forest Access)',
    center: [38.612, -121.562],
    radius: 3200,
    risk: 'Low',
    color: '#22C55E',
    fillOpacity: 0.15,
    threatScore: 0,
    activeIncidents: 0,
    recommendation: 'No active emergencies detected. Routine sensor monitoring active.',
  },
];

export const MOCK_MARKERS: MapMarkerData[] = [];

export const INITIAL_AI_SUMMARY: AISummaryData = {
  overallThreat: 0,
  threatStatus: 'Low',
  primaryHotspot: 'All Sectors Clear',
  highestRiskRegion: 'None Active',
  monitoredRegionsCount: 12,
  activeIncidentsCount: 0,
  recommendation: 'All regional sectors normal. Command center neural engine conducting real-time autonomous surveillance of field telemetries.',
  updatedAgo: 'Just now',
};

export const INITIAL_TELEMETRY_FEED: TelemetryFeedItem[] = [];

export const MARKER_TYPE_CONFIG: Record<MarkerType, { label: string; color: string; bgColor: string; borderColor: string }> = {
  flood: { label: 'Flood', color: '#EF4444', bgColor: 'bg-red-500', borderColor: 'border-red-600' },
  wildfire: { label: 'Wildfire', color: '#F97316', bgColor: 'bg-orange-500', borderColor: 'border-orange-600' },
  landslide: { label: 'Landslide', color: '#F59E0B', bgColor: 'bg-amber-500', borderColor: 'border-amber-600' },
  storm: { label: 'Storm', color: '#6366F1', bgColor: 'bg-indigo-500', borderColor: 'border-indigo-600' },
  earthquake: { label: 'Earthquake', color: '#EC4899', bgColor: 'bg-pink-500', borderColor: 'border-pink-600' },
  shelter: { label: 'Shelter', color: '#22C55E', bgColor: 'bg-emerald-500', borderColor: 'border-emerald-600' },
  hospital: { label: 'Hospital', color: '#3B82F6', bgColor: 'bg-blue-500', borderColor: 'border-blue-600' },
  'emergency-team': { label: 'Emergency Team', color: '#1D4ED8', bgColor: 'bg-blue-700', borderColor: 'border-blue-800' },
  'citizen-report': { label: 'Citizen Report', color: '#EAB308', bgColor: 'bg-yellow-500', borderColor: 'border-yellow-600' },
  ngo: { label: 'NGO / Aid', color: '#8B5CF6', bgColor: 'bg-purple-500', borderColor: 'border-purple-600' },
  'road-closure': { label: 'Road Closure', color: '#6B7280', bgColor: 'bg-gray-500', borderColor: 'border-gray-600' },
};

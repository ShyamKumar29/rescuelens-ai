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
    rainfallRate: '45 mm/hr',
    windSpeed: '28 knots WNW',
    temperature: '14°C',
    riverLevel: '7.4m (+1.2m above flood crest)',
  },
  satelliteMetadata: {
    satelliteId: 'GOES-R / Sentinel-1 SAR Array #104',
    lastPassUTC: '11:42:18 UTC',
    resolution: '10m Multi-Spectral Radiometer',
    sarConfidence: '98.4% Surface Water Inundation Match',
  },

  // Section 1: AI Confidence Analysis Data
  confidenceAnalysis: {
    overallConfidence: 96,
    weights: [
      {
        sourceName: 'Satellite Imagery',
        weightPercent: 38,
        explanation: 'Sentinel-1 SAR synthetic aperture scan indicates exact boundary expansion.',
        tooltipText: 'Satellite imagery confirms flood expansion using recent observations.',
        iconName: 'Satellite',
      },
      {
        sourceName: 'Weather Forecast',
        weightPercent: 24,
        explanation: 'Sustained precipitation cells over upper watershed feeding river crest.',
        tooltipText: 'High rainfall rate (45 mm/hr) verified across multi-doppler radar feeds.',
        iconName: 'CloudRain',
      },
      {
        sourceName: 'River Sensors',
        weightPercent: 16,
        explanation: 'Stream gauge #14 telemetry reads +1.2m above levee crest stage.',
        tooltipText: 'Automated pressure transducers confirm rapid streamflow elevation.',
        iconName: 'Activity',
      },
      {
        sourceName: 'Citizen Reports',
        weightPercent: 12,
        explanation: '18 geo-verified distress signals clustered along Route 104 lowlands.',
        tooltipText: 'Triangulated SOS beacons cross-verified with drone thermal reconnaissance.',
        iconName: 'Users',
      },
      {
        sourceName: 'Historical Data',
        weightPercent: 6,
        explanation: 'Hydraulic behavior matches 92% progression of 2018 Basin overflow.',
        tooltipText: 'Historical hydrodynamic simulation correlates current levee seepage vectors.',
        iconName: 'Database',
      },
      {
        sourceName: 'Infrastructure',
        weightPercent: 4,
        explanation: 'Bridge structural sensors report 14% elevated foundation scour.',
        tooltipText: 'South Bridge strain gauges confirm localized structural scour pressure.',
        iconName: 'ShieldAlert',
      },
    ],
  },

  // Section 2: Evidence Panel Data
  evidenceItems: [
    {
      id: 'ev-sat-01',
      title: 'Satellite Evidence',
      status: 'Verified',
      confidence: 98,
      timestamp: 'Updated 8 seconds ago',
      summary: 'Flood expansion detected in the north-east sector.',
      iconName: 'Satellite',
      expandedDetails: {
        dataPoints: [
          'Inundation Surface Area: 3.2 sq km verified via Sentinel-1 SAR',
          'Radar Backscatter Match: 98.4% standing water profile',
          'Cloud Penetration Scan: Unobstructed microwave imaging pass #104',
        ],
        verificationSource: 'National Orbital Reconnaissance Grid & USGS Water Array',
        rawSensorValue: 'SAR Backscatter Coefficient: -18.4 dB',
        crossCheckedWith: 'Drone Reconnaissance Flight #12 (Alpha Squadron)',
      },
    },
    {
      id: 'ev-wea-02',
      title: 'Weather Forecast',
      status: 'Verified',
      confidence: 94,
      timestamp: 'Updated 1 minute ago',
      summary: '45 mm/hr sustained precipitation predicted over next 4 hours.',
      iconName: 'CloudRain',
      expandedDetails: {
        dataPoints: [
          'Precipitation Rate: 45 mm/hr sustained over upper catchment',
          'Storm Cell Velocity: 28 knots WNW tracking directly toward River Basin',
          'Atmospheric Saturation: 99% relative humidity, continuous convective band',
        ],
        verificationSource: 'NOAA Multi-Doppler Radar & Weather Station Alpha',
        rawSensorValue: 'Barometric Pressure: 992 hPa (Dropping)',
        crossCheckedWith: 'Regional Automated Weather Station Network (RAWS)',
      },
    },
    {
      id: 'ev-riv-03',
      title: 'River Sensors',
      status: 'Verified',
      confidence: 99,
      timestamp: 'Live stream (12s ago)',
      summary: 'Gauge #14 indicates water level at 7.4m (+1.2m above crest threshold).',
      iconName: 'Activity',
      expandedDetails: {
        dataPoints: [
          'Stream Stage Gauge #14: 7.40m (+1.2m above flood stage crest)',
          'Discharge Velocity: 1,840 cubic meters/sec (+310 m³/s above safe margin)',
          'Turbidity Index: 420 NTU indicating active sediment scour along embankment',
        ],
        verificationSource: 'Hydrological Telemetry Node Array #14-B',
        rawSensorValue: 'Hydrostatic Transducer Voltage: 4.82V (Alert State)',
        crossCheckedWith: 'Downstream Ultrasonic Level Sensors #15 & #16',
      },
    },
    {
      id: 'ev-cit-04',
      title: 'Citizen Reports',
      status: 'Triangulated',
      confidence: 91,
      timestamp: 'Updated 3 minutes ago',
      summary: '18 geo-verified citizen distress alerts reporting levee overtopping near Route 104.',
      iconName: 'Users',
      expandedDetails: {
        dataPoints: [
          'Emergency Calls Triangulated: 18 unique verified GPS coordinates',
          'Cluster Center: 38.5816° N, 121.4944° W (Route 104 intersection)',
          'Primary Report Theme: Rapid roadway flooding and levee seepage',
        ],
        verificationSource: 'AI NLP Emergency Call Filtering & Cell Tower Multilateration',
        rawSensorValue: 'Report Clustering Density: 4.5 alerts / sq km',
        crossCheckedWith: 'Local Traffic Camera Feed #84 (Route 104 North)',
      },
    },
    {
      id: 'ev-his-05',
      title: 'Historical Similarity',
      status: 'Correlated',
      confidence: 89,
      timestamp: 'Model index match',
      summary: '92% hydrodynamic progression similarity to 2018 Sacramento Basin overflow event.',
      iconName: 'Database',
      expandedDetails: {
        dataPoints: [
          'Reference Incident: 2018 Sacramento Basin Overflow (ID: HIST-2018-04)',
          'Hydrograph Profile Match: 92.4% Pearson correlation on 6-hour rise slope',
          'Projected Inundation Contour: Matches 2018 Phase 2 flood boundary exactly',
        ],
        verificationSource: 'RescueLens AI Historical Hydrological Memory Bank',
        rawSensorValue: 'Dynamic Time Warping (DTW) Distance: 0.042 (High Match)',
        crossCheckedWith: 'USACE Floodplain Simulation Atlas v3.1',
      },
    },
    {
      id: 'ev-inf-06',
      title: 'Infrastructure Status',
      status: 'Critical',
      confidence: 95,
      timestamp: 'Updated 4 minutes ago',
      summary: 'South Bridge structural stress sensors show 14% elevation in foundation scour pressure.',
      iconName: 'ShieldAlert',
      expandedDetails: {
        dataPoints: [
          'Foundation Scour Pressure: +14.2% above baseline strain threshold',
          'Vibration Piezo Array: 2.4 Hz harmonic drift detected on Pier 3',
          'Levee Seepage Rate: 18 liters/minute through Sector B retaining berm',
        ],
        verificationSource: 'Department of Transportation Structural Telemetry Network',
        rawSensorValue: 'Scour Piezo Resistance: 312 Ohms (Warning Threshold)',
        crossCheckedWith: 'Automated Laser Inclinometer Array (South Bridge)',
      },
    },
  ],

  // Section 3: AI Reasoning Timeline Data
  reasoningTimeline: [
    {
      id: 'tl-01',
      time: '09:18',
      title: 'Heavy rainfall detected.',
      description: 'Multi-sensor weather radar network identified sustained localized convective precipitation cell over upper catchment.',
      iconName: 'CloudRain',
    },
    {
      id: 'tl-02',
      time: '09:24',
      title: 'River level exceeded threshold.',
      description: 'Stream gauge Station #14 triggered automated crest warning (+0.4m above flood stage) with accelerating discharge velocity.',
      iconName: 'Activity',
    },
    {
      id: 'tl-03',
      time: '09:28',
      title: 'Satellite imagery confirmed expansion.',
      description: 'Sentinel-1 Synthetic Aperture Radar (SAR) pass confirmed 3.2 sq km of surface water inundation spreading toward north-east.',
      iconName: 'Satellite',
    },
    {
      id: 'tl-04',
      time: '09:31',
      title: '18 citizen reports verified.',
      description: 'AI neural triangulation filtered and clustered SOS reports along North-East agricultural sectors and Route 104 intersection.',
      iconName: 'Users',
    },
    {
      id: 'tl-05',
      time: '09:34',
      title: 'Flood confidence increased to 96%.',
      description: 'Multi-layer consensus reached across all 6 telemetry vectors; predictive expansion model locked and command recommendations synthesized.',
      iconName: 'ShieldCheck',
    },
  ],

  // Section 4: Prediction Engine Data
  predictionData: {
    predictedSpreadDirection: 'North-East',
    estimatedExpansionTime: '35 minutes',
    populationAtRisk: 2840,
    roadsLikelyImpacted: 3,
    sheltersRecommended: 2,
    predictionConfidence: 92,
    timelineSteps: [
      {
        timeOffset: 'Now',
        label: 'Current Inundation',
        statusDescription: 'River Basin lowland sectors and levee berm seepage verified.',
      },
      {
        timeOffset: '15 min',
        label: 'Route 104 Submersion',
        statusDescription: 'Expected 0.4m water depth over low-lying highway intersection.',
      },
      {
        timeOffset: '30 min',
        label: 'South Bridge Access Cutoff',
        statusDescription: 'Projected approach road flooding requires immediate structural closure.',
      },
      {
        timeOffset: '45 min',
        label: 'North-East Sector Crest',
        statusDescription: 'Maximum predicted flood boundary expansion reaching agricultural perimeter.',
      },
    ],
  },

  // Section 5: Recommended Actions Data
  recommendations: [
    {
      id: 'rec-01',
      priority: 1,
      title: 'Dispatch Team Alpha',
      reason: 'Nearest available rescue unit.',
      executionTime: 'Immediate',
      estimatedImpact: 'High (Secures Levee Road)',
      confidence: 97,
      eta: '6 minutes',
      whyReasoning: {
        distance: '4 km',
        travelTime: '6 minutes',
        availability: '100%',
        nearestAlternative: '11 minutes (Team Bravo)',
        confidenceText: '97%',
        detailedAnalysis:
          'Team Alpha is currently staged at Command Depot #2 with specialized Swiftwater Rescue gear and high-clearance amphibious transport. Deploying immediately secures civilian evacuation along Levee Road before projected water crest overtops Route 104.',
      },
    },
    {
      id: 'rec-02',
      priority: 2,
      title: 'Activate Shelter #4',
      reason: 'Highest available capacity.',
      executionTime: '4 minutes',
      estimatedImpact: 'Critical (Capacity: 1,200)',
      confidence: 98,
      whyReasoning: {
        distance: '2.1 km',
        capacityRemaining: '1,140 cots',
        readiness: 'Staffed & Provisioned',
        nearestAlternative: 'Shelter #8 (9.4 km away)',
        confidenceText: '98%',
        detailedAnalysis:
          'St. Jude Community Shelter (Shelter #4) possesses full generator backup, medical triage bays, and immediate capacity for 1,200 displaced citizens. Proactive activation ensures safe reception prior to North-East sector road closures.',
      },
    },
    {
      id: 'rec-03',
      priority: 3,
      title: 'Close South Bridge',
      reason: 'Flood expected within 30 minutes.',
      executionTime: '2 minutes (Automated barriers)',
      estimatedImpact: 'High (Prevents civilian ingress)',
      confidence: 95,
      whyReasoning: {
        scourRate: '+14% stress elevation',
        projectedOverflow: '28 minutes',
        detourRoute: 'Route 80 North Bypass',
        alternateRouteTime: '+12 min delay',
        confidenceText: '95%',
        detailedAnalysis:
          'Structural sensors report rising foundation scour along Pier 3. Activating automated safety barriers immediately prevents civilian vehicle ingress onto South Bridge and safely redirects traffic via Route 80 North Bypass.',
      },
    },
    {
      id: 'rec-04',
      priority: 4,
      title: 'Notify Regional Hospital',
      reason: 'Prepare for incoming casualties.',
      executionTime: 'Immediate (ED system alert)',
      estimatedImpact: 'Medium (Trauma readiness)',
      confidence: 92,
      whyReasoning: {
        icuBedMargin: '24 beds available',
        ambulanceRouting: 'Corridor A cleared',
        alertLevel: 'Level 2 Surge Standby',
        coordinationContact: 'Dr. Aris (Chief of Staff)',
        confidenceText: '92%',
        detailedAnalysis:
          'Automated interface with Regional Hospital Emergency Department initiates Level 2 Surge Standby. This prepares emergency room triage teams and secures Corridor A for incoming Swiftwater extraction units.',
      },
    },
  ],
};

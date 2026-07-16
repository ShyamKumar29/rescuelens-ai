export interface AICommanderIncidentData {
  id: string;
  type: string;
  title: string;
  location: string;
  threatScore: number;
  threatLevel: 'Low' | 'Moderate' | 'High' | 'Critical';
  confidence: number;
  affectedPopulation: number;
  status: string;
  lastUpdated: string;
  aiProcessingStatus: 'Completed' | 'Processing' | 'Pending';
  overviewText: string;
  recommendedTeam: string;
  nearestShelter: string;
  estimatedArrival: string;
  telemetryCount?: number;
  citizenReportsCount?: number;
  weatherSnapshot?: {
    rainfallRate: string;
    windSpeed: string;
    temperature: string;
    riverLevel: string;
  };
  satelliteMetadata?: {
    satelliteId: string;
    lastPassUTC: string;
    resolution: string;
    sarConfidence: string;
  };
  // Phase 4B Explainable AI (XAI) Data Structures
  confidenceAnalysis?: AIConfidenceAnalysisData;
  evidenceItems?: EvidenceItemData[];
  reasoningTimeline?: ReasoningEventData[];
  predictionData?: PredictionEngineData;
  recommendations?: RecommendationActionData[];
  suggestedPrompts?: string[];
}

export interface AIConfidenceAnalysisData {
  overallConfidence: number;
  weights: {
    sourceName: string;
    weightPercent: number;
    explanation: string;
    tooltipText: string;
    iconName?: string;
  }[];
}

export interface EvidenceItemData {
  id: string;
  title: string;
  status: string;
  confidence: number;
  timestamp: string;
  summary: string;
  iconName?: string;
  expandedDetails: {
    dataPoints: string[];
    verificationSource: string;
    rawSensorValue?: string;
    crossCheckedWith?: string;
  };
}

export interface ReasoningEventData {
  id: string;
  time: string;
  title: string;
  description: string;
  iconName?: string;
}

export interface PredictionTimelineStep {
  timeOffset: string;
  label: string;
  statusDescription: string;
}

export interface PredictionEngineData {
  predictedSpreadDirection: string;
  estimatedExpansionTime: string;
  populationAtRisk: number;
  roadsLikelyImpacted: number;
  sheltersRecommended: number;
  predictionConfidence: number;
  timelineSteps: PredictionTimelineStep[];
}

export interface RecommendationWhyReasoning {
  distance?: string;
  travelTime?: string;
  availability?: string;
  nearestAlternative?: string;
  confidenceText?: string;
  capacityRemaining?: string;
  readiness?: string;
  scourRate?: string;
  projectedOverflow?: string;
  detourRoute?: string;
  alternateRouteTime?: string;
  icuBedMargin?: string;
  ambulanceRouting?: string;
  alertLevel?: string;
  coordinationContact?: string;
  detailedAnalysis?: string;
}

export interface RecommendationActionData {
  id: string;
  priority: number;
  title: string;
  reason: string;
  executionTime: string;
  estimatedImpact: string;
  confidence: number;
  eta?: string;
  whyReasoning: RecommendationWhyReasoning;
}

export interface SuggestedActionItem {
  id: string;
  label: string;
  category?: 'explanation' | 'prediction' | 'action' | 'summary';
}

export type CommandActionType =
  | 'Generate Report'
  | 'Generate Public Alert'
  | 'Export Incident'
  | 'Dispatch Resources';

export interface SimulationToastData {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  type?: 'success' | 'info' | 'warning';
}

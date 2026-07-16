export interface Alert {
  id: string;
  title: string;
  type: 'Flood Warning' | 'Wildfire Alert' | 'Landslide Advisory' | 'Shelter Activation' | 'Medical Surge Notice';
  severity: 'Critical' | 'High' | 'Moderate' | 'Advisory';
  status: 'Draft' | 'Prepared' | 'Active' | 'Broadcasted' | 'Cancelled' | 'Expired';
  originatingIncidentId: string; // Incident ID
  targetRegion: string;
  recommendedAction: string;
  targetAudience: 'Citizens' | 'First Responders' | 'Hospitals & Medical' | 'NGO & Relief Workers' | 'All Public';
  deliveryChannels: Array<'SMS' | 'Push Notification' | 'Public Dashboard' | 'Social Media' | 'Emergency Radio Broadcast'>;
  alertTimestamp: string;
  acknowledgementStatus: {
    acknowledgedCount: number;
    targetCount: number;
    deliveryRatePercent: number;
  };
}

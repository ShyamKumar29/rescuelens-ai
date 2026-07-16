import React, { useState, useEffect, useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import type {
  MapMarkerData,
  LayerToggleState,
  FilterState,
  RiskOverlayRegion,
  TelemetryFeedItem,
  MarkerType,
} from './types';
import {
  INITIAL_LAYER_STATE,
  INITIAL_FILTER_STATE,
  RISK_OVERLAY_REGIONS,
  INITIAL_AI_SUMMARY,
  INITIAL_TELEMETRY_FEED,
  OPERATIONAL_CENTER_COORDS,
} from './mockMapData';
import { MissionHeader } from './components/MissionHeader';
import { MapToolbar } from './components/MapToolbar';
import { LayerControls } from './components/LayerControls';
import { FilterControls } from './components/FilterControls';
import { OperationalMap } from './components/OperationalMap';
import { IncidentDrawer } from './components/IncidentDrawer';
import { AISummaryDrawer } from './components/AISummaryDrawer';
import { OperationsFeed } from './components/OperationsFeed';
import { getIncidents, subscribeToDataChanges } from '../../services/resourceService';

export const LiveMapPage: React.FC = () => {
  const location = useLocation();

  // State
  const [layerState, setLayerState] = useState<LayerToggleState>(INITIAL_LAYER_STATE);
  const [filterState, setFilterState] = useState<FilterState>(INITIAL_FILTER_STATE);
  const [showRiskOverlay, setShowRiskOverlay] = useState<boolean>(true);
  const [selectedMarker, setSelectedMarker] = useState<MapMarkerData | null>(null);
  const [isLayersPanelOpen, setIsLayersPanelOpen] = useState<boolean>(false);
  const [isFiltersPanelOpen, setIsFiltersPanelOpen] = useState<boolean>(false);
  const [isAISummaryOpen, setIsAISummaryOpen] = useState<boolean>(false);
  const [focusedBlock, setFocusedBlock] = useState<string | null>(null);
  const [targetCoords, setTargetCoords] = useState<[number, number] | null>(null);
  const [targetZoom, setTargetZoom] = useState<number>(12);
  const [feedItems, setFeedItems] = useState<TelemetryFeedItem[]>(INITIAL_TELEMETRY_FEED);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => setTick((t) => t + 1));
    const handleEvent = () => setTick((t) => t + 1);
    window.addEventListener('rescuelens-data-change', handleEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('rescuelens-data-change', handleEvent);
    };
  }, []);

  // Compute dynamic markers ONLY from shared resourceService incident store
  const dynamicMarkers = useMemo(() => {
    const allIncidents = getIncidents();

    return allIncidents
      .filter((inc) => {
        // Never render Incoming / Awaiting Verification / Rejected / Under Review reports
        const st = inc.status;
        return (
          st !== 'Awaiting Verification' &&
          st !== 'Rejected' &&
          st !== 'Under Review' &&
          st !== 'Pending' &&
          st !== 'Flagged' &&
          inc.id
        );
      })
      .map((inc): MapMarkerData => {
        const typeStr = inc.type.toLowerCase();
        const isFlood = typeStr.includes('flood');
        const isFire = typeStr.includes('fire') || typeStr.includes('wildfire');
        const isLandslide = typeStr.includes('landslide');
        const isStorm = typeStr.includes('storm');
        const isQuake = typeStr.includes('earthquake');
        const mType: MarkerType = isFlood
          ? 'flood'
          : isFire
          ? 'wildfire'
          : isLandslide
          ? 'landslide'
          : isStorm
          ? 'storm'
          : isQuake
          ? 'earthquake'
          : 'citizen-report';

        const riskLevel: MapMarkerData['risk'] =
          inc.status === 'Critical' || inc.severityLevel >= 5
            ? 'Critical'
            : inc.severityLevel === 4
            ? 'High'
            : inc.severityLevel === 3
            ? 'Moderate'
            : 'Low';

        const isResolved = inc.status === 'Resolved';

        return {
          id: inc.id,
          type: mType,
          title: inc.title || `${inc.type} Emergency`,
          locationName: inc.regionBlock || 'Operational Sector',
          regionBlock: inc.regionBlock || 'Sector 4',
          coordinates: [inc.coordinates.lat, inc.coordinates.lng],
          risk: riskLevel,
          status: isResolved ? 'Resolved' : 'Verified',
          timestamp: inc.startTime || inc.lastUpdated || 'Just now',
          active: !isResolved,
          details: {
            aiVerification: inc.aiConfidence || 95,
            satelliteMatch: 'High',
            affectedPopulation: inc.affectedPopulationEstimated || 1500,
            citizenReportsCount: 3,
            nearbySheltersCount: inc.assignedShelterIds?.length || 1,
            nearbyTeamsCount: inc.recommendedTeamIds?.length || 1,
            timeline: [
              {
                id: `time-${inc.id}-1`,
                time: inc.startTime || inc.lastUpdated || 'Just now',
                text: inc.description || 'Verified via AI Case Management workflow.',
              },
            ],
            recommendedActions: inc.recommendedActions || [
              `Deploy rapid response unit to ${inc.regionBlock || 'Sector 4'}`,
              'Establish emergency perimeter containment',
            ],
          },
        };
      });
  }, [tick]);

  // Generate heatmap dynamically from the locations and severity of active verified incidents
  const dynamicRiskRegions: RiskOverlayRegion[] = useMemo(() => {
    const activeVerified = dynamicMarkers.filter((m) => m.status !== 'Resolved' && m.active);
    return activeVerified.map((marker) => {
      const isCritical = marker.risk === 'Critical';
      const isHigh = marker.risk === 'High';
      const isMod = marker.risk === 'Moderate';
      const color = isCritical ? '#EF4444' : isHigh ? '#F97316' : isMod ? '#EAB308' : '#3B82F6';
      const radius = isCritical ? 2400 : isHigh ? 1800 : isMod ? 1400 : 1000;
      const threatScore = isCritical ? 95 : isHigh ? 84 : isMod ? 68 : 45;

      return {
        id: `heatmap-zone-${marker.id}`,
        name: `${marker.title || marker.type} — Heatmap Zone`,
        center: marker.coordinates,
        radius,
        color,
        fillOpacity: isCritical ? 0.32 : isHigh ? 0.25 : 0.18,
        risk: marker.risk,
        threatScore,
        activeIncidents: 1,
        recommendation: marker.details?.recommendedActions?.[0] || 'Maintain continuous drone surveillance and perimeter check.',
      };
    });
  }, [dynamicMarkers]);

  const dynamicAISummary = useMemo(() => {
    const activeMarkers = dynamicMarkers.filter((m) => m.active && m.status !== 'Resolved');
    const activeCount = activeMarkers.length;
    if (activeCount === 0) {
      return INITIAL_AI_SUMMARY;
    }
    const maxRiskMarker =
      activeMarkers.find((m) => m.risk === 'Critical') ||
      activeMarkers.find((m) => m.risk === 'High') ||
      activeMarkers[0];
    const threatScore = maxRiskMarker?.risk === 'Critical' ? 95 : maxRiskMarker?.risk === 'High' ? 84 : 62;
    return {
      overallThreat: threatScore,
      threatStatus: maxRiskMarker?.risk || 'Moderate',
      primaryHotspot: maxRiskMarker?.regionBlock || 'Operational Sector',
      highestRiskRegion: maxRiskMarker?.regionBlock || 'Operational Sector',
      monitoredRegionsCount: 12,
      activeIncidentsCount: activeCount,
      recommendation:
        maxRiskMarker?.details?.recommendedActions?.join('. ') ||
        'Maintain active field unit deployment and continue perimeter monitoring.',
      updatedAgo: maxRiskMarker?.timestamp || 'Just now',
    };
  }, [dynamicMarkers]);

  useEffect(() => {
    if (dynamicMarkers.length > 0) {
      const incidentFeeds: TelemetryFeedItem[] = dynamicMarkers.map((m) => ({
        id: `feed-inc-${m.id}`,
        time: m.timestamp.includes(':')
          ? m.timestamp
          : new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
        title: `${m.title} verified`,
        description:
          m.details?.timeline?.[0]?.text ||
          `Verified emergency in ${m.locationName}. AI confidence ${m.details.aiVerification}%.`,
        type: m.type,
        region: m.regionBlock,
        verified: true,
      }));
      setFeedItems((prev) => {
        const sims = prev.filter((item) => item.id.startsWith('feed-sim-'));
        return [...sims, ...incidentFeeds];
      });
    } else {
      setFeedItems((prev) => prev.filter((item) => item.id.startsWith('feed-sim-')));
    }
  }, [dynamicMarkers]);

  // Inspect navigation state / query string to support direct focus from Dashboard -> Regional Risk Intelligence
  useEffect(() => {
    const state = location.state as { focusBlock?: string; focusCoords?: [number, number] } | null;
    const queryParams = new URLSearchParams(location.search);
    const regionParam = queryParams.get('region') || state?.focusBlock;

    if (regionParam) {
      const matchedRegion = dynamicRiskRegions.find(
        (r) => r.name.toLowerCase().includes(regionParam.toLowerCase()) || r.id.includes(regionParam.toLowerCase())
      ) || RISK_OVERLAY_REGIONS.find(
        (r) => r.name.toLowerCase().includes(regionParam.toLowerCase()) || r.id.includes(regionParam.toLowerCase())
      );

      if (matchedRegion) {
        setTargetCoords(matchedRegion.center);
        setTargetZoom(14);
        setFocusedBlock(matchedRegion.name);
        setIsAISummaryOpen(true);

        const firstIncident = dynamicMarkers.find((m) => m.regionBlock.toLowerCase().includes(matchedRegion.id.replace('heatmap-zone-', '')));
        if (firstIncident) {
          setSelectedMarker(firstIncident);
        }
      } else if (state?.focusCoords) {
        setTargetCoords(state.focusCoords);
        setTargetZoom(15);
      }
    }
  }, [location, dynamicMarkers, dynamicRiskRegions]);

  // Filter & Layer logic
  const filteredMarkers = useMemo(() => {
    return dynamicMarkers.filter((marker) => {
      // 1. Check layer toggle state
      if (layerState[marker.type] === false) return false;

      // 2. Check disaster type dropdown
      if (filterState.disasterType !== 'all' && marker.type !== filterState.disasterType) {
        return false;
      }

      // 3. Check risk level filter
      if (filterState.riskLevel !== 'all' && marker.risk !== filterState.riskLevel) {
        return false;
      }

      // 4. Check verification filter / active layer separation
      if (filterState.verification === 'all' || filterState.verification === 'Verified') {
        // Active layer hides resolved markers unless explicitly asked for Resolved status
        if (marker.status === 'Resolved') return false;
      } else if (marker.status !== filterState.verification) {
        return false;
      }

      // 5. Check search query
      if (filterState.searchQuery.trim() !== '') {
        const query = filterState.searchQuery.toLowerCase();
        const matchesTitle = marker.title.toLowerCase().includes(query);
        const matchesLocation = marker.locationName.toLowerCase().includes(query);
        const matchesRegion = marker.regionBlock.toLowerCase().includes(query);
        const matchesId = marker.id.toLowerCase().includes(query);
        if (!matchesTitle && !matchesLocation && !matchesRegion && !matchesId) {
          return false;
        }
      }

      return true;
    });
  }, [dynamicMarkers, layerState, filterState]);

  // Handlers
  const handleFilterChange = (updates: Partial<FilterState>) => {
    setFilterState((prev) => ({ ...prev, ...updates }));
  };

  const handleToggleLayer = (type: MarkerType) => {
    setLayerState((prev) => ({ ...prev, [type]: !prev[type] }));
  };

  const handleToggleAllLayers = (state: boolean) => {
    const updated = { ...layerState };
    (Object.keys(updated) as MarkerType[]).forEach((k) => {
      updated[k] = state;
    });
    setLayerState(updated);
  };

  const handleLocateMe = () => {
    setTargetCoords([...OPERATIONAL_CENTER_COORDS] as [number, number]);
    setTargetZoom(12);
    setFocusedBlock(null);
  };

  const handleRefreshTelemetry = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setTick((t) => t + 1);
      setIsRefreshing(false);
    }, 600);
  };

  const handleSimulateNewFeedItem = () => {
    const newId = `feed-sim-${Date.now()}`;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
    const simulatedEvents: Array<{ title: string; desc: string; type: MarkerType; region: string }> = [
      {
        title: 'Water over spillway crest confirmed',
        desc: 'Sensor node #44 reports 14cm overflow across Central Spillway safety dam.',
        type: 'flood',
        region: 'River Basin',
      },
      {
        title: 'Thermal hotspot escalation',
        desc: 'Air tanker drone confirms wind shift pushing ridge fire eastward along Block F.',
        type: 'wildfire',
        region: 'Block F',
      },
      {
        title: 'Swiftwater unit deployed',
        desc: 'Tactical Swiftwater Unit Beta en route to Sector 2 to assist evacuated vehicles.',
        type: 'emergency-team',
        region: 'Block C',
      },
      {
        title: 'Highway patrol road barricade',
        desc: 'Eastbound lane closure extended 2 miles west of landslide zone.',
        type: 'road-closure',
        region: 'Block B',
      },
    ];
    const randEvent = simulatedEvents[Math.floor(Math.random() * simulatedEvents.length)];

    const newItem: TelemetryFeedItem = {
      id: newId,
      time: nowStr,
      title: randEvent.title,
      description: randEvent.desc,
      type: randEvent.type,
      region: randEvent.region,
      verified: true,
    };

    setFeedItems((prev) => [newItem, ...prev]);
  };

  const handleRegionClick = (region: RiskOverlayRegion) => {
    setTargetCoords(region.center);
    setTargetZoom(14);
    setFocusedBlock(region.name);
    setIsAISummaryOpen(true);
  };

  const handleFeedItemClick = (item: TelemetryFeedItem) => {
    // Find if there's a marker matching this region or type and select it
    const match = dynamicMarkers.find(
      (m) => m.type === item.type || m.regionBlock.toLowerCase().includes(item.region.toLowerCase())
    );
    if (match) {
      setSelectedMarker(match);
      setTargetCoords(match.coordinates);
      setTargetZoom(15);
    }
  };

  return (
    <div className="w-full min-h-full flex flex-col select-none relative pb-12">
      {/* Mission Control Header */}
      <MissionHeader monitoredRegionsCount={dynamicRiskRegions.length * 4 || 12} />

      {/* Modern Map Toolbar */}
      <MapToolbar
        filterState={filterState}
        onFilterChange={handleFilterChange}
        onToggleLayersPanel={() => {
          setIsLayersPanelOpen(!isLayersPanelOpen);
          if (isFiltersPanelOpen) setIsFiltersPanelOpen(false);
        }}
        isLayersPanelOpen={isLayersPanelOpen}
        onToggleFiltersPanel={() => {
          setIsFiltersPanelOpen(!isFiltersPanelOpen);
          if (isLayersPanelOpen) setIsLayersPanelOpen(false);
        }}
        isFiltersPanelOpen={isFiltersPanelOpen}
        onLocateMe={handleLocateMe}
        onRefreshTelemetry={handleRefreshTelemetry}
        isRefreshing={isRefreshing}
      />

      {/* Main Interactive Map Hero Section (75% screen emphasis) */}
      <div className="w-full relative flex-1 flex flex-col">
        {/* Popover Layer Controls */}
        <LayerControls
          isOpen={isLayersPanelOpen}
          onClose={() => setIsLayersPanelOpen(false)}
          layerState={layerState}
          onToggleLayer={handleToggleLayer}
          onToggleAll={handleToggleAllLayers}
          showRiskOverlay={showRiskOverlay}
          onToggleRiskOverlay={() => setShowRiskOverlay(!showRiskOverlay)}
        />

        {/* Popover Filter Controls */}
        <FilterControls
          isOpen={isFiltersPanelOpen}
          onClose={() => setIsFiltersPanelOpen(false)}
          filterState={filterState}
          onFilterChange={handleFilterChange}
        />

        {/* Leaflet Map Hero Container */}
        <OperationalMap
          markers={filteredMarkers}
          selectedMarker={selectedMarker}
          onMarkerClick={(marker) => setSelectedMarker(marker)}
          showRiskOverlay={showRiskOverlay}
          onToggleRiskOverlay={() => setShowRiskOverlay(!showRiskOverlay)}
          riskRegions={dynamicRiskRegions}
          targetCoords={targetCoords}
          targetZoom={targetZoom}
          onRegionClick={handleRegionClick}
        />

        {/* Collapsible AI Situation Summary Drawer */}
        <AISummaryDrawer
          isOpen={isAISummaryOpen}
          onToggle={() => setIsAISummaryOpen(!isAISummaryOpen)}
          summary={dynamicAISummary}
          focusedBlock={focusedBlock}
          selectedIncident={selectedMarker}
        />
      </div>

      {/* Right-Side Command Drawer (Incident Intelligence) */}
      <IncidentDrawer
        marker={selectedMarker}
        onClose={() => setSelectedMarker(null)}
      />

      {/* Bottom Live Operations Feed Panel */}
      <OperationsFeed
        feedItems={feedItems}
        onAddSimulatedFeed={handleSimulateNewFeedItem}
        onFeedItemClick={handleFeedItemClick}
      />
    </div>
  );
};

export default LiveMapPage;

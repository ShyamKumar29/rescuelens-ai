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
  MOCK_MARKERS,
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

export const LiveMapPage: React.FC = () => {
  const location = useLocation();

  // State
  const [markers, setMarkers] = useState<MapMarkerData[]>(MOCK_MARKERS);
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

  // FUTURE ARCHITECTURE PREPARATION:
  // Inspect navigation state / query string to support direct focus from Dashboard -> Regional Risk Intelligence
  useEffect(() => {
    const state = location.state as { focusBlock?: string; focusCoords?: [number, number] } | null;
    const queryParams = new URLSearchParams(location.search);
    const regionParam = queryParams.get('region') || state?.focusBlock;

    if (regionParam) {
      // Find matching region in RISK_OVERLAY_REGIONS
      const matchedRegion = RISK_OVERLAY_REGIONS.find(
        (r) => r.name.toLowerCase().includes(regionParam.toLowerCase()) || r.id.includes(regionParam.toLowerCase())
      );

      if (matchedRegion) {
        setTargetCoords(matchedRegion.center);
        setTargetZoom(14);
        setFocusedBlock(matchedRegion.name);
        setIsAISummaryOpen(true); // Open AI Summary when focused from Dashboard

        // Optionally open incident intelligence for first active incident inside that block
        const firstIncident = markers.find((m) => m.regionBlock.toLowerCase().includes(matchedRegion.id.replace('block-', 'block ')));
        if (firstIncident) {
          setSelectedMarker(firstIncident);
        }
      } else if (state?.focusCoords) {
        setTargetCoords(state.focusCoords);
        setTargetZoom(15);
      }
    }
  }, [location, markers]);

  // Filter & Layer logic
  const filteredMarkers = useMemo(() => {
    return markers.filter((marker) => {
      // 1. Check layer toggle state
      if (!layerState[marker.type]) return false;

      // 2. Check disaster type dropdown
      if (filterState.disasterType !== 'all' && marker.type !== filterState.disasterType) {
        return false;
      }

      // 3. Check risk level filter
      if (filterState.riskLevel !== 'all' && marker.risk !== filterState.riskLevel) {
        return false;
      }

      // 4. Check verification filter
      if (filterState.verification !== 'all' && marker.status !== filterState.verification) {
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
  }, [markers, layerState, filterState]);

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
      // Simulate timestamp update or ping on markers
      setMarkers((prev) =>
        prev.map((m) =>
          m.active
            ? {
                ...m,
                timestamp: 'Live (' + new Date().toLocaleTimeString('en-US', { hour12: false }) + ')',
              }
            : m
        )
      );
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
    const match = markers.find(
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
      <MissionHeader monitoredRegionsCount={RISK_OVERLAY_REGIONS.length * 6} />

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
          riskRegions={RISK_OVERLAY_REGIONS}
          targetCoords={targetCoords}
          targetZoom={targetZoom}
          onRegionClick={handleRegionClick}
        />

        {/* Collapsible AI Situation Summary Drawer */}
        <AISummaryDrawer
          isOpen={isAISummaryOpen}
          onToggle={() => setIsAISummaryOpen(!isAISummaryOpen)}
          summary={INITIAL_AI_SUMMARY}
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

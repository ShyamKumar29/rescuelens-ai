import React from 'react';
import { MapContainer, TileLayer } from 'react-leaflet';
import type { MapMarkerData, RiskOverlayRegion } from '../types';
import { OPERATIONAL_CENTER_COORDS, DEFAULT_MAP_ZOOM } from '../mockMapData';
import { MarkerLayer } from './MarkerLayer';
import { RiskOverlayLayer } from './RiskOverlayLayer';
import { MapControlsLayer } from './MapControlsLayer';
import { RiskLegend } from './RiskLegend';

interface OperationalMapProps {
  markers: MapMarkerData[];
  selectedMarker: MapMarkerData | null;
  onMarkerClick: (marker: MapMarkerData) => void;
  showRiskOverlay: boolean;
  onToggleRiskOverlay: () => void;
  riskRegions: RiskOverlayRegion[];
  targetCoords: [number, number] | null;
  targetZoom?: number;
  onRegionClick?: (region: RiskOverlayRegion) => void;
}

export const OperationalMap: React.FC<OperationalMapProps> = ({
  markers,
  selectedMarker,
  onMarkerClick,
  showRiskOverlay,
  onToggleRiskOverlay,
  riskRegions,
  targetCoords,
  targetZoom,
  onRegionClick,
}) => {
  return (
    <div className="w-full relative rounded-[24px] border border-[#E5E7EB] bg-white shadow-sm overflow-hidden min-h-[620px] xl:h-[680px] flex flex-col z-10 select-none">
      {/* Zero verified incidents empty state pill */}
      {markers.length === 0 && (
        <div className="absolute inset-0 z-30 pointer-events-none flex items-center justify-center p-6">
          <div className="bg-[#111827]/90 text-white backdrop-blur-md px-6 py-3.5 rounded-2xl border border-white/15 shadow-2xl flex items-center gap-3 animate-fade-in pointer-events-auto">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <span className="text-xs sm:text-sm font-bold font-mono tracking-wide">
              No active verified incidents.
            </span>
          </div>
        </div>
      )}

      {/* Map Container */}
      <div className="flex-1 w-full h-full relative">
        <MapContainer
          center={OPERATIONAL_CENTER_COORDS}
          zoom={DEFAULT_MAP_ZOOM}
          scrollWheelZoom={true}
          style={{ width: '100%', height: '100%' }}
          className="rounded-[24px]"
        >
          {/* Smooth programmatic flyTo controls */}
          <MapControlsLayer targetCoords={targetCoords} targetZoom={targetZoom} />

          {/* OpenStreetMap Tile Layer (Free & Open Source) */}
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors • RescueLens AI GIS Node'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
          />

          {/* AI Risk Overlay Zone Heatmaps */}
          <RiskOverlayLayer
            regions={riskRegions}
            showOverlay={showRiskOverlay}
            onRegionClick={onRegionClick}
          />

          {/* Operational Markers */}
          <MarkerLayer
            markers={markers}
            selectedMarker={selectedMarker}
            onMarkerClick={onMarkerClick}
          />
        </MapContainer>

        {/* Legend Overlay */}
        <RiskLegend
          showRiskOverlay={showRiskOverlay}
          onToggleRiskOverlay={onToggleRiskOverlay}
        />
      </div>
    </div>
  );
};

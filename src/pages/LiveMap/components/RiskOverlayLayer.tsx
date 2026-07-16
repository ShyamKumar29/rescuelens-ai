import React from 'react';
import { Circle, Tooltip } from 'react-leaflet';
import type { RiskOverlayRegion } from '../types';

interface RiskOverlayLayerProps {
  regions: RiskOverlayRegion[];
  showOverlay: boolean;
  onRegionClick?: (region: RiskOverlayRegion) => void;
}

export const RiskOverlayLayer: React.FC<RiskOverlayLayerProps> = ({ regions, showOverlay, onRegionClick }) => {
  if (!showOverlay) return null;

  return (
    <>
      {regions.map((region) => (
        <Circle
          key={region.id}
          center={region.center}
          radius={region.radius}
          pathOptions={{
            color: region.color,
            fillColor: region.color,
            fillOpacity: region.fillOpacity,
            weight: 2,
            opacity: 0.65,
            dashArray: '6, 8',
          }}
          eventHandlers={{
            click: () => {
              if (onRegionClick) onRegionClick(region);
            },
          }}
        >
          <Tooltip direction="top" offset={[0, -10]} opacity={0.92} permanent={false}>
            <div className="p-1 font-sans">
              <div className="font-bold text-xs text-[#111827] flex items-center gap-1.5">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ backgroundColor: region.color }}
                />
                <span>{region.name}</span>
              </div>
              <div className="text-[11px] text-[#6B7280] mt-0.5">
                AI Threat Score: <strong className="text-[#111827]">{region.threatScore}</strong> ({region.risk})
              </div>
            </div>
          </Tooltip>
        </Circle>
      ))}
    </>
  );
};

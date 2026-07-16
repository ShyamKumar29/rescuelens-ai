import React, { useEffect } from 'react';
import { useMap } from 'react-leaflet';

interface MapControlsLayerProps {
  targetCoords: [number, number] | null;
  targetZoom?: number;
}

export const MapControlsLayer: React.FC<MapControlsLayerProps> = ({ targetCoords, targetZoom = 13 }) => {
  const map = useMap();

  useEffect(() => {
    if (targetCoords) {
      map.flyTo(targetCoords, targetZoom, {
        duration: 1.4,
        easeLinearity: 0.25,
      });
    }
  }, [targetCoords, targetZoom, map]);

  return null;
};

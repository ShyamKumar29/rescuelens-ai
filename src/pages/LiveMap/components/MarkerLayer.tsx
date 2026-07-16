import React from 'react';
import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import type { MapMarkerData, MarkerType } from '../types';

interface MarkerLayerProps {
  markers: MapMarkerData[];
  selectedMarker: MapMarkerData | null;
  onMarkerClick: (marker: MapMarkerData) => void;
}

// Generate SVG string for each specific incident / resource type
const getMarkerSvgString = (type: MarkerType): string => {
  switch (type) {
    case 'flood':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16.3c2.2 0 4-1.83 4-4.05 0-1.16-.57-2.26-1.71-3.19S7.29 6.75 7 5.3c-.29 1.45-.58 2.89-2.29 3.76S3 11.1 3 12.25c0 2.22 1.8 4.05 4 4.05z"/><path d="M12.56 6.6A10.97 10.97 0 0 0 14 3.02c.5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a6.98 6.98 0 0 1-11.91 4.97"/></svg>`;
    case 'wildfire':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5s3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z"/></svg>`;
    case 'landslide':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>`;
    case 'storm':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M16 14v6"/><path d="M8 14v6"/><path d="M12 16v6"/></svg>`;
    case 'earthquake':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.48 12H2"/></svg>`;
    case 'shelter':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>`;
    case 'hospital':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 6v12"/><path d="M6 12h12"/></svg>`;
    case 'emergency-team':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`;
    case 'citizen-report':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>`;
    case 'ngo':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>`;
    case 'road-closure':
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polygon points="7.86 2 16.14 2 22 7.86 22 16.14 16.14 22 7.86 22 2 16.14 2 7.86 7.86 2"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/></svg>`;
    default:
      return `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><circle cx="12" cy="12" r="10"/></svg>`;
  }
};

const createCustomDivIcon = (marker: MapMarkerData, isSelected: boolean) => {
  // Color the marker dynamically based on severity / risk
  let severityColor = '#3B82F6'; // default / Low
  if (marker.status === 'Resolved') {
    severityColor = '#6B7280';
  } else if (marker.risk === 'Critical') {
    severityColor = '#EF4444';
  } else if (marker.risk === 'High') {
    severityColor = '#F97316';
  } else if (marker.risk === 'Moderate') {
    severityColor = '#EAB308';
  }

  const svgString = getMarkerSvgString(marker.type);

  const activePulseHtml = marker.active
    ? `<div class="animate-ping absolute -inset-1.5 rounded-full opacity-60" style="background-color: ${severityColor};"></div>`
    : '';

  const selectedRingHtml = isSelected
    ? `<div class="absolute -inset-2 rounded-full border-2 border-white ring-4 ring-blue-500 animate-pulse"></div>`
    : '';

  // Shape variety: resource assets get rounded square, incidents get circles
  const isAsset = ['shelter', 'hospital', 'emergency-team', 'ngo'].includes(marker.type);
  const shapeClass = isAsset ? 'rounded-xl' : 'rounded-full';

  const html = `
    <div class="relative flex items-center justify-center transition-all duration-300 transform hover:scale-125 group cursor-pointer" style="width: 38px; height: 38px;">
      ${activePulseHtml}
      ${selectedRingHtml}
      <div class="relative z-10 w-full h-full ${shapeClass} flex items-center justify-center text-white shadow-lg border-2 border-white transition-all duration-200 group-hover:shadow-2xl" style="background-color: ${severityColor};">
        ${svgString}
      </div>
      <!-- Hover Tooltip Label -->
      <div class="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-lg bg-[#111827] text-white text-[11px] font-bold font-sans tracking-wide whitespace-nowrap shadow-xl border border-white/15 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
        ${marker.title}
      </div>
    </div>
  `;

  return L.divIcon({
    html,
    className: 'custom-marker-icon',
    iconSize: [38, 38],
    iconAnchor: [19, 19],
  });
};

export const MarkerLayer: React.FC<MarkerLayerProps> = ({ markers, selectedMarker, onMarkerClick }) => {
  return (
    <>
      {markers.map((marker) => (
        <Marker
          key={marker.id}
          position={marker.coordinates}
          icon={createCustomDivIcon(marker, selectedMarker?.id === marker.id)}
          eventHandlers={{
            click: () => onMarkerClick(marker),
          }}
        >
          <Popup className="custom-incident-popup font-sans">
            <div className="p-2.5 min-w-[210px] select-none text-[#111827]">
              <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2 mb-2.5">
                <span className="font-mono text-[11px] font-extrabold text-[#2563EB] bg-[#EFF6FF] px-2 py-0.5 rounded border border-[#BFDBFE]">
                  {marker.id}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase font-mono ${
                    marker.status === 'Resolved'
                      ? 'bg-[#F3F4F6] text-[#6B7280]'
                      : marker.risk === 'Critical'
                      ? 'bg-[#FEE2E2] text-[#EF4444]'
                      : marker.risk === 'High'
                      ? 'bg-[#FFEDD5] text-[#F97316]'
                      : 'bg-[#FEF9C3] text-[#CA8A04]'
                  }`}
                >
                  {marker.status}
                </span>
              </div>

              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[#6B7280] font-medium">Incident Type:</span>
                  <span className="font-bold text-[#111827] capitalize">{marker.type}</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[#6B7280] font-medium">AI Confidence:</span>
                  <span className="font-bold text-emerald-600 font-mono">{marker.details?.aiVerification || 95}%</span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[#6B7280] font-medium">Severity:</span>
                  <span
                    className={`font-bold ${
                      marker.risk === 'Critical'
                        ? 'text-[#EF4444]'
                        : marker.risk === 'High'
                        ? 'text-[#F97316]'
                        : marker.risk === 'Moderate'
                        ? 'text-[#CA8A04]'
                        : 'text-[#3B82F6]'
                    }`}
                  >
                    {marker.risk}
                  </span>
                </div>
                <div className="flex justify-between items-center gap-2">
                  <span className="text-[#6B7280] font-medium">Timestamp:</span>
                  <span className="font-mono text-[#4B5563] text-[11px]">{marker.timestamp}</span>
                </div>
              </div>

              <div className="mt-3 pt-2 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] text-[#3B82F6] font-semibold cursor-pointer hover:underline" onClick={() => onMarkerClick(marker)}>
                <span>View Intelligence Node →</span>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </>
  );
};

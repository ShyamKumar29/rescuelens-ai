import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, X } from 'lucide-react';
import type { LayerToggleState, MarkerType } from '../types';
import { MARKER_TYPE_CONFIG } from '../mockMapData';

interface LayerControlsProps {
  isOpen: boolean;
  onClose: () => void;
  layerState: LayerToggleState;
  onToggleLayer: (type: MarkerType) => void;
  onToggleAll: (state: boolean) => void;
  showRiskOverlay: boolean;
  onToggleRiskOverlay: () => void;
}

export const LayerControls: React.FC<LayerControlsProps> = ({
  isOpen,
  onClose,
  layerState,
  onToggleLayer,
  onToggleAll,
  showRiskOverlay,
  onToggleRiskOverlay,
}) => {
  const layerKeys: MarkerType[] = [
    'flood',
    'wildfire',
    'landslide',
    'storm',
    'earthquake',
    'shelter',
    'hospital',
    'emergency-team',
    'citizen-report',
    'ngo',
    'road-closure',
  ];

  const allActive = layerKeys.every((key) => layerState[key]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="absolute top-16 left-4 z-40 w-80 bg-white/95 backdrop-blur-md rounded-2xl border border-[#E5E7EB] shadow-[0_12px_40px_-12px_rgba(0,0,0,0.15)] p-4 select-none"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#F3F4F6]">
            <div className="flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-[#111827] text-white">
                <Layers className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#111827] leading-none">Map Layers</h3>
                <span className="text-[10px] text-[#6B7280] uppercase tracking-wider font-semibold">
                  Toggle Operational Overlays
                </span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* AI Risk Overlay Master Toggle */}
          <div className="my-3 p-3 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] flex items-center justify-between">
            <div>
              <span className="text-xs font-bold text-[#111827] block">AI Risk Heatmap Overlay</span>
              <span className="text-[11px] text-[#6B7280]">Shows Green → Red GIS intensity zones</span>
            </div>
            <button
              onClick={onToggleRiskOverlay}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                showRiskOverlay ? 'bg-[#EF4444]' : 'bg-[#D1D5DB]'
              }`}
            >
              <span
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                  showRiskOverlay ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Master Toggle All Button */}
          <div className="flex items-center justify-between py-2 border-b border-[#F3F4F6] mb-2">
            <span className="text-xs font-semibold text-[#6B7280]">Telemetry Markers</span>
            <button
              onClick={() => onToggleAll(!allActive)}
              className="text-xs font-bold text-[#3B82F6] hover:underline cursor-pointer"
            >
              {allActive ? 'Disable All' : 'Enable All'}
            </button>
          </div>

          {/* Toggle List */}
          <div className="max-h-64 overflow-y-auto pr-1 space-y-2">
            {layerKeys.map((key) => {
              const config = MARKER_TYPE_CONFIG[key];
              const isActive = layerState[key];

              return (
                <div
                  key={key}
                  onClick={() => onToggleLayer(key)}
                  className="flex items-center justify-between py-1.5 px-2 rounded-xl hover:bg-[#F6F7FB] transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-2.5 h-2.5 rounded-full shadow-2xs"
                      style={{ backgroundColor: config.color }}
                    />
                    <span className="text-xs font-medium text-[#111827]">{config.label}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleLayer(key);
                    }}
                    className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      isActive ? 'bg-[#111827]' : 'bg-[#D1D5DB]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                        isActive ? 'translate-x-4' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, RefreshCw, Cpu } from 'lucide-react';
import { LIVE_RISK_HEATMAP_SECTORS } from '../dashboardData';
import type { HeatmapSector, RiskLevel } from '../types';
import { clsx } from 'clsx';
import { getActiveIncidents, subscribeToDataChanges } from '../../../services/resourceService';

const RISK_HEATMAP_STYLES: Record<RiskLevel, { bg: string; border: string; text: string; dot: string }> = {
  Critical: {
    bg: 'bg-red-50 hover:bg-red-100/80',
    border: 'border-red-200',
    text: 'text-[#EF4444]',
    dot: 'bg-[#EF4444]',
  },
  High: {
    bg: 'bg-orange-50 hover:bg-orange-100/80',
    border: 'border-orange-200',
    text: 'text-orange-600',
    dot: 'bg-orange-500',
  },
  Moderate: {
    bg: 'bg-amber-50 hover:bg-amber-100/80',
    border: 'border-amber-200',
    text: 'text-[#F59E0B]',
    dot: 'bg-[#F59E0B]',
  },
  Low: {
    bg: 'bg-emerald-50 hover:bg-emerald-100/80',
    border: 'border-emerald-200',
    text: 'text-[#22C55E]',
    dot: 'bg-[#22C55E]',
  },
};

export interface RegionalRiskIntelligenceProps {
  onSectorClick?: (sector: HeatmapSector) => void; // Clean architecture ready for Phase 3 Live Map navigation
}

export const RegionalRiskIntelligence: React.FC<RegionalRiskIntelligenceProps> = ({
  onSectorClick,
}) => {
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [hoveredSector, setHoveredSector] = useState<HeatmapSector | null>(null);
  const [, setTick] = useState<number>(0);

  useEffect(() => {
    const unsubscribe = subscribeToDataChanges(() => setTick((t) => t + 1));
    const handleEvent = () => setTick((t) => t + 1);
    window.addEventListener('rescuelens-data-change', handleEvent);
    return () => {
      unsubscribe();
      window.removeEventListener('rescuelens-data-change', handleEvent);
    };
  }, []);

  const activeIncidents = getActiveIncidents();

  const sectors =
    activeIncidents.length === 0
      ? LIVE_RISK_HEATMAP_SECTORS.map((s) => ({
          ...s,
          risk: 'Low' as RiskLevel,
          activeIncidents: 0,
        }))
      : LIVE_RISK_HEATMAP_SECTORS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.15, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-[#FFFFFF] rounded-[24px] p-6 border border-[#E5E7EB] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full select-none"
    >
      {/* Card Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F3F4F6]">
        <div>
          <h3 className="text-base font-bold text-[#111827] tracking-tight flex items-center gap-2">
            <Layers className="w-4.5 h-4.5 text-[#F59E0B]" />
            Regional Risk Intelligence
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5 flex items-center gap-1.5">
            <RefreshCw className="w-3 h-3 text-[#22C55E] animate-spin" style={{ animationDuration: '8s' }} />
            Updated every 30 seconds &bull; Hover to inspect grid
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 border border-amber-200 text-xs font-semibold flex items-center gap-1">
          <Cpu className="w-3.5 h-3.5" />
          AI Synthesis
        </span>
      </div>

      {/* Main Interactive Heatmap / Grid Container */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => {
          setIsHovered(false);
          setHoveredSector(null);
        }}
        className="my-4 relative min-h-[210px] w-full rounded-2xl overflow-hidden border border-[#E5E7EB] cursor-pointer flex flex-col justify-center bg-[#F6F7FB]"
      >
        <AnimatePresence mode="wait">
          {!isHovered ? (
            /* DEFAULT STATE: Irregular AI-Generated Scientific Heatmap (Organic Gaussian multi-peak map on 5% hex grid with Block A..F perimeter labels) */
            <motion.div
              key="abstract-heatmap"
              initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="absolute inset-0 w-full h-full bg-[#FFFFFF] overflow-hidden flex items-center justify-center select-none"
            >
              {/* Subtle Operational Hexagonal Grid Background (~5% opacity) */}
              <div className="absolute inset-0 opacity-5 pointer-events-none">
                <svg className="w-full h-full" width="100%" height="100%">
                  <defs>
                    <pattern id="hexGISGrid" width="28" height="48.497" patternUnits="userSpaceOnUse" viewBox="0 0 28 48.497">
                      <path
                        d="M14 0 L28 8.083 L28 24.249 L14 32.332 L0 24.249 L0 8.083 Z M14 48.497 L28 40.414 L28 24.249 M14 48.497 L0 40.414 L0 24.249"
                        fill="none"
                        stroke="#111827"
                        strokeWidth="1.2"
                      />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#hexGISGrid)" />
                </svg>
              </div>

              {/* Procedural SVG Scientific Heatmap with Gaussian Organic Boundaries and Overlapping Multi-Intensity Peaks */}
              <div className="relative w-full h-full flex items-center justify-center p-6">
                <svg viewBox="0 0 380 340" className="w-full h-full max-w-[360px] max-h-[320px] overflow-visible">
                  <defs>
                    <filter id="gisGaussLarge" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="34" />
                    </filter>
                    <filter id="gisGaussMed" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="22" />
                    </filter>
                    <filter id="gisGaussSmall" x="-60%" y="-60%" width="220%" height="220%">
                      <feGaussianBlur stdDeviation="13" />
                    </filter>
                  </defs>

                  {/* 1. Base Green (Outer safest GIS boundary with irregular amoeba/satellite profile) */}
                  <path
                    d="M 190 40 Q 240 60 270 90 Q 310 120 320 170 Q 310 230 270 260 Q 220 290 190 300 Q 140 280 110 250 Q 70 210 60 170 Q 70 110 110 80 Q 150 50 190 40 Z"
                    fill="#22C55E"
                    opacity="0.45"
                    filter="url(#gisGaussLarge)"
                  />
                  <path
                    d="M 120 90 C 70 120 80 200 130 240 C 190 290 270 260 300 200 C 330 140 280 70 200 60 Z"
                    fill="#22C55E"
                    opacity="0.38"
                    filter="url(#gisGaussLarge)"
                  />

                  {/* 2. Mid Yellow & Critical Hotspots only render when active incidents exist */}
                  {activeIncidents.length > 0 && (
                    <>
                      <path
                        d="M 190 70 Q 230 85 255 110 Q 280 145 285 180 Q 275 225 240 245 Q 200 260 175 250 Q 130 230 110 195 Q 95 155 115 115 Q 145 80 190 70 Z"
                        fill="#EAB308"
                        opacity="0.65"
                        filter="url(#gisGaussMed)"
                      />
                      <path
                        d="M 140 110 Q 260 90 270 170 Q 250 240 150 230 Q 100 180 140 110 Z"
                        fill="#FACC15"
                        opacity="0.48"
                        filter="url(#gisGaussMed)"
                      />

                      <path
                        d="M 185 90 C 220 95 245 120 240 150 C 230 180 195 190 175 160 Z"
                        fill="#F97316"
                        opacity="0.80"
                        filter="url(#gisGaussSmall)"
                      />
                      <path
                        d="M 145 165 C 180 160 210 185 215 220 C 210 245 170 245 150 215 Z"
                        fill="#F97316"
                        opacity="0.75"
                        filter="url(#gisGaussSmall)"
                      />
                      <ellipse
                        cx="135"
                        cy="130"
                        rx="36"
                        ry="26"
                        transform="rotate(-20 135 130)"
                        fill="#FB923C"
                        opacity="0.72"
                        filter="url(#gisGaussSmall)"
                      />

                      <motion.g
                        animate={{ scale: [1, 1.03, 0.98, 1], opacity: [0.95, 1, 0.9, 0.95] }}
                        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
                      >
                        <path
                          d="M 195 110 C 225 115 235 140 220 165 C 205 185 180 180 175 150 Z"
                          fill="#EF4444"
                          opacity="0.95"
                          filter="url(#gisGaussSmall)"
                        />
                        <path
                          d="M 160 185 C 185 180 200 200 190 225 C 180 240 155 235 150 210 Z"
                          fill="#EF4444"
                          opacity="0.88"
                          filter="url(#gisGaussSmall)"
                        />
                        <circle
                          cx="138"
                          cy="132"
                          r="18"
                          fill="#EF4444"
                          opacity="0.84"
                          filter="url(#gisGaussSmall)"
                        />
                        <circle
                          cx="245"
                          cy="148"
                          r="15"
                          fill="#EF4444"
                          opacity="0.86"
                          filter="url(#gisGaussSmall)"
                        />
                      </motion.g>
                    </>
                  )}

                  {/* Topographic GIS isolines for authentic satellite analysis appearance */}
                  <path
                    d="M 110 130 Q 190 80 260 140 T 230 230 Q 150 250 120 180 Z"
                    fill="none"
                    stroke="rgba(17,24,39,0.08)"
                    strokeWidth="1"
                    strokeDasharray="4 4"
                  />
                  <path
                    d="M 150 140 Q 195 115 230 150 Q 210 200 165 190 Z"
                    fill="none"
                    stroke="rgba(239,68,68,0.25)"
                    strokeWidth="1"
                    strokeDasharray="2 3"
                  />
                </svg>

                {/* Perimeter Operational Region Labels (Block A to Block F - kept completely outside heatmap) */}
                <div className="absolute top-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#1E293B] text-white text-[11px] font-mono font-bold tracking-wider shadow-sm border border-white/10">
                  Block A
                </div>
                <div className="absolute top-[26%] right-3 px-2.5 py-1 rounded-md bg-[#1E293B] text-white text-[11px] font-mono font-bold tracking-wider shadow-sm border border-white/10">
                  Block B
                </div>
                <div className="absolute bottom-[26%] right-3 px-2.5 py-1 rounded-md bg-[#1E293B] text-white text-[11px] font-mono font-bold tracking-wider shadow-sm border border-white/10">
                  Block C
                </div>
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#1E293B] text-white text-[11px] font-mono font-bold tracking-wider shadow-sm border border-white/10">
                  Block D
                </div>
                <div className="absolute bottom-[26%] left-3 px-2.5 py-1 rounded-md bg-[#1E293B] text-white text-[11px] font-mono font-bold tracking-wider shadow-sm border border-white/10">
                  Block E
                </div>
                <div className="absolute top-[26%] left-3 px-2.5 py-1 rounded-md bg-[#1E293B] text-white text-[11px] font-mono font-bold tracking-wider shadow-sm border border-white/10">
                  Block F
                </div>
              </div>
            </motion.div>
          ) : (
            /* HOVER STATE: Operational Sector Grid (A1..D6) + Fading Information Overlay */
            <motion.div
              key="operational-grid"
              initial={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              exit={{ opacity: 0, scale: 0.96, filter: 'blur(4px)' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="w-full h-full p-2.5 flex flex-col justify-between gap-2.5 bg-[#FFFFFF]"
            >
              <div className="grid grid-cols-6 gap-2 flex-1">
                {sectors.map((sector) => {
                  const styles = RISK_HEATMAP_STYLES[sector.risk];
                  const isSectorHovered = hoveredSector?.id === sector.id;

                  return (
                    <div
                      key={sector.id}
                      onClick={() => onSectorClick?.(sector)}
                      onMouseEnter={(e) => {
                        e.stopPropagation();
                        setHoveredSector(sector);
                      }}
                      onMouseLeave={(e) => {
                        e.stopPropagation();
                        setHoveredSector(null);
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`Sector ${sector.code}: ${sector.risk} Risk, ${sector.activeIncidents} active incidents`}
                      className={clsx(
                        'rounded-xl border flex flex-col items-center justify-center transition-all duration-150 relative select-none p-1.5 min-h-[46px]',
                        styles.bg,
                        styles.border,
                        isSectorHovered ? 'scale-108 shadow-md z-20 ring-2 ring-[#111827]' : ''
                      )}
                    >
                      {/* Sector ID */}
                      <span className={clsx('text-xs font-bold leading-none font-mono', styles.text)}>
                        {sector.code}
                      </span>
                      {/* Risk Level */}
                      <span className="text-[9px] font-semibold text-[#6B7280] uppercase tracking-tighter mt-1">
                        {sector.risk}
                      </span>
                      {/* Incident Count */}
                      <div className="flex items-center gap-1 mt-0.5">
                        <span className={clsx('w-1.5 h-1.5 rounded-full', styles.dot)} />
                        <span className="text-[10px] font-bold text-[#111827]">
                          {sector.activeIncidents} <span className="font-normal text-[9px] text-[#6B7280]">inc</span>
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* HOVER DETAILS: Smoothly fading/blurring/scaling information overlay */}
              <motion.div
                initial={{ opacity: 0, filter: 'blur(4px)', scale: 0.96 }}
                animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
                exit={{ opacity: 0, filter: 'blur(4px)', scale: 0.96 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="bg-[#0F172A] text-white rounded-xl p-3 border border-white/10 shadow-lg flex flex-wrap items-center justify-between gap-3 text-xs shrink-0"
              >
                {activeIncidents.length === 0 ? (
                  <div className="flex items-center justify-between w-full">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                      <span className="font-semibold text-emerald-400 text-xs">All Regional Sectors Clear — Zero Active Incidents</span>
                    </div>
                    <span className="text-white/60 text-[11px] font-mono">Telemetry Active</span>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[#EF4444] animate-pulse" />
                      <div>
                        <span className="text-white/60 block text-[10px] uppercase tracking-wider">Primary Hotspot</span>
                        <span className="font-bold text-white text-xs">River Basin</span>
                      </div>
                    </div>
                    <div className="h-6 w-[1px] bg-white/10 hidden sm:block" />
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase tracking-wider">AI Confidence</span>
                      <span className="font-bold text-emerald-400 text-xs">96%</span>
                    </div>
                    <div className="h-6 w-[1px] bg-white/10 hidden sm:block" />
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase tracking-wider">Last AI Update</span>
                      <span className="font-semibold text-white/90 text-xs">Just now</span>
                    </div>
                    <div className="h-6 w-[1px] bg-white/10 hidden sm:block" />
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase tracking-wider">Threat Level</span>
                      <span className="px-2 py-0.5 rounded bg-red-500/20 text-[#EF4444] border border-red-500/30 font-bold uppercase tracking-wider text-[10px] inline-block mt-0.5">
                        Active
                      </span>
                    </div>
                    <div className="h-6 w-[1px] bg-white/10 hidden sm:block" />
                    <div>
                      <span className="text-white/60 block text-[10px] uppercase tracking-wider">Estimated Population</span>
                      <span className="font-bold text-amber-300 text-xs">
                        {activeIncidents.reduce((s, i) => s + (i.affectedPopulationEstimated || 0), 0).toLocaleString()}
                      </span>
                    </div>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Heatmap Legend */}
      <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6] text-[11px] font-medium text-[#6B7280]">
        <span>Risk Scale:</span>
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#22C55E]" />Low</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#F59E0B]" />Moderate</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-500" />High</span>
          <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-[#EF4444]" />Critical</span>
        </div>
      </div>
    </motion.div>
  );
};

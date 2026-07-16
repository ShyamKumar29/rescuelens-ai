import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert } from 'lucide-react';
import type { RiskLevel } from '../types';

export interface ThreatScoreGaugeProps {
  score?: number;
  status?: RiskLevel;
  title?: string;
  subtitle?: string;
}

export const ThreatScoreGauge: React.FC<ThreatScoreGaugeProps> = ({
  score = 82,
  status = 'High',
  title = 'Overall Threat Score',
  subtitle = 'Composite Regional Threat Index',
}) => {
  const [animatedScore, setAnimatedScore] = useState<number>(0);

  useEffect(() => {
    let start = 0;
    const duration = 1200; // 1.2s smooth animation
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(start + (score - start) * easeOut);
      setAnimatedScore(current);

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [score]);

  // Semi-circle arc geometry: 88 segments around upper arc (180 deg to 360 deg)
  const segmentCount = 88;
  const cx = 140;
  const cy = 130;
  const rInner = 92;
  const rOuter = 114;

  // Smooth RGB interpolation between Green -> Yellow -> Orange -> Red
  const getSegmentColor = (t: number): string => {
    if (t <= 0.33) {
      const p = t / 0.33;
      const r = Math.round(34 + (234 - 34) * p);
      const g = Math.round(197 + (179 - 197) * p);
      const b = Math.round(94 + (8 - 94) * p);
      return `rgb(${r}, ${g}, ${b})`;
    } else if (t <= 0.66) {
      const p = (t - 0.33) / 0.33;
      const r = Math.round(234 + (249 - 234) * p);
      const g = Math.round(179 + (115 - 179) * p);
      const b = Math.round(8 + (22 - 8) * p);
      return `rgb(${r}, ${g}, ${b})`;
    } else {
      const p = (t - 0.66) / 0.34;
      const r = Math.round(249 + (239 - 249) * p);
      const g = Math.round(115 + (68 - 115) * p);
      const b = Math.round(22 + (68 - 22) * p);
      return `rgb(${r}, ${g}, ${b})`;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2, ease: 'easeOut' }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-[#FFFFFF] rounded-[24px] p-6 border border-[#E5E7EB] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-all duration-200 flex flex-col justify-between h-full select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-[#F3F4F6]">
        <div>
          <h3 className="text-base font-bold text-[#111827] tracking-tight flex items-center gap-2">
            <ShieldAlert className="w-4.5 h-4.5 text-[#EF4444]" />
            {title}
          </h3>
          <p className="text-xs text-[#6B7280] mt-0.5">
            {subtitle}
          </p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-red-50 text-[#EF4444] border border-red-200 text-xs font-bold uppercase tracking-wider">
          Critical Watch
        </span>
      </div>

      {/* Semi-Circular Segmented Threat Gauge */}
      <div className="relative my-4 w-full max-w-[280px] mx-auto flex flex-col items-center justify-center">
        <svg viewBox="0 0 280 162" className="w-full h-auto overflow-visible select-none">
          {Array.from({ length: segmentCount }).map((_, i) => {
            const t = i / (segmentCount - 1); // 0.0 to 1.0
            const angle = Math.PI + t * Math.PI; // 180 deg to 360 deg
            const segmentValue = t * 100;
            const isActive = segmentValue <= animatedScore;

            const x1 = cx + rInner * Math.cos(angle);
            const y1 = cy + rInner * Math.sin(angle);
            const x2 = cx + rOuter * Math.cos(angle);
            const y2 = cy + rOuter * Math.sin(angle);

            const color = getSegmentColor(t);

            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isActive ? color : '#E5E7EB'}
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity={isActive ? 1 : 0.45}
                className="transition-colors duration-150"
              />
            );
          })}

          {/* Active Tip Glow Marker */}
          {animatedScore > 0 && (
            <circle
              cx={cx + (rInner + (rOuter - rInner) / 2) * Math.cos(Math.PI + (animatedScore / 100) * Math.PI)}
              cy={cy + (rInner + (rOuter - rInner) / 2) * Math.sin(Math.PI + (animatedScore / 100) * Math.PI)}
              r={4}
              fill="#FFFFFF"
              stroke={getSegmentColor(animatedScore / 100)}
              strokeWidth={2.5}
              className="animate-pulse shadow-md"
            />
          )}
        </svg>

        {/* Centered Typography Inside Semi-Circle */}
        <div className="absolute top-[46px] inset-x-0 flex flex-col items-center justify-center text-center pointer-events-none">
          <span className="text-6xl font-black text-[#111827] tracking-tighter leading-none font-mono">
            {animatedScore}
          </span>
          <span className="mt-2.5 px-4 py-1 rounded-full bg-red-50 text-[#EF4444] text-xs font-bold uppercase tracking-wider border border-red-200 shadow-2xs">
            {status.toUpperCase()}
          </span>
          <span className="mt-2.5 text-xs font-medium text-[#6B7280]">
            Current Threat Score
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="pt-3 border-t border-[#F3F4F6] flex items-center justify-between gap-1 text-[11px] font-medium text-[#6B7280]">
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#F6F7FB] border border-[#E5E7EB]">
          <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
          <span>Low</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#F6F7FB] border border-[#E5E7EB]">
          <span className="w-2 h-2 rounded-full bg-[#EAB308]" />
          <span>Moderate</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#111827] text-white border border-[#111827] font-semibold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
          <span>High</span>
        </div>
        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-[#F6F7FB] border border-[#E5E7EB]">
          <span className="w-2 h-2 rounded-full bg-[#EF4444]" />
          <span>Critical</span>
        </div>
      </div>
    </motion.div>
  );
};

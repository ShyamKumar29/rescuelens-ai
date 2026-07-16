import React from 'react';
import { motion } from 'framer-motion';
import { Activity, TrendingUp } from 'lucide-react';
import { INCIDENT_TREND_DATA } from '../dashboardData';
import { clsx } from 'clsx';
import { RegionalRiskIntelligence } from './RegionalRiskIntelligence';
import { ThreatScoreGauge } from './ThreatScoreGauge';

export const AnalyticsSection: React.FC = () => {
  // SVG dimensions for Incident Trend chart
  const chartWidth = 400;
  const chartHeight = 160;
  const maxIncidents = Math.max(...INCIDENT_TREND_DATA.map((d) => d.incidents), 50);

  const points = INCIDENT_TREND_DATA.map((d, i) => {
    const x = (i / (INCIDENT_TREND_DATA.length - 1)) * (chartWidth - 40) + 20;
    const y = chartHeight - 30 - (d.incidents / maxIncidents) * (chartHeight - 50);
    return { x, y, ...d };
  });

  const polylineString = points.map((p) => `${p.x},${p.y}`).join(' ');
  const areaString = `20,${chartHeight - 30} ${polylineString} ${chartWidth - 20},${chartHeight - 30}`;

  return (
    <div className="w-full grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* LEFT CARD: Incident Trend */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1, ease: 'easeOut' }}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="bg-[#FFFFFF] rounded-[24px] p-6 border border-[#E5E7EB] shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-md transition-all duration-200 flex flex-col justify-between"
      >
        <div className="flex items-center justify-between pb-4 border-b border-[#F3F4F6]">
          <div>
            <h3 className="text-base font-bold text-[#111827] tracking-tight flex items-center gap-2">
              <Activity className="w-4.5 h-4.5 text-[#2563EB]" />
              Incident Trend
            </h3>
            <p className="text-xs text-[#6B7280] mt-0.5">
              24-Hour Activity Volume
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-blue-50 text-[#2563EB] border border-blue-100 text-xs font-semibold flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" />
            +14% vs avg
          </span>
        </div>

        {/* SVG Area/Line Chart */}
        <div className="relative my-4 w-full h-44 flex flex-col justify-end">
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            className="w-full h-full overflow-visible select-none"
          >
            <defs>
              <linearGradient id="trendAreaGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
              </linearGradient>
            </defs>

            {/* Horizontal Grid lines */}
            <line x1="20" y1="30" x2={chartWidth - 20} y2="30" stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="20" y1={chartHeight / 2} x2={chartWidth - 20} y2={chartHeight / 2} stroke="#F3F4F6" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="20" y1={chartHeight - 30} x2={chartWidth - 20} y2={chartHeight - 30} stroke="#E5E7EB" strokeWidth="1.5" />

            {/* Gradient Area under line */}
            <polygon points={areaString} fill="url(#trendAreaGradient)" />

            {/* Line Path */}
            <polyline
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={polylineString}
            />

            {/* Data Points */}
            {points.map((p, idx) => (
              <g key={idx} className="group cursor-pointer">
                <circle
                  cx={p.x}
                  cy={p.y}
                  r={idx === points.length - 1 ? 5 : 3.5}
                  className={clsx(
                    'transition-all duration-200 group-hover:scale-150',
                    idx === points.length - 1 ? 'fill-[#EF4444] stroke-white stroke-2' : 'fill-[#2563EB] stroke-white stroke-2'
                  )}
                />
                {idx === points.length - 1 && (
                  <circle cx={p.x} cy={p.y} r={9} className="fill-[#EF4444]/20 animate-ping" />
                )}
                <title>{`${p.time}: ${p.incidents} Incidents`}</title>
              </g>
            ))}
          </svg>

          {/* X Axis Time Labels */}
          <div className="flex justify-between px-3 text-[10px] font-semibold text-[#6B7280] uppercase tracking-wider mt-1">
            <span>00:00</span>
            <span>06:00</span>
            <span>12:00</span>
            <span>18:00</span>
            <span className="text-[#EF4444] font-bold">NOW</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-[#F3F4F6] text-xs text-[#6B7280]">
          <span>Peak: <strong className="text-[#111827]">42 active</strong> at 22:15</span>
          <span className="text-emerald-600 font-medium">● Real-time sync</span>
        </div>
      </motion.div>

      {/* CENTER CARD: Regional Risk Intelligence (Refinement 2) */}
      <RegionalRiskIntelligence />

      {/* RIGHT CARD: Overall Threat Score Gauge (Refinement 1) */}
      <ThreatScoreGauge score={82} status="High" />
    </div>
  );
};

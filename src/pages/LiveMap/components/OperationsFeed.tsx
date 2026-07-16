import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Radio,
  CheckCircle2,
  Plus,
} from 'lucide-react';
import type { TelemetryFeedItem } from '../types';
import { MARKER_TYPE_CONFIG } from '../mockMapData';

interface OperationsFeedProps {
  feedItems: TelemetryFeedItem[];
  onAddSimulatedFeed?: () => void;
  onFeedItemClick?: (item: TelemetryFeedItem) => void;
}

export const OperationsFeed: React.FC<OperationsFeedProps> = ({
  feedItems,
  onAddSimulatedFeed,
  onFeedItemClick,
}) => {
  const [filterType, setFilterType] = useState<string>('all');

  const filteredFeed =
    filterType === 'all' ? feedItems : feedItems.filter((item) => item.type === filterType);

  return (
    <div className="w-full bg-white rounded-[24px] border border-[#E5E7EB] p-5 mt-6 shadow-[0_2px_12px_-4px_rgba(0,0,0,0.04)] select-none">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#F3F4F6] gap-3">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-[#111827] text-white">
            <Radio className="w-5 h-5 text-emerald-400 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-black text-[#111827] tracking-tight uppercase font-mono">
                Live Operations & Telemetry Feed
              </h3>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span>Live Streaming</span>
              </span>
            </div>
            <p className="text-xs font-medium text-[#6B7280] mt-0.5">
              Realtime EOC sensor readings, verified citizen dispatches, and drone reconnaissance logs
            </p>
          </div>
        </div>

        {/* Action Controls & Filters */}
        <div className="flex items-center gap-2 text-xs font-semibold self-start sm:self-auto">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="appearance-none cursor-pointer pl-3 pr-8 py-1.5 rounded-xl bg-[#F6F7FB] border border-[#E5E7EB] text-[#111827] font-semibold text-xs hover:bg-[#E5E7EB]/50 focus:outline-none"
          >
            <option value="all">All Telemetry Events</option>
            <option value="flood">Flood Events</option>
            <option value="shelter">Shelter Activations</option>
            <option value="road-closure">Road Closures</option>
            <option value="citizen-report">Citizen Reports</option>
          </select>

          {onAddSimulatedFeed && (
            <button
              onClick={onAddSimulatedFeed}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#111827] text-white hover:bg-[#1E293B] transition-all cursor-pointer shadow-2xs text-xs font-bold"
              title="Simulate incoming real-time telemetry spike"
            >
              <Plus className="w-3.5 h-3.5 text-emerald-400" />
              <span>Simulate Telemetry</span>
            </button>
          )}
        </div>
      </div>

      {/* Horizontal / Grid Scrollable Feed Items */}
      <div className="mt-4 max-h-80 overflow-y-auto pr-1">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          <AnimatePresence mode="popLayout">
            {filteredFeed.map((item) => {
              const config = MARKER_TYPE_CONFIG[item.type] || {
                label: item.type,
                color: '#111827',
                bgColor: 'bg-gray-800',
              };

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                  onClick={() => {
                    if (onFeedItemClick) onFeedItemClick(item);
                  }}
                  className="p-3.5 rounded-2xl bg-[#F6F7FB] border border-[#E5E7EB] hover:border-[#111827]/30 hover:bg-white hover:shadow-md transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-xs text-[#111827] bg-white px-2 py-0.5 rounded-md border border-[#E5E7EB] shadow-2xs">
                          {item.time}
                        </span>
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: config.color }}
                        />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#6B7280]">
                          {config.label}
                        </span>
                      </div>
                      {item.verified && (
                        <span className="flex items-center gap-1 text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Verified</span>
                        </span>
                      )}
                    </div>
                    <h4 className="text-xs font-bold text-[#111827] leading-snug group-hover:text-[#3B82F6] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#6B7280] mt-1 leading-relaxed line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="mt-3 pt-2 border-t border-[#E5E7EB]/60 flex items-center justify-between text-[11px] text-[#6B7280]">
                    <span className="font-semibold text-[#111827]">Region: {item.region}</span>
                    <span className="text-blue-600 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                      Inspect &rarr;
                    </span>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredFeed.length === 0 && (
          <div className="p-8 text-center border border-dashed border-[#E5E7EB] rounded-2xl bg-[#F8FAFC] mt-2">
            <Radio className="w-8 h-8 text-[#94A3B8] mx-auto mb-2 opacity-50 animate-pulse" />
            <p className="text-xs font-bold text-[#111827]">No Telemetry Events Available</p>
            <p className="text-[11px] text-[#6B7280] mt-0.5">
              Live telemetry stream is active and awaiting verified field dispatches, sensor triggers, or simulated events.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

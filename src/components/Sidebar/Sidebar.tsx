import React from 'react';
import { NavLink } from 'react-router-dom';
import { Shield } from 'lucide-react';
import { clsx } from 'clsx';
import { NAVIGATION_ITEMS } from '../../routes/config';
import { Tooltip } from '../Tooltip/Tooltip';

export const Sidebar: React.FC = () => {
  // Separate top nav items and bottom nav items (like Settings) for a clean Linear layout
  const mainNavItems = NAVIGATION_ITEMS.filter((item) => item.id !== 'settings');
  const bottomNavItems = NAVIGATION_ITEMS.filter((item) => item.id === 'settings');

  return (
    <aside className="fixed left-0 top-0 bottom-0 z-40 w-[72px] min-w-[72px] max-w-[72px] h-screen bg-[#FFFFFF] border-r border-[#E5E7EB] flex flex-col items-center select-none">
      {/* Brand Logo / Mark - Fixed 72px Height aligning with Top Navbar */}
      <div className="w-full h-[72px] min-h-[72px] flex items-center justify-center border-b border-[#E5E7EB]">
        <div className="w-9 h-9 rounded-xl bg-[#111827] flex items-center justify-center shadow-xs">
          <Shield className="w-5 h-5 text-white" strokeWidth={2.2} />
        </div>
      </div>

      {/* Main Navigation Icons */}
      <nav aria-label="Main Navigation" className="flex-1 w-full py-4 flex flex-col items-center gap-2 overflow-y-auto overflow-x-hidden no-scrollbar">
        {mainNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.id} label={item.label}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  clsx(
                    'w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 cursor-pointer outline-none',
                    isActive
                      ? 'bg-[#111827] text-[#FFFFFF] shadow-xs'
                      : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]'
                  )
                }
              >
                <Icon className="w-5 h-5" strokeWidth={1.8} />
              </NavLink>
            </Tooltip>
          );
        })}
      </nav>

      {/* Bottom Navigation Icons (Settings) */}
      <div className="w-full py-4 flex flex-col items-center gap-2 border-t border-[#E5E7EB]/60">
        {bottomNavItems.map((item) => {
          const Icon = item.icon;
          return (
            <Tooltip key={item.id} label={item.label}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  clsx(
                    'w-10 h-10 rounded-xl flex items-center justify-center transition-colors duration-200 cursor-pointer outline-none',
                    isActive
                      ? 'bg-[#111827] text-[#FFFFFF] shadow-xs'
                      : 'text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827]'
                  )
                }
              >
                <Icon className="w-5 h-5" strokeWidth={1.8} />
              </NavLink>
            </Tooltip>
          );
        })}
      </div>
    </aside>
  );
};

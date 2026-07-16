import React, { useState } from 'react';
import { Search, Sparkles, Bell, ChevronDown, Check, User, ShieldAlert, HeartHandshake, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';

export type UserRole = 'Authority' | 'Citizen' | 'NGO' | 'Admin';

interface UserProfile {
  name: string;
  role: UserRole;
  badge: string;
  initials: string;
}

const USER_PROFILES: Record<UserRole, UserProfile> = {
  Authority: {
    name: 'Captain Sarah Jenkins',
    role: 'Authority',
    badge: 'Emergency Commander',
    initials: 'SJ',
  },
  Citizen: {
    name: 'Elena Rostova',
    role: 'Citizen',
    badge: 'Community Responder',
    initials: 'ER',
  },
  NGO: {
    name: 'Marcus Vance',
    role: 'NGO',
    badge: 'Relief Coordinator',
    initials: 'MV',
  },
  Admin: {
    name: 'Dr. Aris Thorne',
    role: 'Admin',
    badge: 'System Administrator',
    initials: 'AT',
  },
};

export const Navbar: React.FC = () => {
  const [currentRole, setCurrentRole] = useState<UserRole>('Authority');
  const [isRoleMenuOpen, setIsRoleMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const activeUser = USER_PROFILES[currentRole];

  return (
    <header className="fixed top-0 left-[72px] right-0 z-30 h-[80px] min-h-[80px] bg-[#FFFFFF] border-b border-[#E5E7EB] px-8 flex items-center justify-between select-none">
      {/* LEFT: Dynamic Greeting supporting every user role */}
      <div className="flex items-center gap-3">
        <div className="flex flex-col justify-center">
          <div className="flex items-baseline gap-1.5">
            <span className="text-xs font-normal text-[#6B7280]">Hello,</span>
            <span className="text-sm font-medium text-[#111827] tracking-tight">
              {activeUser.name}
            </span>
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-[#F3F4F6] text-[#6B7280] text-[10px] font-medium border border-[#E5E7EB] ml-1">
              {currentRole === 'Authority' && <ShieldAlert className="w-3 h-3 text-[#111827]" />}
              {currentRole === 'Citizen' && <User className="w-3 h-3 text-[#111827]" />}
              {currentRole === 'NGO' && <HeartHandshake className="w-3 h-3 text-[#111827]" />}
              {currentRole === 'Admin' && <ShieldCheck className="w-3 h-3 text-[#111827]" />}
              {activeUser.role}
            </span>
          </div>
          <span className="text-xs text-[#6B7280] font-normal mt-0.5">
            {activeUser.badge} &bull; RescueLens AI Command
          </span>
        </div>
      </div>

      {/* CENTER: Search Bar */}
      <div className="flex items-center justify-center flex-1 max-w-lg mx-8">
        <div className="relative w-full">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7280]" strokeWidth={2} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search incidents..."
            className="w-full bg-[#F6F7FB] border border-[#E5E7EB] rounded-lg pl-9 pr-14 py-2 text-sm text-[#111827] placeholder:text-[#6B7280] focus:outline-none focus:border-[#111827] transition-colors duration-200"
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 flex items-center gap-1 px-1.5 py-0.5 rounded bg-[#FFFFFF] border border-[#E5E7EB] text-[#6B7280] text-[10px] font-medium pointer-events-none">
            ⌘K
          </div>
        </div>
      </div>

      {/* RIGHT: Ask AI Button, Notification Icon, Profile Avatar */}
      <div className="flex items-center gap-4">
        {/* Ask AI Button */}
        <button
          type="button"
          aria-label="Ask AI"
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F3F4F6] text-xs font-semibold text-[#111827] transition-colors duration-200 cursor-pointer shadow-2xs active:bg-[#E5E7EB]"
        >
          <Sparkles className="w-4 h-4 text-[#111827]" strokeWidth={2} />
          <span>Ask AI</span>
        </button>

        {/* Notification Icon */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative p-2 rounded-lg text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] transition-colors duration-200 cursor-pointer outline-none"
        >
          <Bell className="w-5 h-5" strokeWidth={1.8} />
          <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#111827]" />
        </button>

        {/* Profile Avatar / Role Switcher Menu */}
        <div className="relative">
          <button
            type="button"
            aria-label="Switch User Role"
            onClick={() => setIsRoleMenuOpen(!isRoleMenuOpen)}
            className="flex items-center gap-2 p-1 pl-1.5 pr-2.5 rounded-full border border-[#E5E7EB] bg-[#FFFFFF] hover:bg-[#F3F4F6] transition-colors duration-200 cursor-pointer outline-none"
          >
            <div className="w-7 h-7 rounded-full bg-[#111827] text-white flex items-center justify-center text-xs font-semibold">
              {activeUser.initials}
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-[#6B7280]" />
          </button>

          {/* Role Switcher Dropdown Menu */}
          <AnimatePresence>
            {isRoleMenuOpen && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.98 }}
                transition={{ duration: 0.15, ease: 'easeOut' }}
                className="absolute right-0 top-[calc(100%+8px)] w-64 bg-[#FFFFFF] border border-[#E5E7EB] rounded-xl shadow-lg p-1.5 z-50"
              >
                <div className="px-3 py-2 border-b border-[#E5E7EB] mb-1">
                  <p className="text-[11px] font-semibold text-[#6B7280] uppercase tracking-wider">
                    Simulate User Role
                  </p>
                  <p className="text-xs text-[#111827] mt-0.5">
                    Click to switch persona & greeting
                  </p>
                </div>

                {(Object.keys(USER_PROFILES) as UserRole[]).map((role) => {
                  const profile = USER_PROFILES[role];
                  const isSelected = currentRole === role;
                  return (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        setCurrentRole(role);
                        setIsRoleMenuOpen(false);
                      }}
                      className={clsx(
                        'w-full flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors duration-150 cursor-pointer text-xs font-medium',
                        isSelected
                          ? 'bg-[#111827] text-white'
                          : 'text-[#111827] hover:bg-[#F3F4F6]'
                      )}
                    >
                      <div className="flex items-center gap-2.5">
                        <div
                          className={clsx(
                            'w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold',
                            isSelected ? 'bg-white text-[#111827]' : 'bg-[#F3F4F6] text-[#111827]'
                          )}
                        >
                          {profile.initials}
                        </div>
                        <div>
                          <div className="font-semibold">{profile.name}</div>
                          <div
                            className={clsx(
                              'text-[11px]',
                              isSelected ? 'text-[#E5E7EB]' : 'text-[#6B7280]'
                            )}
                          >
                            Role: {profile.role}
                          </div>
                        </div>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-white" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};

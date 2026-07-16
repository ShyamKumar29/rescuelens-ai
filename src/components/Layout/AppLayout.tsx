import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from '../Sidebar/Sidebar';
import { Navbar } from '../Navbar/Navbar';

export const AppLayout: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-[#F6F7FB] flex">
      {/* Fixed Left Sidebar (72px width) */}
      <Sidebar />

      {/* Main Container beside sidebar */}
      <div className="flex-1 flex flex-col pl-[72px]">
        {/* Fixed Top Navbar (80px height) */}
        <Navbar />

        {/* Dynamic Main Content Area under navbar with 32px global padding */}
        <main className="pt-[80px] p-8 flex-1 w-full bg-[#F6F7FB] overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

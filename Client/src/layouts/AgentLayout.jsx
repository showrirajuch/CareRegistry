import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useTheme from '../hooks/useTheme';
import { 
  HiOutlineSquares2X2, 
  HiOutlineInboxStack, 
  HiOutlineUserCircle 
} from 'react-icons/hi2';

export const AgentLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Dashboard', path: '/agent', icon: HiOutlineSquares2X2 },
    { name: 'Assigned Complaints', path: '/agent/complaints', icon: HiOutlineInboxStack },
    { name: 'Profile', path: '/agent/profile', icon: HiOutlineUserCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-250">
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navItems={navItems}
        role="Agent"
        badgeText="Agent"
        gradientClass="from-emerald-500 to-teal-500"
        badgeClass="bg-emerald-500/10 text-emerald-400"
      />

      <div className="lg:pl-64">
        <Navbar 
          isDashboard={true}
          onToggleSidebar={() => setSidebarOpen(true)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <main className="p-6 md:p-8 min-h-[calc(100vh-4rem)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AgentLayout;

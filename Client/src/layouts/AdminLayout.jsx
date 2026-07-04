import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useTheme from '../hooks/useTheme';
import { 
  HiOutlineSquares2X2, 
  HiOutlineUsers, 
  HiOutlineBriefcase, 
  HiOutlineDocumentText,
  HiOutlineChartBar
} from 'react-icons/hi2';

export const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Dashboard', path: '/admin', icon: HiOutlineSquares2X2 },
    { name: 'Manage Customers', path: '/admin/users', icon: HiOutlineUsers },
    { name: 'Manage Agents', path: '/admin/agents', icon: HiOutlineBriefcase },
    { name: 'Manage Complaints', path: '/admin/complaints', icon: HiOutlineDocumentText },
    { name: 'Reports & Analytics', path: '/admin/reports', icon: HiOutlineChartBar },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-250">
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navItems={navItems}
        role="Admin"
        badgeText="Admin"
        gradientClass="from-violet-500 to-fuchsia-500"
        badgeClass="bg-violet-500/10 text-violet-400"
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

export default AdminLayout;

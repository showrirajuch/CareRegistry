import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import useTheme from '../hooks/useTheme';
import { 
  HiOutlineSquares2X2, 
  HiOutlineEnvelopeOpen, 
  HiOutlineChatBubbleLeftRight, 
  HiOutlineUserCircle 
} from 'react-icons/hi2';

export const CustomerLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const navItems = [
    { name: 'Dashboard', path: '/customer', icon: HiOutlineSquares2X2 },
    { name: 'Raise Complaint', path: '/customer/raise-complaint', icon: HiOutlineEnvelopeOpen },
    { name: 'My Complaints', path: '/customer/complaints', icon: HiOutlineChatBubbleLeftRight },
    { name: 'Profile', path: '/customer/profile', icon: HiOutlineUserCircle },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors duration-250">
      <Sidebar 
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        navItems={navItems}
        role="Customer"
        badgeText="Client"
        gradientClass="from-indigo-500 to-purple-500"
        badgeClass="bg-indigo-500/10 text-indigo-400"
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

export default CustomerLayout;

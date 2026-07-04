import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { HiOutlineXMark, HiOutlineArrowLeftOnRectangle } from 'react-icons/hi2';

export const Sidebar = ({ isOpen, onClose, navItems, role, badgeText, gradientClass = 'from-indigo-500 to-purple-500', badgeClass = 'bg-indigo-500/10 text-indigo-400' }) => {
  const location = useLocation();
  const { logout } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-950/40 dark:bg-slate-950/80 backdrop-blur-sm lg:hidden transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`fixed top-0 bottom-0 left-0 z-50 w-64 border-r border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 transition-transform duration-300 lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        {/* Header (Logo & Toggle) */}
        <div className="flex h-16 items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
          <Link to={`/${role.toLowerCase()}`} onClick={onClose} className="flex items-center gap-2 group">
            <span className={`bg-gradient-to-r ${gradientClass} bg-clip-text text-xl font-bold tracking-wider text-transparent group-hover:opacity-85 transition-opacity`}>
              CareRegistry
            </span>
            <span className={`rounded px-1.5 py-0.5 text-2xs font-semibold ${badgeClass}`}>
              {badgeText}
            </span>
          </Link>
          <button onClick={onClose} className="lg:hidden text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer">
            <HiOutlineXMark className="h-6 w-6" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex flex-col gap-1 p-4 overflow-y-auto max-h-[calc(100vh-10rem)]">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                onClick={onClose}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive 
                    ? `bg-gradient-to-r ${gradientClass} text-white shadow-lg shadow-indigo-600/10` 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'
                }`}
              >
                <Icon className="h-5 w-5" />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Logout Control */}
        <div className="absolute bottom-4 left-4 right-4 border-t border-slate-200 dark:border-slate-800 pt-4">
          <button
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-lg px-4 py-3 text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/20 hover:text-red-700 dark:hover:text-red-300 transition-all duration-200 cursor-pointer"
          >
            <HiOutlineArrowLeftOnRectangle className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

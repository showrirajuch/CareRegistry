import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { 
  HiOutlineBell, 
  HiOutlineBars3, 
  HiOutlineSun, 
  HiOutlineMoon,
  HiOutlineUserCircle,
  HiOutlineArrowLeftOnRectangle,
  HiOutlineChevronDown
} from 'react-icons/hi2';

export const Navbar = ({ isDashboard = false, onToggleSidebar, theme, onToggleTheme }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!isDashboard) {
    // Public landing page Navbar
    return (
      <nav className="w-full bg-white/70 dark:bg-slate-950/70 backdrop-blur-md border-b border-slate-200 dark:border-slate-900 transition-colors duration-250 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 bg-clip-text text-xl font-extrabold tracking-wider text-transparent group-hover:opacity-85 transition-opacity">
              CareRegistry
            </span>
          </Link>

          <div className="flex items-center gap-6">
            <button 
              onClick={onToggleTheme}
              className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-800 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white transition-all cursor-pointer"
              title="Toggle Theme"
            >
              {theme === 'dark' ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
            </button>

            {user ? (
              <Link 
                to={user.role === 'Admin' ? '/admin' : user.role === 'Agent' ? '/agent' : '/customer'} 
                className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
              >
                Go to Dashboard
              </Link>
            ) : (
              <div className="flex items-center gap-4">
                <Link 
                  to="/login" 
                  className="text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link 
                  to="/register" 
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      </nav>
    );
  }

  // Dashboard layout Navbar
  return (
    <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white/80 dark:border-slate-800 dark:bg-slate-900/50 px-6 backdrop-blur-md sticky top-0 z-30 transition-colors duration-250">
      <div className="flex items-center gap-4">
        <button 
          onClick={onToggleSidebar}
          className="lg:hidden text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white cursor-pointer"
          aria-label="Toggle sidebar"
        >
          <HiOutlineBars3 className="h-6 w-6" />
        </button>
        <h1 className="text-sm font-semibold tracking-tight text-slate-800 dark:text-white hidden sm:block">
          Welcome back, <span className="text-indigo-600 dark:text-indigo-400">{user?.fullName?.split(' ')[0]}</span>
        </h1>
      </div>

      <div className="flex items-center gap-4">
        {/* Theme Toggle */}
        <button 
          onClick={onToggleTheme}
          className="rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-all cursor-pointer"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <HiOutlineSun className="w-5 h-5" /> : <HiOutlineMoon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <button className="relative rounded-full p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white transition-all cursor-pointer">
          <HiOutlineBell className="w-5 h-5" />
          <span className="absolute top-1 right-1 h-2.5 w-2.5 rounded-full bg-indigo-500 ring-2 ring-white dark:ring-slate-900 animate-pulse"></span>
        </button>

        {/* Profile Avatar Dropdown */}
        <div className="relative border-l border-slate-200 dark:border-slate-800 pl-4" ref={dropdownRef}>
          <button 
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2 hover:opacity-85 focus:outline-none cursor-pointer"
          >
            <div className="h-9 w-9 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-white shadow-md select-none transform hover:scale-[1.03] transition-transform">
              {user?.fullName?.charAt(0).toUpperCase()}
            </div>
            <div className="hidden md:block text-left select-none">
              <p className="text-xs font-semibold text-slate-800 dark:text-white leading-tight">{user?.fullName}</p>
              <p className="text-4xs text-slate-500 dark:text-slate-400 uppercase tracking-widest leading-none">{user?.role}</p>
            </div>
            <HiOutlineChevronDown className="h-3.5 h-3.5 text-slate-400" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-xl py-1.5 z-50 transform origin-top-right transition-all">
              <Link 
                to={user?.role === 'Admin' ? '/admin/profile' : user?.role === 'Agent' ? '/agent/profile' : '/customer/profile'}
                onClick={() => setProfileDropdownOpen(false)}
                className="flex items-center gap-2.5 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800 hover:text-slate-900 transition-colors"
              >
                <HiOutlineUserCircle className="w-4 h-4 text-slate-400" />
                My Profile
              </Link>
              <div className="border-t border-slate-200 dark:border-slate-800 my-1"></div>
              <button 
                onClick={handleLogout}
                className="flex w-full items-center gap-2.5 px-4 py-2 text-xs font-semibold text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/20 hover:text-red-700 transition-colors cursor-pointer text-left"
              >
                <HiOutlineArrowLeftOnRectangle className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;

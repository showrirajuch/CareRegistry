import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-slate-900 bg-white/40 dark:bg-slate-950/40 py-8 transition-colors duration-250 z-10">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left Section */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 bg-clip-text text-md font-bold tracking-wider text-transparent select-none">
              CareRegistry
            </span>
          </Link>
          <p className="text-4xs text-slate-500 dark:text-slate-400 select-none">
            Empowering modern support teams. Live resolutions, dynamic queues.
          </p>
        </div>

        {/* Links Grid */}
        <div className="flex flex-wrap items-center justify-center gap-6">
          <Link to="#" className="text-4xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
            Help Center
          </Link>
          <Link to="#" className="text-4xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
            Terms of Service
          </Link>
          <Link to="#" className="text-4xs font-semibold text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors">
            Privacy Policy
          </Link>
        </div>

        {/* Right Section */}
        <div className="text-4xs text-slate-500 dark:text-slate-400 select-none text-center md:text-right">
          &copy; {new Date().getFullYear()} CareRegistry. All rights reserved.
        </div>

      </div>
    </footer>
  );
};

export default Footer;

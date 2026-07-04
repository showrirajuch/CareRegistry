import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import useTheme from '../hooks/useTheme';
import { 
  HiOutlineUserGroup, 
  HiOutlineChatBubbleLeftRight, 
  HiOutlineShieldCheck,
  HiOutlineCpuChip
} from 'react-icons/hi2';

export const Landing = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex flex-col justify-between relative overflow-hidden select-none transition-colors duration-250">
      
      {/* Decorative Glow Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      {/* Header */}
      <Navbar isDashboard={false} theme={theme} onToggleTheme={toggleTheme} />

      {/* Hero Body */}
      <main className="w-full max-w-7xl mx-auto px-6 py-12 flex-1 flex flex-col justify-center items-center text-center z-10 gap-10">
        
        {/* Main Text */}
        <div className="space-y-6 max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
            <HiOutlineCpuChip className="w-4 h-4 animate-pulse" /> Next-Gen Customer Support Hub
          </span>
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight sm:leading-none">
            Manage Care, Support, and Resolutions{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-500 bg-clip-text text-transparent">
              Simultaneously
            </span>
          </h1>
          <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            The unified Customer Care Registry for modern support teams. File tickets, assign resolving agents, monitor timelines, and track metrics in real time.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center max-w-md">
          <Link
            to="/register"
            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold px-6 py-3.5 rounded-xl text-base transition-all shadow-lg shadow-indigo-600/30 text-center"
          >
            Get Started Free
          </Link>
          <Link
            to="/login"
            className="flex-1 bg-white hover:bg-slate-100 border border-slate-200 text-slate-900 dark:bg-slate-900 dark:hover:bg-slate-800 dark:border-slate-800 dark:text-slate-200 font-semibold px-6 py-3.5 rounded-xl text-base transition-all text-center"
          >
            Access Dashboard
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl mt-8">
          
          {/* Card 1 */}
          <div className="bg-white/80 border border-slate-200/80 dark:bg-slate-900/40 dark:border-slate-800/80 p-6 rounded-2xl text-left space-y-3 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
              <HiOutlineUserGroup className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">For Customers</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Raise complaints, submit details with attachments, track the status in a live timeline, and provide resolution feedback.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white/80 border border-slate-200/80 dark:bg-slate-900/40 dark:border-slate-800/80 p-6 rounded-2xl text-left space-y-3 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
              <HiOutlineChatBubbleLeftRight className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">For Agents</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Claim tickets, update progress, write internal log notes, communicate with clients directly, and close tickets swiftly.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white/80 border border-slate-200/80 dark:bg-slate-900/40 dark:border-slate-800/80 p-6 rounded-2xl text-left space-y-3 backdrop-blur-md">
            <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center">
              <HiOutlineShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">For Admins</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Manage departments, allocate agents based on specializations, examine charts/metrics, and export complete reports.
            </p>
          </div>

        </div>

      </main>

      {/* Footer */}
      <Footer />

    </div>
  );
};

export default Landing;

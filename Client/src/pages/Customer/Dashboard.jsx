import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { 
  HiOutlineDocumentText, 
  HiOutlineClock, 
  HiOutlineCheckCircle, 
  HiOutlineArchiveBox,
  HiOutlinePlus,
  HiOutlineChevronRight,
  HiOutlineArrowRight
} from 'react-icons/hi2';

export const CustomerDashboard = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      const res = await api.get('/complaints');
      if (res.data.success) {
        setComplaints(res.data.complaints);
      }
    } catch (err) {
      setError('Failed to fetch dashboard metrics.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Compute counts
  const totalTickets = complaints.length;
  const pendingTickets = complaints.filter(c => c.status === 'Pending').length;
  const resolvedTickets = complaints.filter(c => c.status === 'Resolved').length;
  const closedTickets = complaints.filter(c => c.status === 'Closed').length;

  const recentTickets = complaints.slice(0, 5);

  const statCards = [
    { name: 'Total Complaints', value: totalTickets, color: 'text-indigo-500 bg-indigo-500/10 border-indigo-500/10', icon: HiOutlineDocumentText },
    { name: 'Pending Tickets', value: pendingTickets, color: 'text-amber-600 bg-amber-500/10 border-amber-500/10 dark:text-amber-500', icon: HiOutlineClock },
    { name: 'Resolved Tickets', value: resolvedTickets, color: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/10', icon: HiOutlineCheckCircle },
    { name: 'Closed Tickets', value: closedTickets, color: 'text-slate-500 bg-slate-500/10 border-slate-500/10', icon: HiOutlineArchiveBox }
  ];

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-500';
      case 'Closed': return 'bg-slate-500/10 text-slate-500';
      case 'In Progress': return 'bg-purple-500/10 text-purple-500';
      case 'Assigned': return 'bg-blue-500/10 text-blue-500';
      default: return 'bg-amber-500/10 text-amber-600 dark:text-amber-550';
    }
  };

  return (
    <div className="space-y-8">
      
      {/* Welcome Banner */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Customer Help Center</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">File complaints, track resolving agents, and manage your account preference settings.</p>
        </div>
        <div>
          <Link 
            to="/customer/raise-complaint"
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/20 active:scale-[0.98]"
          >
            <HiOutlinePlus className="w-4 h-4" /> Raise Complaint
          </Link>
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-4xs font-bold text-slate-400 uppercase tracking-widest">{card.name}</p>
                <h4 className="text-2xl font-bold text-slate-800 dark:text-white">{loading ? '...' : card.value}</h4>
              </div>
              <div className={`p-3 rounded-lg border ${card.color}`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Layout sections */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Tickets Table list */}
        <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Recent Tickets</h3>
            <Link to="/customer/complaints" className="text-3xs font-bold text-indigo-650 hover:text-indigo-500 dark:text-indigo-400 dark:hover:text-indigo-300 flex items-center gap-0.5 transition-colors">
              View All <HiOutlineChevronRight className="w-3 h-3" />
            </Link>
          </div>

          {loading ? (
            <div className="py-12 text-center">
              <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-2"></div>
              <p className="text-4xs text-slate-500">Loading recent records...</p>
            </div>
          ) : recentTickets.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs font-semibold">
              No tickets raised yet. Click "Raise Complaint" above to get started.
            </div>
          ) : (
            <div className="divide-y divide-slate-100 dark:divide-slate-800/60">
              {recentTickets.map((item) => (
                <div 
                  key={item._id}
                  onClick={() => navigate(`/customer/complaints/${item._id}`)}
                  className="py-3 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-950/20 px-2 rounded-lg transition-colors group"
                >
                  <div className="space-y-0.5 max-w-[70%]">
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-150 truncate group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                      {item.title}
                    </p>
                    <span className="text-4xs text-slate-400">{item.complaintId} • {item.category}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-4xs font-bold leading-none ${getStatusBadgeClass(item.status)}`}>
                      {item.status}
                    </span>
                    <HiOutlineChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Help box */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-6 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider">Quick Support Center</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              Need a change of address preference, or have a pre-sales question? Browse our settings or log a general ticket.
            </p>
          </div>
          <div className="space-y-2">
            <Link 
              to="/customer/profile"
              className="flex w-full items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 text-xs font-semibold transition-all group"
            >
              <span>Manage Profile Details</span>
              <HiOutlineArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>
            <Link 
              to="/customer/raise-complaint"
              className="flex w-full items-center justify-between p-3 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 hover:bg-slate-50/50 dark:hover:bg-slate-950/20 text-xs font-semibold transition-all group"
            >
              <span>Raise Tech Ticket</span>
              <HiOutlineArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>
        </div>

      </div>

    </div>
  );
};

export default CustomerDashboard;

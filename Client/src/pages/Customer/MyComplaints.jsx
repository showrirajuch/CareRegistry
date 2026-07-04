import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { 
  HiOutlineMagnifyingGlass, 
  HiOutlineFunnel,
  HiOutlineChevronRight,
  HiOutlineArrowPath
} from 'react-icons/hi2';

export const MyComplaints = () => {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Filters state
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const fetchComplaints = async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (statusFilter) params.status = statusFilter;
      if (priorityFilter) params.priority = priorityFilter;
      if (categoryFilter) params.category = categoryFilter;
      if (searchTerm) params.search = searchTerm;

      const res = await api.get('/complaints', { params });
      if (res.data.success) {
        setComplaints(res.data.complaints);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to retrieve complaints.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, [statusFilter, priorityFilter, categoryFilter]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchComplaints();
  };

  const getPriorityBadgeClass = (priority) => {
    switch (priority) {
      case 'Critical': return 'bg-red-500/10 text-red-500 border border-red-500/20';
      case 'High': return 'bg-orange-500/10 text-orange-500 border border-orange-500/20';
      case 'Medium': return 'bg-amber-500/10 text-amber-500 border border-amber-500/20';
      default: return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
    }
  };

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'Resolved': return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
      case 'Closed': return 'bg-slate-500/10 text-slate-500 border border-slate-500/20';
      case 'In Progress': return 'bg-purple-500/10 text-purple-500 border border-purple-500/20';
      case 'Assigned': return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
      default: return 'bg-amber-550/10 text-amber-600 dark:text-amber-500 border border-amber-550/20';
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">My Raised Complaints</h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">View status updates, timelines, and response logs for all your registered tickets.</p>
        </div>
        <div className="flex items-center gap-2.5">
          <button 
            onClick={fetchComplaints}
            className="p-2.5 text-slate-500 bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-white rounded-xl transition-all cursor-pointer shadow-sm"
            title="Refresh List"
          >
            <HiOutlineArrowPath className="w-5 h-5" />
          </button>
          <Link 
            to="/customer/raise-complaint"
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition-all shadow-md shadow-indigo-600/20 active:scale-[0.98]"
          >
            Raise New Complaint
          </Link>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-4 rounded-xl shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search */}
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md relative">
          <input
            type="text"
            placeholder="Search tickets by title or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2 pl-4 pr-10 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
          />
          <button type="submit" className="absolute right-3 inset-y-0 text-slate-400 hover:text-slate-200 cursor-pointer">
            <HiOutlineMagnifyingGlass className="w-4 h-4" />
          </button>
        </form>

        {/* Dropdown Filters */}
        <div className="flex flex-wrap gap-2.5">
          {/* Status */}
          <select 
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
          >
            <option value="">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Assigned">Assigned</option>
            <option value="In Progress">In Progress</option>
            <option value="Resolved">Resolved</option>
            <option value="Closed">Closed</option>
          </select>

          {/* Priority */}
          <select 
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
          >
            <option value="">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>

          {/* Category */}
          <select 
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-900 dark:text-slate-100 focus:outline-none"
          >
            <option value="">All Categories</option>
            <option value="Billing">Billing</option>
            <option value="Technical Support">Technical Support</option>
            <option value="Account Management">Account Management</option>
            <option value="General Support">General Support</option>
          </select>
        </div>

      </div>

      {/* Main Table */}
      {error && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-650 p-4 rounded-xl text-center font-medium">
          {error}
        </div>
      )}

      {loading ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-12 text-center">
          <div className="w-10 h-10 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xs text-slate-400">Loading complaints list...</p>
        </div>
      ) : complaints.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm p-12 text-center">
          <p className="text-sm font-semibold text-slate-400">No complaints found</p>
          <p className="text-2xs text-slate-500 mt-1">Try raising a new complaint ticket if you have an active support issue.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20">
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Ticket ID</th>
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Complaint Title</th>
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Category</th>
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center">Priority</th>
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider text-center">Status</th>
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Created</th>
                  <th className="px-6 py-4 text-2xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 dark:divide-slate-800/60">
                {complaints.map((item) => (
                  <tr 
                    key={item._id}
                    onClick={() => navigate(`/customer/complaints/${item._id}`)}
                    className="hover:bg-slate-50/60 dark:hover:bg-slate-950/40 cursor-pointer transition-colors group"
                  >
                    <td className="px-6 py-4 text-xs font-bold text-slate-800 dark:text-slate-200">
                      {item.complaintId}
                    </td>
                    <td className="px-6 py-4 max-w-[240px]">
                      <div className="truncate text-xs font-semibold text-slate-800 dark:text-slate-100 group-hover:text-indigo-500 dark:group-hover:text-indigo-400 transition-colors">
                        {item.title}
                      </div>
                      <div className="truncate text-3xs text-slate-400 mt-0.5">
                        {item.description}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-650 dark:text-slate-355 font-medium">
                      {item.category}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-4xs font-bold leading-none ${getPriorityBadgeClass(item.priority)}`}>
                        {item.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-4xs font-bold leading-none ${getStatusBadgeClass(item.status)}`}>
                        {item.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {new Date(item.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <HiOutlineChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};

export default MyComplaints;

import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  HiOutlineChevronLeft, 
  HiOutlineClock, 
  HiOutlineUser, 
  HiOutlinePaperClip,
  HiOutlineChatBubbleLeftRight,
  HiOutlineStar,
  HiOutlinePaperAirplane,
  HiOutlineCheckCircle
} from 'react-icons/hi2';

export const ComplaintDetails = () => {
  const { id } = useParams();
  const [complaint, setComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Comment state
  const [newComment, setNewComment] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);

  // Feedback state
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [feedbackComments, setFeedbackComments] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);
  const [feedbackSuccess, setFeedbackSuccess] = useState(false);

  const fetchComplaintDetails = async () => {
    try {
      const res = await api.get(`/complaints/${id}`);
      if (res.data.success) {
        setComplaint(res.data.complaint);
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to fetch ticket details.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaintDetails();
  }, [id]);

  const handleSendComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    setSubmittingComment(true);
    try {
      const res = await api.post(`/complaints/${id}/comments`, {
        message: newComment
      });
      if (res.data.success) {
        setNewComment('');
        fetchComplaintDetails(); // Reload complaint comments
      }
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to send comment');
    } finally {
      setSubmittingComment(false);
    }
  };

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    setSubmittingFeedback(true);
    try {
      // 1. Submit rating feedback
      await api.post('/feedback', {
        rating,
        comments: feedbackComments
      });

      // 2. Transition status from 'Resolved' to 'Closed'
      await api.put(`/complaints/${id}`, {
        status: 'Closed',
        message: 'Ticket closed by customer after reviewing resolution'
      });

      setFeedbackSuccess(true);
      setTimeout(() => {
        fetchComplaintDetails();
      }, 1500);
    } catch (err) {
      alert(err.response?.data?.error || 'Failed to submit feedback');
    } finally {
      setSubmittingFeedback(false);
    }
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
      default: return 'bg-amber-500/10 text-amber-600 dark:text-amber-550 border border-amber-500/20';
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 flex-col items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        <p className="mt-3 text-xs text-slate-400">Loading ticket details...</p>
      </div>
    );
  }

  if (error || !complaint) {
    return (
      <div className="text-center p-8 bg-red-500/10 border border-red-500/20 text-red-500 rounded-2xl max-w-xl mx-auto space-y-3">
        <p className="font-semibold">{error || 'Ticket not found.'}</p>
        <Link to="/customer/complaints" className="inline-block text-xs font-bold text-indigo-500 hover:underline">
          Back to Ticket List
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      
      {/* Back button */}
      <div>
        <Link to="/customer/complaints" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-800 dark:hover:text-white transition-colors">
          <HiOutlineChevronLeft className="w-4 h-4" />
          Back to list
        </Link>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left column (Info & timeline) */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Header */}
          <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-2xs font-bold tracking-widest text-slate-400 uppercase">Ticket ID: {complaint.complaintId}</span>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-4xs font-bold ${getPriorityBadgeClass(complaint.priority)}`}>
                  {complaint.priority}
                </span>
                <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-4xs font-bold ${getStatusBadgeClass(complaint.status)}`}>
                  {complaint.status}
                </span>
              </div>
            </div>
            
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{complaint.title}</h2>
            <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/60 pt-4">
              <p className="whitespace-pre-line">{complaint.description}</p>
            </div>

            {/* Attachments Section */}
            {complaint.attachments && complaint.attachments.length > 0 && (
              <div className="border-t border-slate-100 dark:border-slate-800/60 pt-4 space-y-2">
                <p className="text-3xs font-bold text-slate-400 uppercase tracking-widest">Attachments</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {complaint.attachments.map((file, idx) => (
                    <a
                      key={idx}
                      href={`http://localhost:5000${file}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2.5 p-2.5 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 rounded-xl bg-slate-50/50 dark:bg-slate-950/20 text-xs transition-colors"
                    >
                      <HiOutlinePaperClip className="w-4 h-4 text-slate-400" />
                      <span className="truncate font-semibold text-slate-700 dark:text-slate-300 max-w-[80%]">Attachment {idx + 1}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Chat & Comment board */}
          <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-sm font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-2">
              <HiOutlineChatBubbleLeftRight className="w-5 h-5 text-indigo-500" /> Ticket discussion
            </h3>
            
            {/* Thread */}
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2 border-t border-slate-100 dark:border-slate-800/60 pt-4">
              {(!complaint.comments || complaint.comments.filter(c => !c.isInternal).length === 0) ? (
                <p className="text-xs text-slate-500 dark:text-slate-400 italic text-center py-4">No comments posted yet.</p>
              ) : (
                complaint.comments.filter(c => !c.isInternal).map((comm, index) => {
                  const isSenderSelf = String(comm.sender?._id || comm.sender) === String(req.user?.id);
                  return (
                    <div key={index} className={`flex flex-col max-w-[85%] ${isSenderSelf ? 'ml-auto items-end' : 'mr-auto items-start'}`}>
                      <div className="flex items-center gap-1.5 text-4xs text-slate-400 mb-1">
                        <span className="font-bold">{comm.sender?.fullName || 'Sender'}</span>
                        <span>•</span>
                        <span>{new Date(comm.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      </div>
                      <div className={`p-3 rounded-2xl text-xs ${
                        isSenderSelf 
                          ? 'bg-indigo-600 text-white rounded-tr-none' 
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-none'
                      }`}>
                        {comm.message}
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Input Form */}
            {complaint.status !== 'Closed' && (
              <form onSubmit={handleSendComment} className="flex gap-2 border-t border-slate-100 dark:border-slate-800/60 pt-4">
                <input
                  type="text"
                  placeholder="Ask a question or type a reply..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  className="flex-1 bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2 px-4 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <button
                  type="submit"
                  disabled={submittingComment || !newComment.trim()}
                  className="bg-indigo-650 hover:bg-indigo-500 text-white p-2.5 rounded-xl transition-all disabled:opacity-40 cursor-pointer"
                >
                  <HiOutlinePaperAirplane className="w-4 h-4 rotate-90" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Right column (Timeline & Resolution review) */}
        <div className="space-y-6">
          
          {/* Assigned Agent Card */}
          <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-3xs font-bold text-slate-400 uppercase tracking-widest">Assigned Specialist</h3>
            {complaint.assignedAgent ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 flex items-center justify-center font-bold text-md">
                  {complaint.assignedAgent.fullName.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-800 dark:text-white">{complaint.assignedAgent.fullName}</p>
                  <p className="text-4xs text-slate-400 uppercase tracking-widest">{complaint.assignedAgent.department || 'Support Desk'}</p>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2.5 text-xs text-slate-500 italic">
                <HiOutlineUser className="w-5 h-5 text-slate-400" />
                Awaiting Agent allocation...
              </div>
            )}
          </div>

          {/* Timeline Tracking */}
          <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
            <h3 className="text-3xs font-bold text-slate-400 uppercase tracking-widest">Live Timeline</h3>
            <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 pl-5 space-y-6 py-1.5">
              {complaint.timeline.map((node, idx) => (
                <div key={idx} className="relative">
                  {/* Bullet point indicator */}
                  <span className="absolute -left-[27px] mt-1 h-3.5 w-3.5 rounded-full border-2 border-white dark:border-slate-900 bg-indigo-500 ring-4 ring-indigo-500/10"></span>
                  <div className="text-xs space-y-0.5">
                    <p className="font-bold text-slate-800 dark:text-white uppercase tracking-wider text-2xs">{node.status}</p>
                    <p className="text-slate-500 dark:text-slate-400 text-3xs leading-relaxed">{node.message}</p>
                    <span className="inline-flex items-center gap-1 text-4xs text-slate-400 mt-1">
                      <HiOutlineClock className="w-3.5 h-3.5" />
                      {new Date(node.timestamp).toLocaleDateString()} at {new Date(node.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Resolution Review (If Resolved, show Feedback) */}
          {complaint.status === 'Resolved' && (
            <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4 border-indigo-500/30">
              <h3 className="text-xs font-bold text-slate-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <HiOutlineStar className="w-5 h-5 text-amber-500" /> Review Resolution
              </h3>
              <p className="text-3xs text-slate-500 leading-relaxed">
                The agent has marked this ticket as resolved. Please review and provide a rating to officially close the ticket.
              </p>

              {feedbackSuccess ? (
                <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-3 rounded-lg text-4xs font-semibold text-center flex items-center justify-center gap-2">
                  <HiOutlineCheckCircle className="w-4 h-4" /> Thank you for your feedback! Closing ticket...
                </div>
              ) : (
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  {/* Stars rating select */}
                  <div className="flex justify-center gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-slate-300 dark:text-slate-700 hover:scale-[1.1] transition-transform cursor-pointer"
                      >
                        <HiOutlineStar className={`w-8 h-8 ${
                          star <= (hoverRating || rating) ? 'text-amber-500 fill-amber-500' : 'text-slate-300 dark:text-slate-700'
                        }`} />
                      </button>
                    ))}
                  </div>

                  {/* Feedback text comments */}
                  <div className="space-y-1">
                    <textarea
                      placeholder="Add any final comments about your support experience (optional)"
                      value={feedbackComments}
                      onChange={(e) => setFeedbackComments(e.target.value)}
                      rows="3"
                      className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2 px-3 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submittingFeedback}
                    className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-2.5 rounded-xl transition-all shadow-md shadow-emerald-600/10 active:scale-[0.98] disabled:opacity-50 text-xs cursor-pointer"
                  >
                    Accept & Close Ticket
                  </button>
                </form>
              )}
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default ComplaintDetails;

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { 
  HiOutlineDocumentText, 
  HiOutlineTag, 
  HiOutlineExclamationTriangle,
  HiOutlinePaperClip,
  HiOutlineXMark,
  HiOutlineCheckCircle
} from 'react-icons/hi2';

export const RaiseComplaint = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    defaultValues: {
      title: '',
      description: '',
      category: 'General Support',
      priority: 'Medium'
    }
  });

  const handleFileChange = (e) => {
    if (e.target.files) {
      const selectedFiles = Array.from(e.target.files);
      // Validate file size limit (5MB)
      const validFiles = selectedFiles.filter(file => {
        if (file.size > 5 * 1024 * 1024) {
          alert(`File ${file.name} exceeds 5MB size limit.`);
          return false;
        }
        return true;
      });
      setFiles([...files, ...validFiles]);
    }
  };

  const removeFile = (index) => {
    setFiles(files.filter((_, idx) => idx !== index));
  };

  const onSubmit = async (data) => {
    setSubmitError('');
    setIsSubmitting(true);

    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('category', data.category);
    formData.append('priority', data.priority);

    files.forEach(file => {
      formData.append('attachments', file);
    });

    try {
      const res = await api.post('/complaints', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });

      if (res.data.success) {
        setSubmitSuccess(true);
        setFiles([]);
        reset();
        setTimeout(() => {
          navigate('/customer/complaints');
        }, 1500);
      }
    } catch (err) {
      setSubmitError(err.response?.data?.error || 'Failed to submit complaint');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Raise a Customer Complaint</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Raise a support ticket, upload evidence/logs, and connect with a dedicated agent.</p>
      </div>

      {submitSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl flex items-center gap-3 text-sm font-semibold">
          <HiOutlineCheckCircle className="w-5 h-5 flex-shrink-0" />
          Complaint filed successfully! Redirecting to ticket list...
        </div>
      )}

      {submitError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 p-4 rounded-xl flex items-center gap-3 text-sm font-semibold">
          <HiOutlineExclamationTriangle className="w-5 h-5 flex-shrink-0" />
          {submitError}
        </div>
      )}

      {/* Form Container */}
      <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl shadow-xl p-6 md:p-8">
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Complaint Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Complaint Summary / Title</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                <HiOutlineDocumentText className="w-5 h-5" />
              </span>
              <input
                type="text"
                placeholder="Briefly state the issue (e.g., Charged twice for month July)"
                className={`w-full bg-slate-50/50 border rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                  errors.title ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                }`}
                {...register('title', { required: 'Please enter a ticket summary' })}
              />
            </div>
            {errors.title && <p className="text-red-500 dark:text-red-400 text-2xs font-semibold">{errors.title.message}</p>}
          </div>

          {/* Grid Category/Priority */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Category */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Category</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                  <HiOutlineTag className="w-5 h-5" />
                </span>
                <select
                  className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  {...register('category')}
                >
                  <option value="Billing">Billing Support</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="Account Management">Account Management</option>
                  <option value="General Support">General Support</option>
                </select>
              </div>
            </div>

            {/* Priority */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Severity / Priority</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                  <HiOutlineExclamationTriangle className="w-5 h-5" />
                </span>
                <select
                  className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  {...register('priority')}
                >
                  <option value="Low">Low - Minor Issue</option>
                  <option value="Medium">Medium - Regular Support Needed</option>
                  <option value="High">High - Disrupts Workflow</option>
                  <option value="Critical">Critical - Urgent Downtime</option>
                </select>
              </div>
            </div>

          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Detailed Description</label>
            <textarea
              rows="5"
              placeholder="Explain the issue thoroughly, mentioning any error codes, steps to reproduce, or timeline."
              className={`w-full bg-slate-50/50 border rounded-xl py-3 px-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                errors.description ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
              }`}
              {...register('description', { required: 'Please enter a description of the complaint' })}
            />
            {errors.description && <p className="text-red-500 dark:text-red-400 text-2xs font-semibold">{errors.description.message}</p>}
          </div>

          {/* File Attachments Dropzone */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Upload Attachments (Max 5MB per file)</label>
            <div className="border-2 border-dashed border-slate-200 dark:border-slate-800 hover:border-indigo-500/50 rounded-xl p-6 transition-all flex flex-col items-center justify-center text-center cursor-pointer relative bg-slate-50/20 dark:bg-slate-950/20">
              <input
                type="file"
                multiple
                onChange={handleFileChange}
                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx,.zip"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <HiOutlinePaperClip className="w-8 h-8 text-slate-400 mb-2" />
              <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Drag files here or click to upload</p>
              <p className="text-3xs text-slate-400 mt-1">Allowed formats: PNG, JPG, PDF, DOC, ZIP</p>
            </div>

            {/* List selected files */}
            {files.length > 0 && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {files.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-100 dark:bg-slate-800 px-3 py-2 rounded-lg text-xs">
                    <span className="truncate font-semibold text-slate-700 dark:text-slate-300 max-w-[80%]">{file.name}</span>
                    <button 
                      type="button" 
                      onClick={() => removeFile(idx)} 
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <HiOutlineXMark className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center text-sm cursor-pointer"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Submit Complaint'
            )}
          </button>

        </form>

      </div>

    </div>
  );
};

export default RaiseComplaint;

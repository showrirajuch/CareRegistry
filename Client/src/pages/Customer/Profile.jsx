import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../services/api';
import useAuth from '../../hooks/useAuth';
import { 
  HiOutlineUser, 
  HiOutlineEnvelope, 
  HiOutlinePhone,
  HiOutlineHome,
  HiOutlineCheckCircle,
  HiOutlineExclamationTriangle
} from 'react-icons/hi2';

export const CustomerProfile = () => {
  const { user, updateLocalUser } = useAuth();
  const [loading, setLoading] = useState(true);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');
  
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      address: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
      communicationPreference: 'Email'
    }
  });

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/customers/profile');
        if (res.data.success) {
          const u = res.data.user;
          setValue('fullName', u.fullName);
          setValue('email', u.email);
          setValue('phone', u.phone);
          setValue('address', u.profile?.address || '');
          setValue('city', u.profile?.city || '');
          setValue('state', u.profile?.state || '');
          setValue('country', u.profile?.country || '');
          setValue('pincode', u.profile?.pincode || '');
          setValue('communicationPreference', u.profile?.communicationPreference || 'Email');
        }
      } catch (err) {
        setSubmitError('Failed to fetch profile settings.');
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [setValue]);

  const onSubmit = async (data) => {
    setSubmitSuccess(false);
    setSubmitError('');
    try {
      const res = await api.put('/customers/profile', data);
      if (res.data.success) {
        setSubmitSuccess(true);
        // Sync local storage state
        updateLocalUser({
          address: data.address,
          city: data.city,
          state: data.state,
          country: data.country,
          pincode: data.pincode,
          communicationPreference: data.communicationPreference
        });
      }
    } catch (err) {
      setSubmitError(err.response?.data?.error || 'Failed to update profile settings.');
    }
  };

  if (loading) {
    return (
      <div className="flex h-96 flex-col items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent"></div>
        <p className="mt-3 text-xs text-slate-400">Loading profile settings...</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="space-y-1">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Profile Settings</h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">Update your support correspondence details and communication preferences.</p>
      </div>

      {submitSuccess && (
        <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-xl flex items-center gap-3 text-sm font-semibold">
          <HiOutlineCheckCircle className="w-5 h-5 flex-shrink-0" />
          Settings updated successfully!
        </div>
      )}

      {submitError && (
        <div className="bg-red-500/10 border border-red-500/20 text-red-650 p-4 rounded-xl flex items-center gap-3 text-sm font-semibold">
          <HiOutlineExclamationTriangle className="w-5 h-5 flex-shrink-0" />
          {submitError}
        </div>
      )}

      <div className="bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 rounded-2xl shadow-xl p-6 md:p-8">
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Main Account details (Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left side (Account Details) */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Account Profile</h3>
              
              {/* Full Name */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Full Name</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-505">
                    <HiOutlineUser className="w-5 h-5" />
                  </span>
                  <input
                    type="text"
                    className={`w-full bg-slate-50/50 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.fullName ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    {...register('fullName', { required: 'Please enter your full name' })}
                  />
                </div>
                {errors.fullName && <p className="text-red-500 dark:text-red-400 text-2xs font-semibold">{errors.fullName.message}</p>}
              </div>

              {/* Email (Readonly) */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-wider">Email Address (Primary Login)</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                    <HiOutlineEnvelope className="w-5 h-5" />
                  </span>
                  <input
                    type="email"
                    disabled
                    className="w-full bg-slate-100 border border-slate-200 dark:bg-slate-950/40 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-500 cursor-not-allowed"
                    {...register('email')}
                  />
                </div>
              </div>

              {/* Phone */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Phone Number</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-505">
                    <HiOutlinePhone className="w-5 h-5" />
                  </span>
                  <input
                    type="tel"
                    className={`w-full bg-slate-50/50 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                      errors.phone ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                    }`}
                    {...register('phone', { required: 'Please enter your phone number' })}
                  />
                </div>
                {errors.phone && <p className="text-red-500 dark:text-red-400 text-2xs font-semibold">{errors.phone.message}</p>}
              </div>

              {/* Communication Preference */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Preferred Support Updates Channel</label>
                <select
                  className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  {...register('communicationPreference')}
                >
                  <option value="Email">Email Notifications</option>
                  <option value="SMS">SMS Notifications</option>
                  <option value="Phone">Phone Calls</option>
                  <option value="None">Mute Alerts</option>
                </select>
              </div>

            </div>

            {/* Right side (Address Details) */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold text-slate-450 dark:text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800 pb-2">Billing / Service Address</h3>

              {/* Address */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Street Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                    <HiOutlineHome className="w-5 h-5" />
                  </span>
                  <input
                    type="text"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-955/50 dark:border-slate-800 rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register('address')}
                  />
                </div>
              </div>

              {/* Grid 2x2 for Address Details */}
              <div className="grid grid-cols-2 gap-4">
                
                {/* City */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">City</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-955/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register('city')}
                  />
                </div>

                {/* State */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">State</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-955/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register('state')}
                  />
                </div>

                {/* Country */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Country</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-955/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register('country')}
                  />
                </div>

                {/* ZIP */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">ZIP / Postal Code</label>
                  <input
                    type="text"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-955/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    {...register('pincode')}
                  />
                </div>

              </div>

            </div>

          </div>

          {/* Submit controls */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-6 text-right">
            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-indigo-650 hover:bg-indigo-500 text-white font-semibold text-xs px-6 py-3 rounded-xl transition-all shadow-md shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? 'Saving settings...' : 'Save Settings'}
            </button>
          </div>

        </form>

      </div>

    </div>
  );
};

export default CustomerProfile;

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import useAuth from '../../hooks/useAuth';
import { 
  HiOutlineUser, 
  HiOutlineEnvelope, 
  HiOutlinePhone, 
  HiOutlineLockClosed,
  HiOutlineEye,
  HiOutlineEyeSlash
} from 'react-icons/hi2';

export const Register = () => {
  const { register: signup } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors }
  } = useForm({
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      password: '',
      role: 'Customer',
      address: '',
      city: '',
      state: '',
      country: '',
      pincode: '',
      department: 'General Support',
      specialization: 'General Inquiry',
      experience: 0,
      designation: 'System Administrator'
    }
  });

  const selectedRole = watch('role');

  const onSubmit = async (data) => {
    setApiError('');
    setIsSubmitting(true);

    const payload = {
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      password: data.password,
      role: data.role
    };

    if (data.role === 'Customer') {
      payload.address = data.address;
      payload.city = data.city;
      payload.state = data.state;
      payload.country = data.country;
      payload.pincode = data.pincode;
    } else if (data.role === 'Agent') {
      payload.department = data.department;
      payload.specialization = data.specialization;
      payload.experience = Number(data.experience);
    } else if (data.role === 'Admin') {
      payload.designation = data.designation;
    }

    const result = await signup(payload);
    setIsSubmitting(false);

    if (result.success) {
      if (data.role === 'Admin') {
        navigate('/admin');
      } else if (data.role === 'Agent') {
        navigate('/agent');
      } else {
        navigate('/customer');
      }
    } else {
      setApiError(result.error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 flex items-center justify-center p-6 relative overflow-hidden select-none transition-colors duration-250">
      
      {/* Decorative Glow */}
      <div className="absolute w-[450px] h-[450px] rounded-full bg-purple-600/10 blur-[120px] pointer-events-none"></div>

      <div className="w-full max-w-2xl bg-white border border-slate-200 dark:bg-slate-900 dark:border-slate-800 p-8 rounded-2xl shadow-2xl relative z-10 space-y-6 animate-fade-in">
        
        {/* Title */}
        <div className="text-center space-y-2">
          <Link to="/" className="text-2xl font-black bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
            CareRegistry
          </Link>
          <p className="text-sm text-slate-500 dark:text-slate-400">Create your secure user account</p>
        </div>

        {apiError && (
          <div className="bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 p-3 rounded-lg text-xs font-semibold text-center">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Main Account details (Grid) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Full Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Full Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                  <HiOutlineUser className="w-5 h-5" />
                </span>
                <input
                  type="text"
                  placeholder="John Doe"
                  className={`w-full bg-slate-50/50 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                    errors.fullName ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                  {...register('fullName', { required: 'Full name is required' })}
                />
              </div>
              {errors.fullName && <p className="text-red-500 dark:text-red-400 text-2xs font-medium">{errors.fullName.message}</p>}
            </div>

            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Email Address</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                  <HiOutlineEnvelope className="w-5 h-5" />
                </span>
                <input
                  type="email"
                  placeholder="john@example.com"
                  className={`w-full bg-slate-50/50 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                    errors.email ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                  {...register('email', {
                    required: 'Email address is required',
                    pattern: {
                      value: /^\S+@\S+$/i,
                      message: 'Please enter a valid email'
                    }
                  })}
                />
              </div>
              {errors.email && <p className="text-red-500 dark:text-red-400 text-2xs font-medium">{errors.email.message}</p>}
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Phone Number</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                  <HiOutlinePhone className="w-5 h-5" />
                </span>
                <input
                  type="tel"
                  placeholder="+1 (555) 000-0000"
                  className={`w-full bg-slate-50/50 border rounded-xl py-2.5 pl-10 pr-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                    errors.phone ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                  {...register('phone', { required: 'Phone number is required' })}
                />
              </div>
              {errors.phone && <p className="text-red-500 dark:text-red-400 text-2xs font-medium">{errors.phone.message}</p>}
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400 dark:text-slate-500">
                  <HiOutlineLockClosed className="w-5 h-5" />
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className={`w-full bg-slate-50/50 border rounded-xl py-2.5 pl-10 pr-10 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all ${
                    errors.password ? 'border-red-500/50 focus:ring-red-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                  {...register('password', {
                    required: 'Password is required',
                    minLength: {
                      value: 6,
                      message: 'Password must be at least 6 characters'
                    }
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600 dark:text-slate-500 dark:hover:text-slate-300 cursor-pointer"
                >
                  {showPassword ? <HiOutlineEyeSlash className="w-5 h-5" /> : <HiOutlineEye className="w-5 h-5" />}
                </button>
              </div>
              {errors.password && <p className="text-red-500 dark:text-red-400 text-2xs font-medium">{errors.password.message}</p>}
            </div>

          </div>

          {/* Role Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Select Account Role</label>
            <div className="grid grid-cols-3 gap-3">
              {['Customer', 'Agent', 'Admin'].map((role) => (
                <label
                  key={role}
                  className={`border rounded-xl p-3 flex flex-col items-center justify-center cursor-pointer transition-all ${
                    selectedRole === role
                      ? 'border-indigo-500 bg-indigo-500/5 dark:bg-indigo-500/5 text-indigo-600 dark:text-white ring-2 ring-indigo-500/30'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/20 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-700 hover:bg-slate-50/40 dark:hover:bg-slate-950/40'
                  }`}
                >
                  <input
                    type="radio"
                    value={role}
                    className="sr-only"
                    {...register('role')}
                  />
                  <span className="text-sm font-semibold">{role}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Role Specific Fields */}
          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
            
            {/* Customer fields */}
            {selectedRole === 'Customer' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5 md:col-span-2">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Street Address</label>
                  <input
                    type="text"
                    placeholder="123 Main St"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('address')}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">City</label>
                  <input
                    type="text"
                    placeholder="New York"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('city')}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">State / Province</label>
                  <input
                    type="text"
                    placeholder="NY"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('state')}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Country</label>
                  <input
                    type="text"
                    placeholder="United States"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('country')}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">ZIP / Postal Code</label>
                  <input
                    type="text"
                    placeholder="10001"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('pincode')}
                  />
                </div>
              </div>
            )}

            {/* Agent fields */}
            {selectedRole === 'Agent' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Department</label>
                  <select
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('department')}
                  >
                    <option value="Billing Support">Billing Support</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Account Management">Account Management</option>
                    <option value="General Support">General Support</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Specialization</label>
                  <input
                    type="text"
                    placeholder="e.g., Cloud Servers, Refunds"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('specialization')}
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Experience (Years)</label>
                  <input
                    type="number"
                    min="0"
                    className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                    {...register('experience')}
                  />
                </div>
              </div>
            )}

            {/* Admin fields */}
            {selectedRole === 'Admin' && (
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Admin Designation</label>
                <input
                  type="text"
                  placeholder="e.g., General Manager, Executive Auditor"
                  className="w-full bg-slate-50/50 border border-slate-200 dark:bg-slate-950/50 dark:border-slate-800 rounded-xl py-2.5 px-4 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all"
                  {...register('designation')}
                />
              </div>
            )}

          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-indigo-600/20 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center text-sm cursor-pointer"
          >
            {isSubmitting ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Create Account'
            )}
          </button>
        </form>

        {/* Login redirect */}
        <div className="text-center pt-2">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-indigo-600 dark:text-indigo-400 hover:underline font-semibold transition-all">
              Sign in
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Register;

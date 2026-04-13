import React, { useState } from 'react';
import { User, Mail, Phone, Lock, CheckCircle2, ArrowRight } from 'lucide-react';
import InputField from '../components/Form/InputField';

const FormPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    password: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        return value.trim() ? '' : 'Full Name is required';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!value) return 'Email is required';
        return emailRegex.test(value) ? '' : 'Invalid email format';
      case 'phone':
        return value.trim() ? '' : 'Phone Number is required';
      case 'password':
        if (!value) return 'Password is required';
        return value.length >= 6 ? '' : 'Password must be at least 6 characters';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach((key) => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-80px)] flex items-center justify-center p-4 sm:p-6 bg-brand-50">
        <div className="max-w-md w-full bg-white p-8 sm:p-10 rounded-xl border border-brand-200 shadow-sm text-center space-y-5 sm:space-y-6">
          <div className="flex justify-center">
            <div className="p-3 sm:p-4 bg-green-50 text-green-600 rounded-full border border-green-100">
              <CheckCircle2 size={32} className="sm:w-12 sm:h-12" />
            </div>
          </div>
          <div className="space-y-1 sm:space-y-2">
            <h2 className="text-xl sm:text-2xl font-black text-brand-950 uppercase tracking-tight">Access Granted</h2>
            <p className="text-[11px] sm:text-sm text-brand-500 font-medium leading-relaxed">Identity verified. Welcome back to Dealers Auto Center, <span className="font-extrabold text-brand-950 underline decoration-accent-500/30 underline-offset-2">{formData.fullName}</span>.</p>
          </div>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full py-3.5 sm:py-4 bg-brand-950 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-lg hover:bg-brand-800 transition-colors"
          >
            Dashboard Portal <ArrowRight size={14} className="ml-2 inline" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-64px)] sm:min-h-[calc(100vh-80px)] grid grid-cols-1 lg:grid-cols-2 bg-white lg:bg-brand-950">
      <div className="flex items-center justify-center p-6 sm:p-12 lg:p-16 bg-white overflow-y-auto">
        <div className="max-w-md w-full space-y-6 sm:space-y-8">
          <div className="space-y-1.5 sm:space-y-2">
            <h1 className="text-2xl sm:text-3xl font-black text-brand-950 uppercase tracking-tight">Account Login</h1>
            <p className="text-[11px] sm:text-sm font-bold text-brand-400 uppercase tracking-wide">Enter credentials to establish connection.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
            <InputField label="Identity Name" name="fullName" icon={User} placeholder="Full Name" value={formData.fullName} onChange={handleChange} error={errors.fullName} required />
            <InputField label="Email Address" name="email" type="email" icon={Mail} placeholder="name@protocol.com" value={formData.email} onChange={handleChange} error={errors.email} required />
            <InputField label="Network Phone" name="phone" type="tel" icon={Phone} placeholder="+1 (000) 000-0000" value={formData.phone} onChange={handleChange} error={errors.phone} required />
            <InputField label="Access Secret" name="password" type="password" icon={Lock} placeholder="6+ characters" value={formData.password} onChange={handleChange} error={errors.password} required />

            <div className="pt-2 sm:pt-4">
              <button type="submit" disabled={isSubmitting} className="w-full py-3.5 sm:py-4 bg-brand-950 hover:bg-brand-800 text-white text-[10px] sm:text-xs font-black uppercase tracking-widest rounded-lg transition-all disabled:opacity-50 shadow-lg shadow-brand-950/10">
                {isSubmitting ? <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mx-auto" /> : 'Establish Connection'}
              </button>
            </div>
          </form>

          <p className="text-center text-[10px] font-black text-brand-400 uppercase tracking-widest">
            New Entity? <button className="text-accent-600 hover:text-accent-700 ml-1 underline decoration-accent-600/30 underline-offset-4 transition-colors">Generate Account</button>
          </p>
        </div>
      </div>

      <div className="hidden lg:block relative overflow-hidden">
        <img src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=2070" alt="Luxury Car" className="absolute inset-0 w-full h-full object-cover grayscale-[0.3] opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent to-brand-950" />
        <div className="absolute bottom-12 left-12 right-12 z-10">
          <div className="max-w-md space-y-4">
            <div className="inline-block px-3 py-1 bg-accent-600 text-white text-[10px] font-black uppercase tracking-widest rounded">
              Verified Marketplace
            </div>
            <h2 className="text-4xl font-black text-white leading-tight uppercase tracking-tighter italic">
              Elite Engineering. <br />
              Unrivaled Performance.
            </h2>
            <div className="flex items-center gap-4 text-brand-400">
              <div className="px-4 py-2 border border-brand-800 rounded bg-brand-950/50 backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-500">Fleet Units</p>
                <p className="text-xl font-bold text-white uppercase tracking-tight">84 Units</p>
              </div>
              <div className="px-4 py-2 border border-brand-800 rounded bg-brand-950/50 backdrop-blur-sm">
                <p className="text-[10px] font-black uppercase tracking-widest text-brand-500">Network Hubs</p>
                <p className="text-xl font-bold text-white uppercase tracking-tight">12 Nodes</p>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute inset-0 bg-grid opacity-20 pointer-events-none" />
      </div>
    </div>
  );
};

export default FormPage;

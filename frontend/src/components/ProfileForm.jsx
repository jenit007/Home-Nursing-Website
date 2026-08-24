import React, { useState } from 'react';
import { User, Phone, Mail, Globe, MapPin, ShieldAlert, Check, X } from 'lucide-react';

const ProfileForm = ({ initialData, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    mobile: initialData?.mobile || '',
    email: initialData?.email || '',
    nationality: initialData?.nationality || '',
    language: initialData?.language || '',
    address: initialData?.address || '',
    area: initialData?.area || '',
    emergencyContact: initialData?.emergencyContact || '',
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required';
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile Number is required';
    }

    if (formData.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email.trim())) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    if (!formData.emergencyContact.trim()) {
      newErrors.emergencyContact = 'Emergency contact information is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSave(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 md:p-8">
        <h3 className="text-base font-bold text-slate-800 tracking-tight mb-6 pb-2 border-b border-slate-100 flex items-center space-x-2">
          <User className="h-5 w-5 text-teal-600" />
          <span>Edit Profile Information</span>
        </h3>

        {/* Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Full Name */}
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Full Name *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <User className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25 ${
                  errors.name
                    ? 'border-red-300 focus:border-red-500 bg-red-50/20'
                    : 'border-slate-200 focus:border-teal-500 bg-slate-50/25'
                }`}
                placeholder="Enter your full name"
              />
            </div>
            {errors.name && <p className="text-[11px] font-bold text-red-600 mt-1">{errors.name}</p>}
          </div>

          {/* Mobile Number */}
          <div className="space-y-1.5">
            <label htmlFor="mobile" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Mobile Number *
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Phone className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                id="mobile"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25 ${
                  errors.mobile
                    ? 'border-red-300 focus:border-red-500 bg-red-50/20'
                    : 'border-slate-200 focus:border-teal-500 bg-slate-50/25'
                }`}
                placeholder="+973 3900 0000"
              />
            </div>
            {errors.mobile && <p className="text-[11px] font-bold text-red-600 mt-1">{errors.mobile}</p>}
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Mail className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25 ${
                  errors.email
                    ? 'border-red-300 focus:border-red-500 bg-red-50/20'
                    : 'border-slate-200 focus:border-teal-500 bg-slate-50/25'
                }`}
                placeholder="username@example.com"
              />
            </div>
            {errors.email && <p className="text-[11px] font-bold text-red-600 mt-1">{errors.email}</p>}
          </div>

          {/* Preferred Language */}
          <div className="space-y-1.5">
            <label htmlFor="language" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Preferred Language
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Globe className="h-4.5 w-4.5" />
              </div>
              <select
                id="language"
                name="language"
                value={formData.language}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 bg-slate-50/25 text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25 appearance-none cursor-pointer"
              >
                <option value="English">English</option>
                <option value="Arabic">Arabic</option>
                <option value="Hindi">Hindi</option>
                <option value="Tagalog">Tagalog</option>
              </select>
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <Globe className="h-4 w-4 pointer-events-none opacity-0" /> {/* Spacer */}
              </div>
            </div>
          </div>

          {/* Nationality */}
          <div className="space-y-1.5">
            <label htmlFor="nationality" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Nationality
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <Globe className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                id="nationality"
                name="nationality"
                value={formData.nationality}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 bg-slate-50/25 text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25"
                placeholder="Bahraini"
              />
            </div>
          </div>

          {/* Governorate & Area */}
          <div className="space-y-1.5">
            <label htmlFor="area" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Governorate & Area
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                id="area"
                name="area"
                value={formData.area}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 bg-slate-50/25 text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25"
                placeholder="Manama / Capital Governorate"
              />
            </div>
          </div>

          {/* Home Address */}
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="address" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Home Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 pt-3.5 flex items-start pointer-events-none text-slate-400">
                <MapPin className="h-4.5 w-4.5" />
              </div>
              <textarea
                id="address"
                name="address"
                rows="2"
                value={formData.address}
                onChange={handleChange}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 bg-slate-50/25 text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-teal-500/25 resize-none"
                placeholder="Flat 12, Building 34, Road 56"
              />
            </div>
          </div>

          {/* Emergency Contact */}
          <div className="space-y-1.5 md:col-span-2 border-t border-slate-100 pt-6">
            <label htmlFor="emergencyContact" className="text-xs font-bold text-rose-700 uppercase tracking-wider block flex items-center space-x-1">
              <ShieldAlert className="h-4 w-4" />
              <span>Emergency Contact Person Name & Relationship *</span>
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-rose-500">
                <ShieldAlert className="h-4.5 w-4.5" />
              </div>
              <input
                type="text"
                id="emergencyContact"
                name="emergencyContact"
                value={formData.emergencyContact}
                onChange={handleChange}
                className={`w-full pl-10 pr-4 py-2.5 rounded-xl border text-sm font-semibold transition-all outline-hidden focus:ring-2 focus:ring-rose-500/25 ${
                  errors.emergencyContact
                    ? 'border-red-300 focus:border-red-500 bg-red-50/20'
                    : 'border-slate-200 focus:border-rose-500 bg-slate-50/25'
                }`}
                placeholder="Name - Relationship (e.g. Ali - Brother)"
              />
            </div>
            {errors.emergencyContact && <p className="text-[11px] font-bold text-red-600 mt-1">{errors.emergencyContact}</p>}
          </div>

        </div>
      </div>

      {/* Button Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-5 py-2.5 border border-slate-200 hover:bg-slate-50 active:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-3xs cursor-pointer"
        >
          <X className="h-4 w-4" />
          <span>Cancel</span>
        </button>
        <button
          type="submit"
          className="w-full sm:w-auto inline-flex items-center justify-center space-x-2 px-6 py-2.5 border border-transparent rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 transition-all shadow-xs cursor-pointer"
        >
          <Check className="h-4 w-4 stroke-[3]" />
          <span>Save Changes</span>
        </button>
      </div>
    </form>
  );
};

export default ProfileForm;

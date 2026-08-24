import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Heart, User, Mail, Phone, Lock, Globe, MapPin, ShieldAlert, AlertCircle } from 'lucide-react';

const Register = () => {
  const { registerUser } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
    nationality: 'Bahraini',
    language: 'English',
    address: '',
    area: '',
    emergencyContact: ''
  });

  const [error, setError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Field Validations
    if (!formData.name.trim()) return setError('Full Name is required.');
    if (!formData.mobile.trim()) return setError('Mobile Number is required.');
    if (!formData.email.trim()) return setError('Email Address is required.');
    if (!formData.password) return setError('Password is required.');
    if (formData.password.length < 6) return setError('Password must be at least 6 characters.');
    if (formData.password !== formData.confirmPassword) {
      return setError('Passwords do not match. Please verify.');
    }
    if (!formData.address.trim()) return setError('Address is required.');
    if (!formData.area) return setError('Please select an Area/Governorate.');
    if (!formData.emergencyContact.trim()) return setError('Emergency Contact is required.');

    // Save in state/local storage
    registerUser({
      name: formData.name.trim(),
      mobile: formData.mobile.trim(),
      email: formData.email.trim(),
      password: formData.password,
      nationality: formData.nationality,
      language: formData.language,
      address: formData.address.trim(),
      area: formData.area,
      emergencyContact: formData.emergencyContact.trim()
    });

    // Save success message in session storage to display on Login screen
    sessionStorage.setItem('registerSuccessMsg', 'Account created successfully. Please log in to continue.');
    
    // Redirect to login page
    navigate('/login');
  };

  const bahrainAreas = [
    'Capital Governorate (Manama, Juffair, Seef, Gudaibiya)',
    'Muharraq Governorate (Muharraq, Hidd, Arad, Busaiteen, Amwaj)',
    'Northern Governorate (Saar, Budaiya, Hamad Town, Janabiya, A\'ali)',
    'Southern Governorate (Riffa, Isa Town, Zallaq, Askar)'
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-10 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-2xl text-center">
        {/* Logo and Brand */}
        <div className="inline-flex items-center justify-center space-x-2 bg-white px-5 py-2.5 rounded-full shadow-xs border border-slate-100 mb-4">
          <div className="bg-teal-600 p-1.5 rounded-lg text-white">
            <Heart className="h-5 w-5 fill-white/20" />
          </div>
          <span className="font-bold text-xl text-slate-800 tracking-tight">CareBahrain</span>
        </div>
        
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          Create Patient Account
        </h2>
        <p className="mt-1.5 text-sm text-slate-500 max-w-md mx-auto">
          Sign up to arrange professional home nursing care visits.
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-2xl">
        <div className="bg-white py-8 px-6 shadow-xl shadow-slate-100/50 rounded-2xl border border-slate-100/80 sm:px-10">
          
          {error && (
            <div className="mb-6 bg-rose-50 border-l-4 border-rose-500 p-4 rounded-r-xl">
              <div className="flex">
                <div className="shrink-0">
                  <AlertCircle className="h-5 w-5 text-rose-600" aria-hidden="true" />
                </div>
                <div className="ml-3">
                  <p className="text-xs font-semibold text-rose-800">
                    {error}
                  </p>
                </div>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            
            {/* Section: Credentials */}
            <div className="border-b border-slate-100 pb-5">
              <h3 className="text-sm font-bold text-teal-700 uppercase tracking-wider mb-4">Account Credentials</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="e.g. user@domain.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="mobile" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <input
                      id="mobile"
                      name="mobile"
                      type="tel"
                      required
                      placeholder="e.g. +973 3900 0000"
                      value={formData.mobile}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="password" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <input
                      id="password"
                      name="password"
                      type="password"
                      required
                      placeholder="Min 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="confirmPassword" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      required
                      placeholder="Repeat password"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Personal Info */}
            <div className="border-b border-slate-100 pb-5">
              <h3 className="text-sm font-bold text-teal-700 uppercase tracking-wider mb-4">Personal Details</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Full Name (As in CPR) <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="e.g. Fatema Al-Hashimi"
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="nationality" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Nationality
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Globe className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <select
                      id="nationality"
                      name="nationality"
                      value={formData.nationality}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    >
                      <option value="Bahraini">Bahraini</option>
                      <option value="Saudi">Saudi</option>
                      <option value="Emirati">Emirati</option>
                      <option value="Kuwaiti">Kuwaiti</option>
                      <option value="Omani">Omani</option>
                      <option value="Qatari">Qatari</option>
                      <option value="Indian">Indian</option>
                      <option value="Filipino">Filipino</option>
                      <option value="British">British</option>
                      <option value="American">American</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="language" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Preferred Language
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Globe className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <select
                      id="language"
                      name="language"
                      value={formData.language}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    >
                      <option value="English">English</option>
                      <option value="Arabic">Arabic</option>
                      <option value="Both">Both (Arabic & English)</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Section: Location & Emergency */}
            <div>
              <h3 className="text-sm font-bold text-teal-700 uppercase tracking-wider mb-4">Location & Emergency Contact</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                <div className="md:col-span-2">
                  <label htmlFor="area" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Area / Governorate <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <select
                      id="area"
                      name="area"
                      required
                      value={formData.area}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    >
                      <option value="">-- Select Area --</option>
                      {bahrainAreas.map((areaOpt) => (
                        <option key={areaOpt} value={areaOpt}>
                          {areaOpt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="address" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Full Address (Flat/Villa, Building, Road, Block) <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 pt-2.5 flex items-start pointer-events-none">
                      <MapPin className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <textarea
                      id="address"
                      name="address"
                      rows="2"
                      required
                      placeholder="e.g. Villa 123, Road 456, Block 789"
                      value={formData.address}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50 resize-none"
                    />
                  </div>
                </div>

                <div className="md:col-span-2">
                  <label htmlFor="emergencyContact" className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Emergency Contact Name & Mobile <span className="text-red-500">*</span>
                  </label>
                  <div className="mt-1 relative rounded-md shadow-xs">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <ShieldAlert className="h-4.5 w-4.5 text-slate-400" />
                    </div>
                    <input
                      id="emergencyContact"
                      name="emergencyContact"
                      type="text"
                      required
                      placeholder="e.g. Ali Al-Hashimi (Spouse) - +973 3999 9999"
                      value={formData.emergencyContact}
                      onChange={handleChange}
                      className="block w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500 focus:border-teal-500 text-sm transition-all bg-slate-50/50 hover:bg-slate-50"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div className="pt-4 flex flex-col md:flex-row gap-3">
              <button
                type="submit"
                className="w-full md:flex-1 py-3 px-4 border border-transparent rounded-xl text-sm font-bold text-white bg-teal-600 hover:bg-teal-700 focus:outline-hidden focus:ring-2 focus:ring-offset-2 focus:ring-teal-500 transition-all shadow-md shadow-teal-600/10 cursor-pointer text-center"
              >
                Create Account
              </button>
              
              <Link
                to="/login"
                className="w-full md:w-44 py-3 px-4 border border-slate-200 rounded-xl text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 transition-colors text-center"
              >
                Back to Login
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;

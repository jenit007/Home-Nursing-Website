import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Phone, Mail, Globe, MapPin, ShieldAlert, Edit2, Key, Info, CheckCircle2 } from 'lucide-react';
import ProfileHeader from '../../components/ProfileHeader';
import ProfileForm from '../../components/ProfileForm';

const UserProfile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  const handleSave = (updatedData) => {
    // Save to localStorage and update context
    updateUser(updatedData);
    setIsEditing(false);
    
    // Show success message
    setSuccessMessage('Profile updated successfully.');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Success Notification */}
      {successMessage && (
        <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start space-x-3 text-xs font-semibold text-emerald-800 animate-in fade-in duration-200">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      {/* Profile Welcome Header */}
      <ProfileHeader user={user} />

      {/* Main View/Edit Section */}
      {!isEditing ? (
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 md:p-8">
            
            {/* Title with Edit button */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-base font-bold text-slate-800 tracking-tight flex items-center space-x-2">
                <Info className="h-5 w-5 text-teal-600" />
                <span>My Profile</span>
              </h3>
              <button
                onClick={() => setIsEditing(true)}
                className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all shadow-3xs cursor-pointer"
              >
                <Edit2 className="h-3.5 w-3.5 text-slate-500" />
                <span>Edit Profile</span>
              </button>
            </div>

            {/* Read-Only Details Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Full Name */}
              <div className="flex items-start space-x-3 text-sm">
                <div className="bg-slate-50 text-slate-400 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <Edit2 className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Full Name</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.name || 'N/A'}</p>
                </div>
              </div>

              {/* Mobile Number */}
              <div className="flex items-start space-x-3 text-sm">
                <div className="bg-slate-50 text-slate-500 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <Phone className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Mobile Number</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.mobile || 'N/A'}</p>
                </div>
              </div>

              {/* Email Address */}
              <div className="flex items-start space-x-3 text-sm">
                <div className="bg-slate-50 text-slate-500 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <Mail className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email Address</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.email || 'N/A'}</p>
                </div>
              </div>

              {/* Preferred Language */}
              <div className="flex items-start space-x-3 text-sm">
                <div className="bg-slate-50 text-slate-500 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <Globe className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Preferred Language</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.language || 'English'}</p>
                </div>
              </div>

              {/* Nationality */}
              <div className="flex items-start space-x-3 text-sm">
                <div className="bg-slate-50 text-slate-500 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <Globe className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Nationality</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.nationality || 'Bahraini'}</p>
                </div>
              </div>

              {/* Governorate & Area */}
              <div className="flex items-start space-x-3 text-sm">
                <div className="bg-slate-50 text-slate-500 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Governorate & Area</p>
                  <p className="font-bold text-slate-800 mt-0.5">{user?.area || 'Manama / Capital Governorate'}</p>
                </div>
              </div>

              {/* Home Address */}
              <div className="flex items-start space-x-3 text-sm md:col-span-2 border-t border-slate-100 pt-5">
                <div className="bg-slate-50 text-slate-500 p-2 rounded-xl border border-slate-200/50 mt-0.5">
                  <MapPin className="h-4.5 w-4.5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Home Address</p>
                  <p className="font-bold text-slate-800 mt-1 leading-relaxed">{user?.address || 'Flat 12, Building 34, Road 56'}</p>
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="flex items-start space-x-3 text-sm md:col-span-2 border-t border-slate-100 pt-5">
                <div className="bg-rose-50/50 text-rose-500 p-2 rounded-xl border border-rose-100 mt-0.5">
                  <ShieldAlert className="h-4.5 w-4.5" />
                </div>
                <div className="flex-1">
                  <p className="text-xs text-rose-700 font-bold uppercase tracking-wider">Emergency Contact Person</p>
                  <div className="bg-rose-50/50 p-4 rounded-xl border border-rose-100/50 mt-2">
                    <p className="font-bold text-rose-900">{user?.emergencyContact || 'Not Specified'}</p>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Account Credentials Section */}
          <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-6 md:p-8">
            <h3 className="text-base font-bold text-slate-800 tracking-tight mb-5 pb-2 border-b border-slate-100 flex items-center space-x-2">
              <Key className="h-5 w-5 text-slate-500" />
              <span>Account Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/50">
                <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">Account Type</span>
                <span className="font-bold text-slate-800 mt-1 block">User</span>
              </div>
              
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/50">
                <span className="text-[10px] font-bold text-slate-400 uppercase block tracking-wider">Authentication</span>
                <span className="font-bold text-slate-800 mt-1 block">Demo Account</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <ProfileForm
          initialData={user}
          onSave={handleSave}
          onCancel={() => {
            setIsEditing(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        />
      )}
    </div>
  );
};

export default UserProfile;

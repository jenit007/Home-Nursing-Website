import React from 'react';
import { User, ShieldCheck } from 'lucide-react';

const ProfileHeader = ({ user }) => {
  const getInitials = (name) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .filter(Boolean)
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs overflow-hidden">
      {/* Header decoration banner */}
      <div className="h-32 bg-gradient-to-r from-teal-600 to-teal-800 relative flex items-end px-6 pb-4">
        <div className="absolute top-4 right-4 flex space-x-2">
          <span className="bg-teal-500/20 text-teal-50 text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-full border border-teal-500/30 flex items-center space-x-1.5">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Active Session</span>
          </span>
        </div>
      </div>

      {/* User profile identifier banner */}
      <div className="px-6 pb-6 relative">
        <div className="flex flex-col sm:flex-row sm:items-end -mt-10 sm:-mt-12 sm:space-x-4 mb-2">
          {/* Initials Avatar */}
          <div className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl bg-white p-1 border-4 border-white shadow-md flex items-center justify-center shrink-0">
            <div className="h-full w-full rounded-xl bg-teal-50 flex items-center justify-center text-teal-700 font-black text-xl sm:text-2xl tracking-wider border border-teal-100">
              {getInitials(user?.name)}
            </div>
          </div>
          <div className="mt-3 sm:mt-0 flex-1">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 leading-tight">
              Welcome, {user?.name || 'Valued Patient'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 font-bold uppercase tracking-wider mt-1">
              CareBahrain Patient Portal
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileHeader;

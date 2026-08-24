import React from 'react';
import { User, Award, Shield, Languages, Clock, Heart } from 'lucide-react';

const CaregiverCard = ({ caregiverInfo }) => {
  // Use default demo info if not provided, allowing future custom data from Admin.
  const info = caregiverInfo || {
    name: "Sarah",
    role: "Registered Nurse",
    experience: "7 Years",
    specialization: "Elder Care",
    languages: "English / Arabic",
    shift: "8 AM – 8 PM"
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-4 animate-in fade-in duration-200">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight flex items-center space-x-2">
          <Heart className="h-4.5 w-4.5 text-teal-600 fill-teal-600/10" />
          <span>Assigned Caregiver</span>
        </h3>
        <span className="text-[9px] font-bold text-teal-700 bg-teal-50 border border-teal-200/40 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
          Verified Staff
        </span>
      </div>

      <div className="flex items-start space-x-4">
        {/* Avatar Placeholder with high aesthetics */}
        <div className="relative shrink-0">
          <div className="h-16 w-16 rounded-full bg-gradient-to-br from-teal-500 to-cyan-600 flex items-center justify-center text-white font-bold text-xl shadow-xs border-2 border-white ring-4 ring-slate-100">
            {info.name.charAt(0)}
          </div>
          <div className="absolute -bottom-1.5 -right-1 bg-emerald-500 text-white rounded-full p-1 border border-white shadow-xs">
            <Shield className="h-3 w-3 fill-white" />
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 min-w-0">
          <h4 className="text-base font-extrabold text-slate-800 tracking-tight">{info.name}</h4>
          <p className="text-xs text-slate-500 font-bold mt-0.5">{info.role}</p>

          <div className="mt-3.5 grid grid-cols-2 gap-3 text-[11px] font-semibold text-slate-600">
            {/* Experience */}
            <div className="flex items-center space-x-2">
              <Award className="h-4 w-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Experience</span>
                <p className="text-slate-800 font-bold">{info.experience}</p>
              </div>
            </div>

            {/* Specialization */}
            <div className="flex items-center space-x-2">
              <Heart className="h-4 w-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Specialization</span>
                <p className="text-slate-800 font-bold">{info.specialization}</p>
              </div>
            </div>

            {/* Languages */}
            <div className="flex items-center space-x-2">
              <Languages className="h-4 w-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Languages</span>
                <p className="text-slate-800 font-bold">{info.languages}</p>
              </div>
            </div>

            {/* Shift */}
            <div className="flex items-center space-x-2">
              <Clock className="h-4 w-4 text-slate-400 shrink-0" />
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide block">Shift</span>
                <p className="text-slate-800 font-bold">{info.shift}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaregiverCard;

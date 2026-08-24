import React from 'react';
import StaffStatusBadge from './StaffStatusBadge';
import { Eye, MapPin, Briefcase } from 'lucide-react';

const StaffCard = ({ staff, onViewProfile }) => {
  const initials = staff.name ? staff.name.substring(0, 2).toUpperCase() : '??';
  
  const isStatusActive = staff.employmentStatus?.toLowerCase() === 'active';
  const statusBadgeClasses = isStatusActive
    ? 'bg-emerald-50 text-emerald-700 border-emerald-100/40'
    : 'bg-slate-100 text-slate-500 border-slate-200';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4 flex flex-col justify-between hover:border-blue-300 transition-colors">
      <div className="space-y-3.5">
        {/* Header: Initial, Name, ID, Role */}
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 bg-blue-50 text-blue-700 border border-blue-100/50 rounded-xl flex items-center justify-center font-black text-sm shrink-0 uppercase">
              {initials}
            </div>
            <div>
              <h4 className="font-black text-slate-800 text-sm tracking-tight">{staff.name}</h4>
              <p className="text-[9px] font-mono text-slate-400 mt-0.5">{staff.id}</p>
            </div>
          </div>
          <StaffStatusBadge status={staff.availability} />
        </div>

        {/* Role Pill */}
        <div>
          <span className={`inline-flex px-2.5 py-0.5 rounded-md text-[9px] font-bold uppercase tracking-wider ${
            staff.role === 'Registered Nurse'
              ? 'bg-blue-50 text-blue-800 border border-blue-100/70'
              : 'bg-orange-50 text-orange-800 border border-orange-100/70'
          }`}>
            {staff.role}
          </span>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-[11px] font-semibold text-slate-500">
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Qualification</span>
            <p className="text-slate-700 font-bold mt-0.5">{staff.qualification || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Experience</span>
            <p className="text-slate-700 font-bold mt-0.5">{staff.experience}</p>
          </div>
          <div className="col-span-2">
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Specializations</span>
            <div className="flex flex-wrap gap-1 mt-1">
              {staff.specializations ? (
                staff.specializations.map((spec, idx) => (
                  <span key={idx} className="inline-block bg-slate-50 text-slate-600 px-1.5 py-0.5 rounded-md text-[9px] font-bold border border-slate-200/50">
                    {spec}
                  </span>
                ))
              ) : (
                <span className="text-slate-400">None</span>
              )}
            </div>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Shift</span>
            <p className="text-slate-700 font-mono text-[10px] mt-0.5">{staff.shiftAvailability || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Location</span>
            <div className="flex items-center space-x-0.5 text-slate-700 font-bold mt-0.5">
              <MapPin className="h-3 w-3 text-slate-400" />
              <span>{staff.location || 'N/A'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer / Action */}
      <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[9px] font-bold border ${statusBadgeClasses}`}>
          {staff.employmentStatus}
        </span>
        
        <button
          onClick={() => onViewProfile(staff)}
          className="inline-flex items-center space-x-1 px-3 py-1.5 bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 hover:text-blue-900 rounded-xl text-xs font-bold transition-all cursor-pointer"
        >
          <Eye className="h-3.5 w-3.5 text-slate-400" />
          <span>View Profile</span>
        </button>
      </div>
    </div>
  );
};

export default StaffCard;

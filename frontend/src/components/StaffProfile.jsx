import React from 'react';
import AssignmentList from './AssignmentList';
import StaffStatusBadge from './StaffStatusBadge';
import { 
  X, 
  MapPin, 
  Clock, 
  Award, 
  Globe, 
  Briefcase, 
  User, 
  GraduationCap, 
  CalendarRange 
} from 'lucide-react';

const StaffProfile = ({ staff, assignments, onClose }) => {
  if (!staff) return null;

  const initials = staff.name ? staff.name.substring(0, 2).toUpperCase() : '??';
  
  const isStatusActive = staff.employmentStatus?.toLowerCase() === 'active';
  const statusBadgeClasses = isStatusActive
    ? 'bg-emerald-50 text-emerald-700 border-emerald-100/40'
    : 'bg-slate-100 text-slate-500 border-slate-200';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity duration-200" 
        onClick={onClose} 
      />

      {/* Profile Card Modal */}
      <div className="relative bg-white rounded-2xl w-full max-w-2xl border border-slate-200 shadow-2xl z-10 flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-200 text-slate-800">
        
        {/* Modal Header */}
        <div className="px-6 py-4.5 border-b border-slate-100/65 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="h-11 w-11 bg-blue-600 text-white flex items-center justify-center font-black text-sm rounded-xl uppercase shadow-sm">
              {initials}
            </div>
            <div>
              <h3 className="text-base font-black text-slate-900 tracking-tight leading-tight">
                {staff.name}
              </h3>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">Staff ID: {staff.id}</p>
            </div>
          </div>
          
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 hover:bg-slate-50 rounded-lg cursor-pointer border-none bg-transparent"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Status and Role Row */}
          <div className="flex flex-wrap items-center gap-3">
            <span className={`inline-flex px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider ${
              staff.role === 'Registered Nurse'
                ? 'bg-blue-50 text-blue-800 border border-blue-100'
                : 'bg-orange-50 text-orange-800 border border-orange-100'
            }`}>
              {staff.role}
            </span>
            <StaffStatusBadge status={staff.availability} />
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold border ${statusBadgeClasses}`}>
              Status: {staff.employmentStatus}
            </span>
          </div>

          {/* Credentials and Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Qualification */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3.5 flex items-start space-x-3">
              <GraduationCap className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wide">Qualification</span>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{staff.qualification || 'N/A'}</p>
              </div>
            </div>

            {/* Experience */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3.5 flex items-start space-x-3">
              <Briefcase className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wide">Experience</span>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{staff.experience || 'N/A'}</p>
              </div>
            </div>

            {/* Shift Availability */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3.5 flex items-start space-x-3">
              <Clock className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wide">Shift Availability</span>
                <p className="text-xs font-mono font-bold text-slate-800 mt-0.5">{staff.shiftAvailability || 'N/A'}</p>
              </div>
            </div>

            {/* Location */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3.5 flex items-start space-x-3">
              <MapPin className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wide">Location / Area</span>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{staff.location || 'N/A'}</p>
              </div>
            </div>

            {/* Languages */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3.5 flex items-start space-x-3">
              <Globe className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wide">Languages</span>
                <p className="text-xs font-bold text-slate-800 mt-0.5">{staff.languages || 'N/A'}</p>
              </div>
            </div>

            {/* Specializations */}
            <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3.5 flex items-start space-x-3">
              <Award className="h-5 w-5 text-slate-400 shrink-0 mt-0.5" />
              <div>
                <span className="text-[9px] text-slate-400 uppercase font-black tracking-wide">Specializations</span>
                <div className="flex flex-wrap gap-1 mt-1">
                  {staff.specializations ? (
                    staff.specializations.map((spec, index) => (
                      <span 
                        key={index}
                        className="bg-white border border-slate-200 px-2 py-0.5 rounded-md text-[9px] font-bold text-slate-600"
                      >
                        {spec}
                      </span>
                    ))
                  ) : (
                    <span className="text-slate-400 text-xs">None</span>
                  )}
                </div>
              </div>
            </div>

          </div>

          {/* Current Assignments Section */}
          <div className="space-y-3 pt-3 border-t border-slate-100">
            <div className="flex items-center space-x-2">
              <CalendarRange className="h-4.5 w-4.5 text-blue-600" />
              <h4 className="text-xs font-black uppercase text-slate-900 tracking-wider">
                Current Assignments
              </h4>
            </div>
            
            <AssignmentList assignments={assignments} />
          </div>

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-4 border-t border-slate-100/65 bg-slate-50 rounded-b-2xl flex justify-end">
          <button
            onClick={onClose}
            className="px-4.5 py-2.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer border-none shadow-3xs"
          >
            Close Profile
          </button>
        </div>

      </div>
    </div>
  );
};

export default StaffProfile;

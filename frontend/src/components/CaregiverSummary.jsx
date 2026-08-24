import React from 'react';
import { User, Award, ShieldAlert, Globe, GraduationCap } from 'lucide-react';

const CaregiverSummary = ({ assignedCaregiver }) => {
  if (!assignedCaregiver) {
    return (
      <div className="bg-slate-50 border border-dashed border-slate-300 rounded-2xl p-6 text-center">
        <ShieldAlert className="h-8 w-8 text-slate-400 mx-auto mb-2" />
        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">
          No caregiver assigned
        </p>
        <p className="text-[11px] text-slate-400 mt-1">
          Assign a staff member from the Request Details page.
        </p>
      </div>
    );
  }

  // Handle specialization field whether it is string or array
  const specializationStr = Array.isArray(assignedCaregiver.specializations)
    ? assignedCaregiver.specializations.join(', ')
    : assignedCaregiver.specialization || 'N/A';

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs space-y-4">
      <div className="flex items-center space-x-3.5">
        <div className="h-12 w-12 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-lg shadow-xs shrink-0 uppercase">
          {assignedCaregiver.name ? assignedCaregiver.name.charAt(0) : '?'}
        </div>
        <div>
          <h4 className="text-sm font-black text-slate-800 tracking-tight">{assignedCaregiver.name}</h4>
          <span className="inline-flex items-center text-[9px] font-bold text-blue-800 bg-blue-50 border border-blue-100/40 px-2 py-0.5 rounded-md uppercase mt-0.5">
            {assignedCaregiver.role}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
        <div className="flex items-start space-x-2 text-slate-600">
          <Award className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Experience</span>
            <span className="font-bold text-slate-700">{assignedCaregiver.experience}</span>
          </div>
        </div>

        <div className="flex items-start space-x-2 text-slate-600">
          <GraduationCap className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Qualification</span>
            <span className="font-bold text-slate-700">{assignedCaregiver.qualification || 'Certified Staff'}</span>
          </div>
        </div>

        <div className="flex items-start space-x-2 text-slate-600">
          <User className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Specialization</span>
            <span className="font-bold text-slate-700 truncate block max-w-[200px]" title={specializationStr}>
              {specializationStr}
            </span>
          </div>
        </div>

        <div className="flex items-start space-x-2 text-slate-600">
          <Globe className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Languages</span>
            <span className="font-bold text-slate-700">{assignedCaregiver.languages}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaregiverSummary;

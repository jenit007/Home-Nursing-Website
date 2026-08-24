import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, User, Calendar, Clock, ChevronRight } from 'lucide-react';

const ActiveServiceCard = ({ service }) => {
  const {
    requestId,
    selectedService,
    patientInfo,
    assignedCaregiver,
    schedule
  } = service;

  const caregiverName = assignedCaregiver?.name || 'No caregiver assigned';

  return (
    <div className="bg-white border border-slate-200 hover:border-slate-300 rounded-2xl p-5 md:p-6 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-100/40 pb-3">
        <div>
          <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">
            Request ID
          </span>
          <h4 className="text-sm font-black text-slate-800 font-mono">
            #{requestId}
          </h4>
        </div>
        <div className="flex items-center space-x-1.5 bg-emerald-50 border border-emerald-100/40 px-2.5 py-1 rounded-full">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
          <span className="text-[9px] font-black text-emerald-800 uppercase tracking-wider">
            Care Active
          </span>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs font-semibold text-slate-600">
        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Patient</span>
          <p className="font-bold text-slate-800 text-sm truncate">{patientInfo?.fullName || 'N/A'}</p>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Service</span>
          <p className="font-bold text-slate-800 text-sm truncate">{selectedService}</p>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Caregiver</span>
          <p className="font-bold text-slate-800 text-sm truncate">{caregiverName}</p>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Shift</span>
          <p className="font-bold text-slate-800 text-sm truncate">{schedule?.shift || 'N/A'}</p>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Start Date</span>
          <p className="font-bold text-slate-800 text-sm truncate">{schedule?.startDate || 'N/A'}</p>
        </div>

        <div className="space-y-0.5">
          <span className="text-[9px] text-slate-400 uppercase font-black tracking-wider block">Duration</span>
          <p className="font-bold text-slate-800 text-sm truncate">{schedule?.expectedDuration || 'N/A'}</p>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-2 border-t border-slate-100/40">
        <Link
          to={`/admin/active-services/${requestId}`}
          className="w-full inline-flex items-center justify-center space-x-1.5 py-2.5 bg-slate-50 hover:bg-slate-100/80 text-slate-700 hover:text-slate-900 border border-slate-200 hover:border-slate-300 rounded-xl text-xs font-bold transition-all"
        >
          <span>View Service</span>
          <ChevronRight className="h-4 w-4 text-slate-400" />
        </Link>
      </div>
    </div>
  );
};

export default ActiveServiceCard;

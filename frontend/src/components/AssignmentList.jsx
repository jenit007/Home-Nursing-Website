import React from 'react';
import { Calendar, User, ClipboardList } from 'lucide-react';
import RequestStatusBadge from './RequestStatusBadge';

const AssignmentList = ({ assignments }) => {
  if (!assignments || assignments.length === 0) {
    return (
      <div className="bg-slate-50/50 border border-dashed border-slate-200 rounded-xl p-6 text-center">
        <ClipboardList className="h-6 w-6 text-slate-400 mx-auto mb-2" />
        <p className="text-xs font-bold text-slate-400">No active assignments</p>
        <p className="text-[10px] text-slate-400 mt-0.5 font-medium">This staff member is not currently assigned to any service request.</p>
      </div>
    );
  }

  return (
    <div className="space-y-2.5">
      {assignments.map((req) => (
        <div 
          key={req.requestId}
          className="bg-white border border-slate-200/80 rounded-xl p-3.5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 hover:border-blue-200 transition-colors"
        >
          <div className="space-y-1 min-w-0">
            <div className="flex items-center space-x-2">
              <span className="text-[10px] font-bold font-mono text-blue-600 bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-md">
                {req.requestId}
              </span>
              <span className="inline-flex items-center text-[9px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md uppercase">
                {req.selectedService}
              </span>
            </div>
            
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold text-slate-500">
              <div className="flex items-center space-x-1">
                <User className="h-3 w-3 text-slate-400" />
                <span className="text-slate-700 font-bold">{req.patientInfo?.fullName || 'N/A'}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3 text-slate-400" />
                <span>Starts: {req.schedule?.startDate || 'N/A'}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
            <span className="text-[8px] text-slate-400 uppercase tracking-widest font-black">Status</span>
            <RequestStatusBadge status={req.status} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default AssignmentList;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, User, Clock, FileText, ArrowRight } from 'lucide-react';
import RequestStatusBadge from './RequestStatusBadge';

const RequestCard = ({ request }) => {
  const navigate = useNavigate();

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return isoString;
    }
  };

  const getDurationText = (schedule) => {
    if (!schedule) return 'N/A';
    if (schedule.duration === 'Other') {
      return `${schedule.customHours} Hours`;
    }
    return schedule.duration;
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 p-5 md:p-6 shadow-2xs hover:shadow-xs transition-all flex flex-col justify-between space-y-4">
      {/* Header Info */}
      <div className="flex flex-wrap justify-between items-start gap-3 pb-3 border-b border-slate-100">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100/45 px-2 py-0.5 rounded-md border border-slate-200/30">
            Request #{request.requestId}
          </span>
          <h3 className="text-base font-bold text-slate-800 tracking-tight mt-1">
            {request.selectedService}
          </h3>
        </div>

        {/* Status Badge & Date */}
        <div className="flex flex-col items-end space-y-1">
          <RequestStatusBadge status={request.status} />
          <span className="text-[9px] text-slate-400 font-semibold flex items-center">
            Submitted: {formatDate(request.createdAt)}
          </span>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-semibold text-slate-700">
        {/* Patient */}
        <div className="flex items-start space-x-2.5">
          <div className="bg-teal-50 p-1.5 rounded-lg text-teal-700 shrink-0">
            <User className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
              Patient
            </span>
            <p className="mt-0.5 font-bold text-slate-800">{request.patientInfo?.fullName || 'N/A'}</p>
          </div>
        </div>

        {/* Start Date */}
        <div className="flex items-start space-x-2.5">
          <div className="bg-blue-50 p-1.5 rounded-lg text-blue-600 shrink-0">
            <Calendar className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
              Start Date
            </span>
            <p className="mt-0.5 font-bold text-slate-800">
              {request.schedule?.startDate ? formatDate(request.schedule.startDate) : 'N/A'}
            </p>
          </div>
        </div>

        {/* Duration */}
        <div className="flex items-start space-x-2.5">
          <div className="bg-indigo-50 p-1.5 rounded-lg text-indigo-600 shrink-0">
            <Clock className="h-4 w-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
              Duration
            </span>
            <p className="mt-0.5 font-bold text-slate-800">
              {getDurationText(request.schedule)}
            </p>
          </div>
        </div>
      </div>

      {/* Action Footer */}
      <div className="pt-2 flex justify-end">
        <button
          onClick={() => navigate(`/user/requests/${request.requestId}`)}
          className="inline-flex items-center space-x-1.5 px-4.5 py-2 border border-slate-200 hover:bg-slate-50 active:bg-slate-100 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer shadow-3xs"
        >
          <span>View Details</span>
          <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
};

export default RequestCard;

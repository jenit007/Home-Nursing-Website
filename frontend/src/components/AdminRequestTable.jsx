import React from 'react';
import { useNavigate } from 'react-router-dom';
import RequestStatusBadge from './RequestStatusBadge';
import { Eye, Calendar, User, Clock, Heart } from 'lucide-react';

const AdminRequestTable = ({ requests }) => {
  const navigate = useNavigate();

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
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
    return schedule.duration || 'N/A';
  };

  if (!requests || requests.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200/80 p-12 text-center space-y-3">
        <p className="text-slate-400 font-bold text-sm">No service requests match the filter criteria.</p>
        <p className="text-xs text-slate-400">Try adjusting your filters or search terms.</p>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop view: Table layout */}
      <div className="hidden lg:block bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <th className="py-4.5 px-6">Request ID</th>
              <th className="py-4.5 px-6">Patient</th>
              <th className="py-4.5 px-6">Service</th>
              <th className="py-4.5 px-6">Duration</th>
              <th className="py-4.5 px-6">Submitted</th>
              <th className="py-4.5 px-6">Status</th>
              <th className="py-4.5 px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
            {requests.map((req) => (
              <tr key={req.requestId} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-4.5 px-6 font-mono font-bold text-slate-900">
                  {req.requestId}
                </td>
                <td className="py-4.5 px-6">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800">{req.patientInfo?.fullName || 'N/A'}</span>
                    <span className="text-[10px] text-slate-400 font-medium">Age {req.patientInfo?.age || 'N/A'} • {req.patientInfo?.gender || 'N/A'}</span>
                  </div>
                </td>
                <td className="py-4.5 px-6">
                  <span className="inline-flex items-center space-x-1 text-slate-800">
                    <Heart className="h-3 w-3 text-teal-600 fill-teal-50" />
                    <span>{req.selectedService}</span>
                  </span>
                </td>
                <td className="py-4.5 px-6 text-slate-500 font-medium">
                  {getDurationText(req.schedule)}
                </td>
                <td className="py-4.5 px-6 text-slate-500 font-medium">
                  {formatDate(req.createdAt)}
                </td>
                <td className="py-4.5 px-6">
                  <RequestStatusBadge status={req.status} />
                </td>
                <td className="py-4.5 px-6 text-right">
                  <button
                    onClick={() => navigate(`/admin/requests/${req.requestId}`)}
                    className="inline-flex items-center space-x-1.5 px-3 py-1.5 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-blue-700 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-3xs"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>View Request</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile view: Card layout */}
      <div className="block lg:hidden space-y-4">
        {requests.map((req) => (
          <div
            key={req.requestId}
            className="bg-white rounded-2xl border border-slate-200/80 p-5 shadow-2xs space-y-4 hover:border-slate-300 transition-all"
          >
            {/* Header info */}
            <div className="flex justify-between items-start gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="font-mono text-xs font-bold text-slate-900 block">{req.requestId}</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mt-0.5">
                  {req.selectedService}
                </span>
              </div>
              <RequestStatusBadge status={req.status} />
            </div>

            {/* Grid stats */}
            <div className="grid grid-cols-2 gap-3 text-[11px] font-semibold text-slate-600">
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Patient</span>
                <span className="text-slate-800 font-bold flex items-center space-x-1">
                  <User className="h-3.5 w-3.5 text-slate-400" />
                  <span>{req.patientInfo?.fullName || 'N/A'}</span>
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Duration</span>
                <span className="text-slate-800 font-bold flex items-center space-x-1">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span>{getDurationText(req.schedule)}</span>
                </span>
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Submitted</span>
                <span className="text-slate-800 font-bold flex items-center space-x-1">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  <span>{formatDate(req.createdAt)}</span>
                </span>
              </div>
            </div>

            {/* Actions button */}
            <div className="pt-2 border-t border-slate-100/50">
              <button
                onClick={() => navigate(`/admin/requests/${req.requestId}`)}
                className="w-full inline-flex items-center justify-center space-x-1.5 py-2 border border-slate-200 hover:bg-slate-50 text-slate-700 hover:text-slate-900 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <Eye className="h-4 w-4 text-slate-400" />
                <span>View Request</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminRequestTable;

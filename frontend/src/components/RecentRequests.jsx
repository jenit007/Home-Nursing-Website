import React from 'react';
import { useNavigate } from 'react-router-dom';
import RequestStatusBadge from './RequestStatusBadge';
import { ArrowRight, Eye, Calendar } from 'lucide-react';

const RecentRequests = ({ requests }) => {
  const navigate = useNavigate();

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      const today = new Date();
      if (d.toDateString() === today.toDateString()) {
        return 'Today';
      }
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      if (d.toDateString() === yesterday.toDateString()) {
        return 'Yesterday';
      }
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short'
      });
    } catch {
      return isoString;
    }
  };

  if (!requests || requests.length === 0) {
    return (
      <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-2xs text-center">
        <p className="text-slate-500 text-xs font-semibold">No recent requests found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Recent Service Requests</h3>
        <button
          onClick={() => navigate('/admin/requests')}
          className="text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors border-none bg-transparent cursor-pointer"
        >
          View All
        </button>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-5">Request ID</th>
              <th className="py-3 px-5">Patient</th>
              <th className="py-3 px-5">Service</th>
              <th className="py-3 px-5">Submitted</th>
              <th className="py-3 px-5">Status</th>
              <th className="py-3 px-5 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
            {requests.map((req) => (
              <tr key={req.requestId} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-3.5 px-5 font-mono text-[10px] text-slate-400 font-bold">
                  {req.requestId}
                </td>
                <td className="py-3.5 px-5">
                  <div className="font-bold text-slate-800">{req.patientInfo?.fullName}</div>
                  <div className="text-[10px] text-slate-400 font-semibold mt-0.5">
                    Age {req.patientInfo?.age} • {req.patientInfo?.area}
                  </div>
                </td>
                <td className="py-3.5 px-5 text-slate-800 font-bold">{req.selectedService}</td>
                <td className="py-3.5 px-5 text-slate-500">{formatDate(req.createdAt)}</td>
                <td className="py-3.5 px-5">
                  <RequestStatusBadge status={req.status} />
                </td>
                <td className="py-3.5 px-5 text-right">
                  <button
                    onClick={() => navigate(`/admin/requests/${req.requestId}`)}
                    className="inline-flex items-center space-x-1 px-3 py-1.5 border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:bg-slate-50 hover:border-slate-300 transition-all cursor-pointer"
                  >
                    <Eye className="h-3 w-3 text-slate-400" />
                    <span>View</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View */}
      <div className="block md:hidden divide-y divide-slate-100">
        {requests.map((req) => (
          <div
            key={req.requestId}
            onClick={() => navigate(`/admin/requests/${req.requestId}`)}
            className="p-4 flex flex-col gap-3 hover:bg-slate-50/50 transition-all cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100/50 px-1.5 py-0.5 rounded">
                {req.requestId}
              </span>
              <span className="text-[10px] text-slate-400 flex items-center space-x-1 font-semibold">
                <Calendar className="h-3.5 w-3.5 text-slate-300" />
                <span>{formatDate(req.createdAt)}</span>
              </span>
            </div>

            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-slate-800">{req.patientInfo?.fullName}</h4>
              <p className="text-[11px] font-bold text-blue-600 uppercase tracking-wide">
                {req.selectedService}
              </p>
              <p className="text-[10px] text-slate-400">
                Age {req.patientInfo?.age} • {req.patientInfo?.area}
              </p>
            </div>

            <div className="flex items-center justify-between mt-1.5 pt-2.5 border-t border-slate-50">
              <RequestStatusBadge status={req.status} />
              <span className="inline-flex items-center space-x-0.5 text-[10px] font-bold text-slate-400">
                <span>Details</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentRequests;

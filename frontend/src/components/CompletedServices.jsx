import React from 'react';
import { Calendar, User, UserCheck } from 'lucide-react';

const CompletedServices = ({ requests }) => {
  const completedRequests = requests.filter(
    (req) => req.status === 'Service Completed'
  );

  const getCompletedDate = (req) => {
    const compEvent = req.statusHistory?.find(
      (e) => e.status === 'Service Completed'
    );
    if (compEvent) return compEvent.timestamp;
    return req.updatedAt || req.createdAt;
  };

  const formatDate = (isoStr) => {
    if (!isoStr) return 'N/A';
    try {
      const d = new Date(isoStr);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return isoStr;
    }
  };

  if (completedRequests.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-8 text-center space-y-2">
        <UserCheck className="h-8 w-8 text-slate-300 mx-auto" />
        <p className="text-slate-500 text-xs font-bold">No completed services yet.</p>
        <p className="text-slate-400 text-[10px] uppercase font-bold tracking-wider">Completed services logs will display here</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
      <div className="px-5 py-4 border-b border-slate-100">
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Completed Services</h3>
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50/50 border-b border-slate-100/40 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              <th className="py-3 px-5">Request ID</th>
              <th className="py-3 px-5">Patient</th>
              <th className="py-3 px-5">Service</th>
              <th className="py-3 px-5">Start Date</th>
              <th className="py-3 px-5">Completed Date</th>
              <th className="py-3 px-5">Caregiver</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
            {completedRequests.map((req) => (
              <tr key={req.requestId} className="hover:bg-slate-50/50 transition-colors">
                <td className="py-3.5 px-5 font-mono text-[10px] text-slate-400 font-bold">
                  {req.requestId}
                </td>
                <td className="py-3.5 px-5 text-slate-800 font-bold">
                  {req.patientInfo?.fullName}
                </td>
                <td className="py-3.5 px-5 text-slate-800 font-semibold">{req.selectedService}</td>
                <td className="py-3.5 px-5 text-slate-500">{req.schedule?.startDate || 'N/A'}</td>
                <td className="py-3.5 px-5 text-slate-600 font-bold">{formatDate(getCompletedDate(req))}</td>
                <td className="py-3.5 px-5">
                  <div className="flex items-center space-x-1.5">
                    <div className="h-5 w-5 rounded-md bg-blue-50 text-blue-700 flex items-center justify-center font-bold text-[9px] uppercase">
                      {req.assignedCaregiver?.name ? req.assignedCaregiver.name.charAt(0) : '?'}
                    </div>
                    <span className="font-bold text-slate-700">
                      {req.assignedCaregiver?.name || 'N/A'}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Card View */}
      <div className="block md:hidden divide-y divide-slate-100">
        {completedRequests.map((req) => (
          <div key={req.requestId} className="p-4 space-y-2.5">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-50 border border-slate-100/50 px-1.5 py-0.5 rounded">
                {req.requestId}
              </span>
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100">
                Completed
              </span>
            </div>

            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800">{req.patientInfo?.fullName}</h4>
              <p className="text-[11px] font-bold text-blue-600 uppercase tracking-wide">
                {req.selectedService}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] pt-1.5 border-t border-slate-50">
              <div>
                <span className="text-slate-400 uppercase font-bold block">Start Date</span>
                <span className="font-semibold text-slate-600">{req.schedule?.startDate || 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-400 uppercase font-bold block">Completed Date</span>
                <span className="font-bold text-slate-700">{formatDate(getCompletedDate(req))}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-50">
              <span className="text-[10px] text-slate-400 uppercase font-bold">Assigned Caregiver</span>
              <div className="flex items-center space-x-1.5">
                <span className="text-xs font-bold text-slate-700">
                  {req.assignedCaregiver?.name || 'N/A'}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompletedServices;

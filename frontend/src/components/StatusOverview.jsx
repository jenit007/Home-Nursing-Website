import React from 'react';
import { getStatusConfig } from '../data/requestStatuses';

const StatusOverview = ({ requests }) => {
  // Define the 12 stages in order
  const stages = [
    { label: 'Request Submitted', key: 'submitted', color: 'bg-slate-500', text: 'text-slate-700' },
    { label: 'Under Review', key: 'under_review', color: 'bg-blue-500', text: 'text-blue-700' },
    { label: 'Documents Required', key: 'documents_required', color: 'bg-amber-500', text: 'text-amber-800' },
    { label: 'Home Assessment Scheduled', key: 'assessment_scheduled', color: 'bg-indigo-500', text: 'text-indigo-800' },
    { label: 'Home Assessment Completed', key: 'assessment_completed', color: 'bg-emerald-500', text: 'text-emerald-800' },
    { label: 'Under Approval', key: 'under_approval', color: 'bg-purple-500', text: 'text-purple-800' },
    { label: 'Staff Matching', key: 'staff_matching', color: 'bg-sky-500', text: 'text-sky-800' },
    { label: 'Staff Assigned', key: 'staff_assigned', color: 'bg-violet-500', text: 'text-violet-800' },
    { label: 'Service Scheduled', key: 'service_scheduled', color: 'bg-cyan-500', text: 'text-cyan-800' },
    { label: 'Service Active', key: 'service_active', color: 'bg-emerald-600', text: 'text-emerald-900' },
    { label: 'Service Completed', key: 'service_completed', color: 'bg-teal-600', text: 'text-teal-800' },
    { label: 'Request Cancelled', key: 'cancelled', color: 'bg-rose-500', text: 'text-rose-800' },
  ];

  // Count requests in each stage
  const counts = stages.reduce((acc, stage) => {
    acc[stage.key] = 0;
    return acc;
  }, {});

  requests.forEach((req) => {
    const config = getStatusConfig(req.status);
    if (counts[config.key] !== undefined) {
      counts[config.key] += 1;
    } else {
      counts.submitted += 1; // fallback
    }
  });

  const totalRequests = requests.length || 1; // Avoid divide-by-zero

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
      <div>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Service Status Overview</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Workflow Pipeline Distribution</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stages.map((stage) => {
          const count = counts[stage.key] || 0;
          const percentage = Math.round((count / totalRequests) * 100);

          return (
            <div
              key={stage.key}
              className="bg-slate-50/50 hover:bg-slate-50 border border-slate-200/50 rounded-xl p-3 flex flex-col justify-between transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-[11px] font-bold text-slate-700 leading-tight">
                  {stage.label}
                </span>
                <span className={`text-xs font-black px-2 py-0.5 rounded-md ${stage.text} bg-white shadow-3xs border border-slate-100`}>
                  {count}
                </span>
              </div>

              <div className="mt-3.5 space-y-1">
                {/* Horizontal Progress Bar */}
                <div className="h-1.5 w-full bg-slate-200/80 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${stage.color} rounded-full transition-all duration-500`}
                    style={{ width: `${count > 0 ? Math.max(percentage, 8) : 0}%` }}
                  />
                </div>
                {count > 0 && (
                  <span className="text-[9px] text-slate-400 font-bold block text-right">
                    {percentage}% of active
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusOverview;

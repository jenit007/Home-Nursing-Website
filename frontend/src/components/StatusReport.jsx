import React from 'react';
import { requestStatuses, getStatusConfig } from '../data/requestStatuses';

const StatusReport = ({ requests }) => {
  // Define stage details and accent colors
  const stageAccents = {
    submitted: { barColor: 'bg-slate-500', textColor: 'text-slate-700', bgColor: 'bg-slate-50' },
    under_review: { barColor: 'bg-blue-500', textColor: 'text-blue-700', bgColor: 'bg-blue-50' },
    documents_required: { barColor: 'bg-amber-500', textColor: 'text-amber-800', bgColor: 'bg-amber-50' },
    assessment_scheduled: { barColor: 'bg-indigo-500', textColor: 'text-indigo-800', bgColor: 'bg-indigo-50' },
    assessment_completed: { barColor: 'bg-emerald-500', textColor: 'text-emerald-800', bgColor: 'bg-emerald-50' },
    under_approval: { barColor: 'bg-purple-500', textColor: 'text-purple-855', bgColor: 'bg-purple-50' },
    staff_matching: { barColor: 'bg-sky-500', textColor: 'text-sky-800', bgColor: 'bg-sky-50' },
    staff_assigned: { barColor: 'bg-violet-500', textColor: 'text-violet-800', bgColor: 'bg-violet-50' },
    service_scheduled: { barColor: 'bg-cyan-500', textColor: 'text-cyan-800', bgColor: 'bg-cyan-50' },
    service_active: { barColor: 'bg-emerald-600', textColor: 'text-emerald-900', bgColor: 'bg-emerald-50/70' },
    service_completed: { barColor: 'bg-teal-600', textColor: 'text-teal-800', bgColor: 'bg-teal-50' },
    cancelled: { barColor: 'bg-rose-500', textColor: 'text-rose-800', bgColor: 'bg-rose-50' }
  };

  // Count requests in each stage
  const counts = requestStatuses.reduce((acc, stage) => {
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

  const totalRequests = requests.length || 1;
  const maxCount = Math.max(...Object.values(counts), 1);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 md:p-6 space-y-4">
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Requests by Status</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Pipeline Volume Distribution</p>
      </div>

      <div className="space-y-3.5">
        {requestStatuses.map((stage) => {
          const count = counts[stage.key] || 0;
          const config = stageAccents[stage.key] || { barColor: 'bg-blue-600', textColor: 'text-blue-600', bgColor: 'bg-slate-50' };
          
          // Width based on maximum count of any status so even low counts are visible and scaled beautifully
          const barWidth = (count / maxCount) * 100;
          const percentage = Math.round((count / totalRequests) * 100);

          return (
            <div key={stage.key} className="space-y-1.5">
              <div className="flex justify-between items-center text-xs font-semibold">
                <span className="text-slate-700 font-bold">{stage.label}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] text-slate-400 font-bold">{percentage}%</span>
                  <span className={`inline-block px-2 py-0.5 rounded-md font-bold text-[11px] ${config.textColor} ${config.bgColor} border border-slate-100`}>
                    {count}
                  </span>
                </div>
              </div>

              {/* Progress Bar Container */}
              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full ${config.barColor} rounded-full transition-all duration-500`}
                  style={{ width: `${count > 0 ? Math.max(barWidth, 2) : 0}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default StatusReport;

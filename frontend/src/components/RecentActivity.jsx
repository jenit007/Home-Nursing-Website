import React from 'react';
import { Clock, Activity } from 'lucide-react';

const RecentActivity = ({ requests }) => {
  // Extract all activities
  const activities = [];
  
  requests.forEach((req) => {
    const history = req.statusHistory && req.statusHistory.length > 0
      ? req.statusHistory
      : [{ status: 'Request Submitted', timestamp: req.createdAt }];

    history.forEach((event) => {
      activities.push({
        requestId: req.requestId,
        status: event.status,
        timestamp: event.timestamp || req.updatedAt || req.createdAt,
        patientName: req.patientInfo?.fullName || 'N/A'
      });
    });
  });

  // Sort activities by timestamp descending
  activities.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

  const formatActivityDate = (isoString) => {
    if (!isoString) return 'Recently';
    try {
      const d = new Date(isoString);
      const today = new Date();
      
      const dDate = new Date(d.getFullYear(), d.getMonth(), d.getDate());
      const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
      
      const diffTime = todayDate.getTime() - dDate.getTime();
      const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));
      
      if (diffDays === 0) return 'Today';
      if (diffDays === 1) return 'Yesterday';
      
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return isoString;
    }
  };

  if (activities.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-8 text-center space-y-2">
        <Activity className="h-8 w-8 text-slate-300 mx-auto" />
        <p className="text-slate-500 text-xs font-bold">No recent activity.</p>
      </div>
    );
  }

  // Display up to 10 activities
  const recentActivities = activities.slice(0, 10);

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 md:p-6 space-y-4">
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Recent Activity</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Status Transition Log</p>
      </div>

      <div className="flow-root">
        <ul className="-mb-8">
          {recentActivities.map((act, idx) => {
            const isLast = idx === recentActivities.length - 1;
            const isSubmission = act.status === 'Request Submitted';
            const actionText = isSubmission 
              ? 'Request Submitted'
              : `Status changed to ${act.status}`;

            return (
              <li key={`${act.requestId}-${act.status}-${act.timestamp}-${idx}`}>
                <div className="relative pb-8">
                  {!isLast && (
                    <span
                      className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-100"
                      aria-hidden="true"
                    />
                  )}
                  <div className="relative flex space-x-3">
                    <div>
                      <span className="h-8 w-8 rounded-lg bg-slate-50 border border-slate-200/30 flex items-center justify-center ring-8 ring-white shrink-0">
                        <span className={`h-2 w-2 rounded-full ${isSubmission ? 'bg-blue-500' : 'bg-teal-500'}`}></span>
                      </span>
                    </div>
                    <div className="flex-1 min-w-0 pt-1">
                      <p className="text-xs font-mono font-bold text-slate-900 bg-slate-50 border border-slate-200 px-1.5 py-0.5 rounded inline-block">
                        {act.requestId}
                      </p>
                      <p className="text-xs font-bold text-slate-705 mt-1">
                        {actionText}
                      </p>
                      <div className="mt-1 flex items-center space-x-1 text-[10px] text-slate-400 font-bold">
                        <Clock className="h-3 w-3 text-slate-300" />
                        <span>{formatActivityDate(act.timestamp)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default RecentActivity;

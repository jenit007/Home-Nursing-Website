import React from 'react';
import { ClipboardList, Clock, Info } from 'lucide-react';

const ActivityFeed = ({ requests }) => {
  const getRelativeTime = (isoString) => {
    if (!isoString) return 'recently';
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      if (diffHours < 24) return `${diffHours}h ago`;
      if (diffDays === 1) return 'yesterday';
      return `${diffDays} days ago`;
    } catch {
      return 'recently';
    }
  };

  // Sort requests by createdAt descending to show latest activities
  const activeLogs = [...requests]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5); // display up to 5 items

  if (activeLogs.length === 0) {
    return (
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-6 text-center space-y-2">
        <Info className="h-6 w-6 text-slate-400 mx-auto stroke-1.5" />
        <p className="text-slate-800 text-xs font-bold">No recent activity.</p>
        <p className="text-slate-400 text-[10px] uppercase font-bold">Operations log is clear</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 space-y-4">
      <div>
        <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">Today's Activity</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Live Clinical Operations Log</p>
      </div>

      <div className="flow-root">
        <ul className="-mb-8">
          {activeLogs.map((log, logIdx) => (
            <li key={log.requestId}>
              <div className="relative pb-8">
                {logIdx !== activeLogs.length - 1 ? (
                  <span
                    className="absolute top-4 left-4 -ml-px h-full w-0.5 bg-slate-100"
                    aria-hidden="true"
                  />
                ) : null}
                <div className="relative flex space-x-3.5">
                  <div>
                    <span className="h-8 w-8 rounded-lg bg-slate-50 border border-slate-200/60 flex items-center justify-center ring-8 ring-white">
                      <ClipboardList className="h-4.5 w-4.5 text-blue-600" />
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 pt-1.5">
                    <p className="text-xs font-bold text-slate-700">
                      Application <span className="font-mono text-slate-900 bg-slate-50 border border-slate-200 px-1 py-0.2 rounded text-[10px]">{log.requestId}</span> submitted
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1 font-semibold">
                      Patient {log.patientInfo?.fullName} applied for {log.selectedService} ({log.status})
                    </p>
                    <div className="mt-1 flex items-center space-x-1 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                      <Clock className="h-3 w-3 text-slate-300" />
                      <span>{getRelativeTime(log.createdAt)}</span>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default ActivityFeed;

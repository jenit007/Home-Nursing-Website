import React from 'react';
import { History, Calendar, CheckCircle } from 'lucide-react';

const StatusHistory = ({ history }) => {
  const formatDateTime = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-4">
      {/* Header */}
      <div className="flex items-center space-x-3 pb-3 border-b border-slate-100/40">
        <div className="bg-slate-100 text-slate-600 p-2.5 rounded-xl">
          <History className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Status Update History</h3>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
            Audit logs & status transition timeline
          </p>
        </div>
      </div>

      {/* History Items */}
      {history && history.length > 0 ? (
        <div className="relative pl-5 space-y-4 pt-1">
          {/* Vertical line */}
          <div className="absolute left-[7px] top-2.5 bottom-2.5 w-0.5 border-l border-dashed border-slate-200"></div>

          {history.map((event, idx) => (
            <div key={idx} className="relative flex items-start space-x-3 text-xs">
              {/* Bullet indicator */}
              <div className="absolute left-[-23px] flex items-center justify-center bg-white h-5 w-5 rounded-full border-2 border-blue-500 z-10">
                <CheckCircle className="h-3 w-3 text-blue-500 fill-white" />
              </div>
              <div className="flex-1 space-y-0.5">
                <p className="font-bold text-slate-800">{event.status}</p>
                <div className="flex items-center space-x-1.5 text-[9px] text-slate-400 font-bold uppercase tracking-wide">
                  <Calendar className="h-3 w-3 text-slate-400" />
                  <span>{formatDateTime(event.timestamp)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-4 bg-slate-50/50 border border-slate-200/40 rounded-xl">
          <p className="text-slate-400 italic text-xs">No status change logs available.</p>
        </div>
      )}
    </div>
  );
};

export default StatusHistory;

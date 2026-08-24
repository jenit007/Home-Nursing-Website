import React from 'react';

const ReportStatCard = ({ title, value, icon: Icon, colorClass = 'text-blue-600 bg-blue-50 border-blue-100/50' }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all flex items-center space-x-4">
      <div className={`p-3.5 rounded-xl border ${colorClass} shrink-0`}>
        <Icon className="h-6 w-6" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-black text-slate-800 tracking-tight mt-0.5">{value}</p>
      </div>
    </div>
  );
};

export default ReportStatCard;

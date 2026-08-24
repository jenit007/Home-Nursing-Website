import React from 'react';

const StatCard = ({ title, value, icon: Icon, colorClass = 'text-blue-600 bg-blue-50 border-blue-100/50' }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs hover:shadow-xs transition-all flex items-center space-x-4">
      <div className={`p-3 rounded-xl border ${colorClass}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{title}</p>
        <p className="text-2xl font-black text-slate-800 tracking-tight mt-0.5">{value}</p>
      </div>
    </div>
  );
};

export default StatCard;

import React from 'react';
import { Calendar } from 'lucide-react';

const DateFilter = ({ activeFilter, onChange }) => {
  const options = [
    { key: 'all', label: 'All Time' },
    { key: '7days', label: 'Last 7 Days' },
    { key: '30days', label: 'Last 30 Days' },
  ];

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-2.5">
      <div className="flex items-center space-x-1.5 text-slate-400 text-xs font-bold uppercase tracking-wider">
        <Calendar className="h-4 w-4 text-slate-400" />
        <span>Date Range:</span>
      </div>
      <div className="inline-flex bg-slate-100/80 p-1 rounded-xl border border-slate-200/60 shadow-3xs">
        {options.map((opt) => (
          <button
            key={opt.key}
            type="button"
            onClick={() => onChange(opt.key)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              activeFilter === opt.key
                ? 'bg-white text-blue-600 shadow-3xs border border-slate-200/30'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DateFilter;

import React from 'react';
import { Pencil } from 'lucide-react';

const SummaryCard = ({ title, onEdit, items = [], children }) => {
  return (
    <div className="bg-white border border-slate-200/90 rounded-2xl p-5 shadow-2xs space-y-3.5">
      {/* Header */}
      <div className="flex justify-between items-center pb-2.5 border-b border-slate-100">
        <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">{title}</h4>
        {onEdit && (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex items-center space-x-1 text-teal-600 hover:text-teal-800 text-[11px] font-bold transition-colors cursor-pointer"
          >
            <Pencil className="h-3 w-3" />
            <span>Edit</span>
          </button>
        )}
      </div>

      {/* Content */}
      <div>
        {children ? (
          children
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
            {items.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                  {item.label}
                </span>
                <p className="text-xs font-semibold text-slate-700 leading-relaxed">
                  {item.value || <span className="text-slate-300 italic font-medium">Not specified</span>}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SummaryCard;

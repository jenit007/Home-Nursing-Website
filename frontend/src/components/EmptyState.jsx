import React from 'react';
import { ClipboardList } from 'lucide-react';

const EmptyState = ({ 
  title = "No items found", 
  description = "Items will appear here once they are created.", 
  icon: Icon = ClipboardList,
  actionText,
  onActionClick
}) => {
  return (
    <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200/80 shadow-xs text-center flex flex-col items-center justify-center space-y-4">
      <div className="bg-slate-50 p-4 rounded-full text-slate-400">
        <Icon className="h-10 w-10 stroke-1.5" />
      </div>
      <div className="space-y-1">
        <h3 className="text-base font-bold text-slate-800 tracking-tight">{title}</h3>
        <p className="text-slate-500 max-w-sm mx-auto text-xs leading-relaxed">{description}</p>
      </div>
      {actionText && onActionClick && (
        <button
          onClick={onActionClick}
          className="inline-flex items-center justify-center px-4 py-2 border border-transparent rounded-xl text-xs font-semibold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 transition-all cursor-pointer shadow-xs"
        >
          {actionText}
        </button>
      )}
    </div>
  );
};

export default EmptyState;

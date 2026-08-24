import React from 'react';
import { Bell } from 'lucide-react';

const NotificationEmptyState = ({ 
  title = "No Notifications yet", 
  description = "You're all caught up! Check back later for updates regarding your home care requests." 
}) => {
  return (
    <div className="bg-white rounded-2xl p-8 md:p-12 border border-slate-200/80 shadow-xs text-center flex flex-col items-center justify-center space-y-4">
      <div className="bg-slate-50 p-4 rounded-full text-slate-400">
        <Bell className="h-9 w-9 stroke-1.5" />
      </div>
      <div className="space-y-1">
        <h3 className="text-sm font-bold text-slate-800 tracking-tight">{title}</h3>
        <p className="text-slate-500 max-w-sm mx-auto text-xs leading-relaxed font-semibold">{description}</p>
      </div>
    </div>
  );
};

export default NotificationEmptyState;

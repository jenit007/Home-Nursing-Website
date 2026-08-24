import React from 'react';
import { ShieldCheck, CalendarRange } from 'lucide-react';

const ServiceStatusCard = ({ status, startDate }) => {
  return (
    <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-5 flex items-center space-x-4 shadow-2xs">
      <div className="bg-emerald-600 text-white p-3 rounded-xl">
        <ShieldCheck className="h-6 w-6" />
      </div>
      <div className="flex-1 space-y-0.5">
        <div className="flex items-center space-x-2">
          <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wider bg-emerald-100 px-2.5 py-0.5 rounded-full">
            Care Active
          </span>
          {/* Professional status indicator - no flashing animations */}
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-600 inline-block border border-white"></span>
        </div>
        <p className="text-xs text-emerald-950 font-bold tracking-tight">
          Service is currently running smoothly.
        </p>
        {startDate && (
          <p className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1 mt-0.5">
            <CalendarRange className="h-3.5 w-3.5 shrink-0" />
            <span>Care started on {startDate}</span>
          </p>
        )}
      </div>
    </div>
  );
};

export default ServiceStatusCard;

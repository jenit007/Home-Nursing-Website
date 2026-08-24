import React from 'react';
import { ShieldAlert } from 'lucide-react';

const EmergencyNotice = () => {
  return (
    <div className="bg-rose-50 border border-rose-200 rounded-2xl p-5 md:p-6 flex items-start space-x-4 shadow-sm">
      <div className="bg-rose-100 text-rose-700 p-3 rounded-xl shrink-0">
        <ShieldAlert className="h-6 w-6 stroke-[2.5]" />
      </div>
      <div className="space-y-1.5">
        <h4 className="font-bold text-rose-950 text-sm md:text-base tracking-tight">Emergency Information</h4>
        <p className="text-rose-900 font-semibold text-xs md:text-sm leading-relaxed">
          This application is not an emergency-response service.
        </p>
        <p className="text-rose-800 text-xs md:text-sm leading-relaxed">
          For a medical emergency, contact the appropriate emergency or medical service immediately.
        </p>
      </div>
    </div>
  );
};

export default EmergencyNotice;

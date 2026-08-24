import React from 'react';
import { Stethoscope } from 'lucide-react';

const AdminServices = () => {
  return (
    <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs text-center space-y-4">
      <div className="inline-flex bg-slate-900 p-4 rounded-full text-blue-500">
        <Stethoscope className="h-10 w-10" />
      </div>
      <h2 className="text-xl font-bold text-slate-800">Care Services Configuration</h2>
      <p className="text-slate-500 max-w-md mx-auto text-sm leading-relaxed">
        Establish standard nursing services, edit description pricing, and update custom healthcare fields.
      </p>
      <div className="pt-2">
        <span className="inline-block bg-slate-100 text-slate-600 text-xs font-semibold px-4 py-2 rounded-lg border border-slate-200">
          Coming in the next development step.
        </span>
      </div>
    </div>
  );
};

export default AdminServices;

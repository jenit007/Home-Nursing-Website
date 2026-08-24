import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, ClipboardList, LayoutDashboard } from 'lucide-react';

const RequestSuccess = ({ requestId }) => {
  const navigate = useNavigate();

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200/85 p-8 text-center shadow-xs space-y-6 animate-in fade-in zoom-in-95 duration-350">
      {/* Icon Badge */}
      <div className="inline-flex bg-emerald-50 text-emerald-600 p-4 rounded-full border border-emerald-100 animate-bounce">
        <CheckCircle2 className="h-12 w-12 stroke-[1.5]" />
      </div>

      {/* Headline & Notice */}
      <div className="space-y-2">
        <h2 className="text-xl font-black text-slate-900 tracking-tight">Request Submitted Successfully</h2>
        <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
          Your home care request has been received and is now under review. A nursing coordinator will contact you shortly.
        </p>
      </div>

      {/* Request ID Display */}
      <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 space-y-1.5 max-w-xs mx-auto">
        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
          Request ID
        </span>
        <div className="font-mono text-lg font-black text-slate-800 tracking-wider">
          #{requestId}
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-slate-100" />

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={() => navigate('/user/requests')}
          className="flex-1 inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 border border-transparent rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 transition-all shadow-xs cursor-pointer"
        >
          <ClipboardList className="h-4 w-4" />
          <span>Track My Request</span>
        </button>
        <button
          onClick={() => navigate('/user/dashboard')}
          className="flex-1 inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 border border-slate-200 hover:border-slate-300 bg-white hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer"
        >
          <LayoutDashboard className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </button>
      </div>
    </div>
  );
};

export default RequestSuccess;

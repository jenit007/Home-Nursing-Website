import React, { useState } from 'react';
import { requestStatuses } from '../data/requestStatuses';
import { ShieldAlert, Check, X, AlertTriangle, PlayCircle } from 'lucide-react';

const StatusActions = ({ currentStatus, onUpdateStatus, onApprove, onReject, onCancel }) => {
  const [selectedStatus, setSelectedStatus] = useState(currentStatus);

  const handleStatusChange = (e) => {
    setSelectedStatus(e.target.value);
  };

  const handleUpdate = () => {
    onUpdateStatus(selectedStatus);
  };

  const isCancelled = currentStatus === 'Request Cancelled';

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      {/* Header */}
      <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-100/40">
        <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
          <PlayCircle className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Request Status Workflow</h3>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
            Transition request status or perform quick actions
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Quick Actions (Approve / Reject / Cancel) */}
        {!isCancelled ? (
          <div className="space-y-3">
            <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">
              Quick Operations
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Approve Button */}
              {currentStatus !== 'Staff Matching' && (
                <button
                  onClick={onApprove}
                  className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
                >
                  <Check className="h-4 w-4" />
                  <span>Approve Request</span>
                </button>
              )}

              {/* Reject Button */}
              <button
                onClick={onReject}
                className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 bg-rose-50 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-bold transition-all border border-rose-200 cursor-pointer"
              >
                <X className="h-4 w-4" />
                <span>Reject Request</span>
              </button>

              {/* Cancel Button */}
              <button
                onClick={onCancel}
                className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-200 cursor-pointer"
              >
                <AlertTriangle className="h-4 w-4" />
                <span>Cancel Request</span>
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-rose-50/50 border border-rose-100 rounded-xl p-3.5 flex items-start space-x-2.5">
            <ShieldAlert className="h-4.5 w-4.5 text-rose-700 shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              <p className="text-xs font-bold text-rose-900">Request Cancelled</p>
              <p className="text-[10px] text-rose-800 font-semibold leading-relaxed">
                This request has been cancelled or rejected. Manual status overrides can still be performed using the controls below if recovery is necessary.
              </p>
            </div>
          </div>
        )}

        <div className="h-px bg-slate-100 my-2" />

        {/* Manual Update Dropdown */}
        <div className="space-y-3">
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold">
            Manual Status Override
          </span>
          <div className="flex flex-col sm:flex-row gap-3">
            <select
              value={selectedStatus}
              onChange={handleStatusChange}
              className="flex-1 bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
            >
              {requestStatuses.map((statusObj) => (
                <option key={statusObj.key} value={statusObj.label}>
                  {statusObj.label}
                </option>
              ))}
            </select>
            <button
              onClick={handleUpdate}
              className="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
            >
              Update Status
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusActions;

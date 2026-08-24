import React, { useState } from 'react';
import { 
  Activity, 
  Phone, 
  AlertTriangle, 
  User, 
  Heart, 
  Calendar, 
  Clock, 
  ShieldAlert,
  X 
} from 'lucide-react';

const ActiveCareCard = ({ request, caregiverInfo }) => {
  const [showEmergency, setShowEmergency] = useState(false);
  const [showContact, setShowContact] = useState(false);

  const caregiverName = caregiverInfo?.name || "Sarah";
  const caregiverRole = caregiverInfo?.role || "Registered Nurse";
  const shift = request.schedule?.shift || "Morning";

  return (
    <div className="bg-emerald-500 text-white rounded-2xl p-5 md:p-6 shadow-md relative overflow-hidden space-y-4 animate-in zoom-in-95 duration-250">
      {/* Background visual element */}
      <div className="absolute right-0 top-0 translate-x-6 -translate-y-6 opacity-10">
        <Activity className="h-40 w-40" />
      </div>

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/20 pb-3">
        <div className="flex items-center space-x-2">
          <Activity className="h-5 w-5 animate-pulse" />
          <h3 className="text-sm font-black uppercase tracking-wider">Active Care Status</h3>
        </div>
        <span className="inline-flex items-center space-x-1 bg-white text-emerald-700 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
          <span>Care Active</span>
        </span>
      </div>

      {/* Active Care Details Grid */}
      <div className="relative z-10 grid grid-cols-2 gap-4 text-xs">
        <div>
          <span className="text-[9px] text-emerald-100 font-extrabold uppercase tracking-wide block">Patient</span>
          <p className="font-bold text-sm mt-0.5">{request.patientInfo?.fullName || 'N/A'}</p>
        </div>
        <div>
          <span className="text-[9px] text-emerald-100 font-extrabold uppercase tracking-wide block">Service</span>
          <p className="font-bold text-sm mt-0.5">{request.selectedService}</p>
        </div>
        <div>
          <span className="text-[9px] text-emerald-100 font-extrabold uppercase tracking-wide block">Caregiver</span>
          <p className="font-bold text-sm mt-0.5">{caregiverName} ({caregiverRole})</p>
        </div>
        <div>
          <span className="text-[9px] text-emerald-100 font-extrabold uppercase tracking-wide block">Shift</span>
          <p className="font-bold text-sm mt-0.5">{shift} shift</p>
        </div>
        <div>
          <span className="text-[9px] text-emerald-100 font-extrabold uppercase tracking-wide block">Service Start</span>
          <p className="font-bold text-sm mt-0.5">{request.schedule?.startDate || 'N/A'}</p>
        </div>
        <div>
          <span className="text-[9px] text-emerald-100 font-extrabold uppercase tracking-wide block">Service End</span>
          <p className="font-bold text-sm mt-0.5">{request.schedule?.expectedDuration || 'Until Cancelled'}</p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 flex flex-wrap gap-2 pt-2">
        <button 
          onClick={() => setShowContact(true)}
          className="flex-1 min-w-[120px] inline-flex items-center justify-center space-x-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all border border-white/10 cursor-pointer"
        >
          <Phone className="h-3.5 w-3.5" />
          <span>Contact Organization</span>
        </button>

        <button 
          onClick={() => setShowEmergency(true)}
          className="flex-1 min-w-[120px] inline-flex items-center justify-center space-x-1.5 px-3 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
        >
          <AlertTriangle className="h-3.5 w-3.5" />
          <span>Emergency Info</span>
        </button>
      </div>

      {/* MODAL: Contact Organization */}
      {showContact && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={() => setShowContact(false)} />
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-slate-200 shadow-xl relative z-10 text-slate-800 animate-in zoom-in-95 duration-200 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h4 className="font-bold text-base text-slate-900 tracking-tight">Contact CareBahrain</h4>
              <button 
                onClick={() => setShowContact(false)}
                className="text-slate-400 hover:text-slate-700 p-1 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>
            <div className="space-y-3.5 text-xs font-semibold">
              <p className="text-slate-500 leading-relaxed">
                If you need to adjust schedule details, request a shift change, or speak with Sarah's coordinator, please contact us.
              </p>
              <div className="bg-slate-50 p-3 rounded-xl border border-slate-200/50 space-y-2">
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-[10px] text-slate-400 uppercase font-black">Hotline</span>
                  <span className="font-bold">+973 1700 0000</span>
                </div>
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-[10px] text-slate-400 uppercase font-black">Support Email</span>
                  <span className="font-bold">support@carebahrain.bh</span>
                </div>
                <div className="flex justify-between items-center text-slate-700">
                  <span className="text-[10px] text-slate-400 uppercase font-black">Hours</span>
                  <span className="font-bold">24/7 Available</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                onClick={() => setShowContact(false)}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Emergency Info */}
      {showEmergency && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity" onClick={() => setShowEmergency(false)} />
          <div className="bg-white rounded-2xl p-6 max-w-md w-full border border-slate-200 shadow-xl relative z-10 text-slate-800 animate-in zoom-in-95 duration-200 space-y-4">
            <div className="flex items-center space-x-2 text-rose-600 pb-2 border-b border-slate-100">
              <ShieldAlert className="h-6 w-6 shrink-0" />
              <h4 className="font-black text-base text-rose-900 tracking-tight">CRITICAL EMERGENCY NOTICE</h4>
            </div>
            <div className="space-y-3.5 text-xs font-semibold leading-relaxed">
              <div className="bg-rose-50 border border-rose-100 text-rose-800 p-4 rounded-xl font-bold">
                "For a medical emergency, contact the appropriate emergency or medical service immediately. Do not rely on this demo application for emergency response."
              </div>
              <p className="text-slate-500">
                In the Kingdom of Bahrain, please dial the national emergency response hotline:
              </p>
              <div className="flex flex-col sm:flex-row gap-2">
                <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-200/50 text-center">
                  <span className="text-[9px] text-slate-400 uppercase font-black block">Ambulance / Police</span>
                  <span className="text-lg font-black text-slate-800">999</span>
                </div>
                <div className="flex-1 bg-slate-50 p-3 rounded-xl border border-slate-200/50 text-center">
                  <span className="text-[9px] text-slate-400 uppercase font-black block">National Traffic</span>
                  <span className="text-lg font-black text-slate-800">199</span>
                </div>
              </div>
            </div>
            <div className="flex justify-end pt-1">
              <button
                onClick={() => setShowEmergency(false)}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold rounded-xl cursor-pointer border-none shadow-xs"
              >
                I Understand
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ActiveCareCard;

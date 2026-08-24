import React from 'react';
import { User, Calendar, MapPin, ClipboardList, Clock } from 'lucide-react';

const ActiveServiceDetails = ({ request }) => {
  if (!request) return null;

  const { patientInfo, schedule, selectedService } = request;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Patient Information Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs space-y-4">
        <div className="flex items-center space-x-3 pb-3 border-b border-slate-100/40">
          <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
            <User className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Patient Information</h3>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Demographics and contact details
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs font-semibold text-slate-600">
          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Full Name</span>
            <span className="text-slate-800 font-bold text-sm">{patientInfo?.fullName || 'N/A'}</span>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Age / Gender</span>
            <span className="text-slate-800 font-bold text-sm">
              {patientInfo?.age || 'N/A'} yrs • {patientInfo?.gender || 'N/A'}
            </span>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Mobile Phone</span>
            <span className="text-slate-800 font-bold text-sm">{patientInfo?.mobile || 'N/A'}</span>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Email Address</span>
            <span className="text-slate-800 font-bold text-sm truncate block max-w-[150px]" title={patientInfo?.email}>
              {patientInfo?.email || 'N/A'}
            </span>
          </div>

          <div className="col-span-2">
            <span className="text-[9px] text-slate-400 uppercase font-black block">National ID / Nationality</span>
            <span className="text-slate-800 font-bold text-sm">{patientInfo?.nationality || 'Bahraini'}</span>
          </div>

          <div className="col-span-2">
            <span className="text-[9px] text-slate-400 uppercase font-black block">Care Address</span>
            <div className="text-slate-800 font-bold mt-0.5 flex items-start gap-1">
              <MapPin className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed">
                Flat {patientInfo?.houseNumber || 'N/A'}, Road {patientInfo?.street || 'N/A'},{' '}
                {patientInfo?.area || 'N/A'}, {patientInfo?.governorate || 'N/A'}
                {patientInfo?.landmark && ` (Near ${patientInfo.landmark})`}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Service & Schedule Section */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs space-y-4">
        <div className="flex items-center space-x-3 pb-3 border-b border-slate-100/40">
          <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
            <ClipboardList className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Service & Schedule Details</h3>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Care package parameters and scheduling
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-y-3.5 gap-x-2 text-xs font-semibold text-slate-600">
          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Care Service</span>
            <span className="text-slate-800 font-bold text-sm">{selectedService}</span>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Expected Duration</span>
            <span className="text-slate-800 font-bold text-sm">{schedule?.expectedDuration || 'N/A'}</span>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Preferred Start Date</span>
            <div className="text-slate-800 font-bold text-sm flex items-center gap-1">
              <Calendar className="h-4 w-4 text-slate-400" />
              <span>{schedule?.startDate || 'N/A'}</span>
            </div>
          </div>

          <div>
            <span className="text-[9px] text-slate-400 uppercase font-black block">Shift Timing</span>
            <span className="text-slate-800 font-bold text-sm">{schedule?.shift || 'N/A'} shift</span>
          </div>

          <div className="col-span-2">
            <span className="text-[9px] text-slate-400 uppercase font-black block">Daily Duration Hours</span>
            <div className="text-slate-800 font-bold text-sm flex items-center gap-1 mt-0.5">
              <Clock className="h-4 w-4 text-slate-400" />
              <span>
                {schedule?.duration === 'Other'
                  ? `${schedule.customHours} Hours`
                  : schedule?.duration || 'N/A'}
              </span>
            </div>
          </div>

          {request.medicalInfo?.additionalDetails && (
            <div className="col-span-2">
              <span className="text-[9px] text-slate-400 uppercase font-black block">Operational Notes</span>
              <p className="text-slate-700 font-medium leading-relaxed bg-slate-50 border border-slate-100 p-2.5 rounded-lg mt-1 font-sans">
                {request.medicalInfo.additionalDetails}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ActiveServiceDetails;

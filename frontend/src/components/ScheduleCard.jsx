import React from 'react';
import { Calendar, Clock, RotateCcw, Heart } from 'lucide-react';

const ScheduleDetailRow = ({ icon: Icon, label, value }) => {
  return (
    <div className="flex items-center space-x-3 py-2 border-b border-slate-100 last:border-b-0">
      <div className="bg-slate-100 p-1.5 rounded-lg text-slate-500 shrink-0">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">{label}</span>
        <span className="text-slate-800 text-xs font-bold">{value || 'N/A'}</span>
      </div>
    </div>
  );
};

const ScheduleCard = ({ schedule, selectedService }) => {
  if (!schedule) return null;

  const getDurationText = () => {
    if (schedule.duration === 'Other') {
      return `${schedule.customHours || 'N/A'} Hours`;
    }
    return schedule.duration || 'N/A';
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-100/40">
        <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
          <Calendar className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Service Schedule</h3>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
            Duration & Frequency Settings
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
        <ScheduleDetailRow icon={Heart} label="Selected Plan / Service" value={selectedService} />
        <ScheduleDetailRow icon={Clock} label="Service Duration" value={getDurationText()} />
        <ScheduleDetailRow icon={RotateCcw} label="Preferred Shift" value={schedule.shift} />
        <ScheduleDetailRow icon={Calendar} label="Start Date" value={schedule.startDate} />
        <ScheduleDetailRow icon={Calendar} label="Expected Total Duration" value={schedule.expectedDuration} />
      </div>
    </div>
  );
};

export default ScheduleCard;

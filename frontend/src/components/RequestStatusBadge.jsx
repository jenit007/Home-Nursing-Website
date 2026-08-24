import React from 'react';
import { getStatusConfig } from '../data/requestStatuses';
import { 
  FileText, 
  Eye, 
  FileWarning, 
  Calendar, 
  CalendarCheck, 
  FileSignature, 
  Search, 
  UserCheck, 
  Clock, 
  Activity, 
  CheckCircle2, 
  XCircle 
} from 'lucide-react';

const statusStyles = {
  submitted: {
    bg: 'bg-slate-50 text-slate-700 border-slate-200/60',
    icon: FileText,
    iconColor: 'text-slate-400'
  },
  under_review: {
    bg: 'bg-blue-50 text-blue-700 border-blue-100/40',
    icon: Eye,
    iconColor: 'text-blue-500'
  },
  documents_required: {
    bg: 'bg-amber-50 text-amber-800 border-amber-100/40',
    icon: FileWarning,
    iconColor: 'text-amber-600'
  },
  assessment_scheduled: {
    bg: 'bg-indigo-50 text-indigo-800 border-indigo-100/40',
    icon: Calendar,
    iconColor: 'text-indigo-500'
  },
  assessment_completed: {
    bg: 'bg-emerald-50 text-emerald-800 border-emerald-100/40',
    icon: CalendarCheck,
    iconColor: 'text-emerald-500'
  },
  under_approval: {
    bg: 'bg-purple-50 text-purple-800 border-purple-100/40',
    icon: FileSignature,
    iconColor: 'text-purple-500'
  },
  staff_matching: {
    bg: 'bg-sky-50 text-sky-800 border-sky-100/40',
    icon: Search,
    iconColor: 'text-sky-500'
  },
  staff_assigned: {
    bg: 'bg-violet-50 text-violet-800 border-violet-100/40',
    icon: UserCheck,
    iconColor: 'text-violet-500'
  },
  service_scheduled: {
    bg: 'bg-cyan-50 text-cyan-800 border-cyan-100/40',
    icon: Clock,
    iconColor: 'text-cyan-500'
  },
  service_active: {
    bg: 'bg-emerald-50 text-emerald-900 border-emerald-200/50',
    icon: Activity,
    iconColor: 'text-emerald-600',
    pulse: true
  },
  service_completed: {
    bg: 'bg-teal-50 text-teal-800 border-teal-100/40',
    icon: CheckCircle2,
    iconColor: 'text-teal-600'
  },
  cancelled: {
    bg: 'bg-rose-50 text-rose-800 border-rose-100/50',
    icon: XCircle,
    iconColor: 'text-rose-500'
  }
};

const RequestStatusBadge = ({ status }) => {
  const config = getStatusConfig(status);
  const style = statusStyles[config.key] || statusStyles.submitted;
  const Icon = style.icon;

  return (
    <span className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[10px] font-bold border ${style.bg}`}>
      {style.pulse && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      )}
      <Icon className={`h-3.5 w-3.5 ${style.iconColor}`} />
      <span>{config.label}</span>
    </span>
  );
};

export default RequestStatusBadge;

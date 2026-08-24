import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ClipboardList, Users, Activity, BarChart3, ArrowRight } from 'lucide-react';

const QuickActions = () => {
  const navigate = useNavigate();

  const actions = [
    {
      name: 'View New Requests',
      description: 'Review new admissions and review documents',
      path: '/admin/requests',
      icon: ClipboardList,
      color: 'bg-blue-50 text-blue-900 border-blue-100/40 hover:bg-blue-100/50'
    },
    {
      name: 'Manage Staff',
      description: 'Directory, rosters, and scheduling profiles',
      path: '/admin/staff',
      icon: Users,
      color: 'bg-violet-50 text-violet-900 border-violet-100/40 hover:bg-violet-100/50'
    },
    {
      name: 'View Active Services',
      description: 'Monitor ongoing checkins and daily nursing charts',
      path: '/admin/active-services',
      icon: Activity,
      color: 'bg-teal-50 text-teal-900 border-teal-100/40 hover:bg-teal-100/50'
    },
    {
      name: 'View Reports',
      description: 'Access statistics, logs, and quality charts',
      path: '/admin/reports',
      icon: BarChart3,
      color: 'bg-slate-50 text-slate-800 border-slate-200/50 hover:bg-slate-100/50'
    }
  ];

  return (
    <div className="space-y-3">
      <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick Actions</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {actions.map((action, idx) => {
          const Icon = action.icon;
          return (
            <button
              key={idx}
              onClick={() => navigate(action.path)}
              className={`flex flex-col justify-between text-left p-5 border rounded-2xl shadow-3xs hover:shadow-2xs transition-all cursor-pointer group ${action.color}`}
            >
              <div>
                <div className="h-9 w-9 bg-white rounded-lg flex items-center justify-center shadow-3xs group-hover:scale-105 transition-all">
                  <Icon className="h-4.5 w-4.5 stroke-1.5" />
                </div>
                <h4 className="font-bold text-xs mt-4">
                  {action.name}
                </h4>
                <p className="text-[10px] opacity-75 mt-1 leading-normal font-semibold">
                  {action.description}
                </p>
              </div>
              <div className="mt-4 flex items-center text-[10px] font-bold space-x-1">
                <span>Navigate</span>
                <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default QuickActions;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Heart, 
  Plus, 
  Calendar, 
  ClipboardList, 
  HelpCircle, 
  Info,
  ArrowRight
} from 'lucide-react';
import EmptyState from '../../components/EmptyState';
import EmergencyNotice from '../../components/EmergencyNotice';
import RequestStatusBadge from '../../components/RequestStatusBadge';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem('homeNursingRequests');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const userEmail = user?.email || 'user@example.com';
        const filtered = parsed.filter(req => req.userEmail === userEmail);
        setRequests(filtered.slice(0, 3)); // Display up to 3 most recent requests
      } catch (e) {
        console.error('Error parsing requests', e);
      }
    }
  }, [user]);

  const quickActions = [
    {
      name: 'Request Care',
      description: 'Submit a new care service request',
      path: '/user/services',
      icon: Plus,
      color: 'bg-teal-50 text-teal-800 hover:bg-teal-100/80 border-teal-100/50'
    },
    {
      name: 'My Requests',
      description: 'View schedules and active care logs',
      path: '/user/requests',
      icon: Calendar,
      color: 'bg-indigo-50 text-indigo-900 hover:bg-indigo-100/80 border-indigo-100/50'
    },
    {
      name: 'Services',
      description: 'Browse all 12 home nursing options',
      path: '/user/services',
      icon: ClipboardList,
      color: 'bg-amber-50 text-amber-900 hover:bg-amber-100/80 border-amber-100/50'
    },
    {
      name: 'Support',
      description: 'Contact coordinator or view FAQs',
      path: '/user/support',
      icon: HelpCircle,
      color: 'bg-sky-50 text-sky-900 hover:bg-sky-100/80 border-sky-100/50'
    }
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* A. Welcome Section */}
      <div className="bg-white rounded-2xl p-6 md:p-8 border border-slate-200/80 shadow-xs relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.03] text-teal-600">
          <Heart className="h-64 w-64 fill-teal-600" />
        </div>
        <div className="relative z-10 max-w-xl">
          <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
            Welcome back, {user?.name || 'Valued Patient'}!
          </h2>
          <p className="mt-2 text-slate-500 leading-relaxed text-sm">
            How can we help with your home care needs today?
          </p>
          <div className="mt-5 inline-flex items-center space-x-2 bg-teal-50 text-teal-800 text-xs font-bold px-3 py-1.5 rounded-full border border-teal-100/30">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-600 animate-pulse"></span>
            <span>Patient Portal Active</span>
          </div>
        </div>
      </div>

      {/* B. Quick Actions Cards Grid */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Quick Actions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, idx) => {
            const Icon = action.icon;
            return (
              <button
                key={idx}
                onClick={() => navigate(action.path)}
                className={`flex items-start text-left p-5 border rounded-2xl shadow-2xs hover:shadow-xs transition-all cursor-pointer group ${action.color}`}
              >
                <div className="flex flex-col h-full justify-between w-full">
                  <div>
                    <div className="h-10 w-10 bg-white/80 rounded-xl flex items-center justify-center shadow-3xs group-hover:scale-105 transition-all">
                      <Icon className="h-5 w-5 stroke-1.5" />
                    </div>
                    <h4 className="font-bold text-sm mt-4 group-hover:text-teal-950 transition-colors">
                      {action.name}
                    </h4>
                    <p className="text-xs opacity-75 mt-1.5 leading-relaxed">
                      {action.description}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center text-xs font-bold space-x-1 hover:underline">
                    <span>Go</span>
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main dashboard contents split: Active Requests vs. Important Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* C. Active Request Section (takes 2 cols on lg) */}
        <div className="lg:col-span-2 space-y-3">
          <div className="flex justify-between items-center">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Requests</h3>
            {requests.length > 0 && (
              <button
                onClick={() => navigate('/user/requests')}
                className="text-xs font-bold text-teal-600 hover:text-teal-800 transition-colors cursor-pointer border-none bg-transparent"
              >
                View All
              </button>
            )}
          </div>
          {requests.length > 0 ? (
            <div className="space-y-3">
              {requests.map((req) => (
                <div
                  key={req.requestId}
                  className="bg-white rounded-2xl border border-slate-200/80 p-4.5 shadow-2xs hover:shadow-xs transition-all flex flex-col sm:flex-row justify-between sm:items-center gap-3 cursor-pointer"
                  onClick={() => navigate('/user/requests')}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-[9px] font-mono font-bold text-slate-400 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200/40">
                        #{req.requestId}
                      </span>
                      <h4 className="text-xs font-bold text-slate-800 tracking-tight">
                        {req.selectedService}
                      </h4>
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold">
                      Patient: {req.patientInfo.fullName} • Start Date: {req.schedule.startDate}
                    </p>
                  </div>
                  <div className="flex items-center justify-between sm:justify-end gap-3">
                    <RequestStatusBadge status={req.status} />
                    <ArrowRight className="h-4 w-4 text-slate-300" />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Your current requests will appear here."
              description="Once you choose a home nursing care plan and submit your details, you can track its review progress and therapist assignments in this panel."
              icon={Calendar}
              actionText="Explore Services"
              onActionClick={() => navigate('/user/services')}
            />
          )}
        </div>

        {/* D. Important Information Card & E. Emergency Notice */}
        <div className="space-y-6">
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Information Guide</h3>
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200/80 p-6 shadow-xs space-y-4">
              <div className="flex items-center space-x-2.5 text-teal-800">
                <Info className="h-5 w-5 shrink-0" />
                <h4 className="font-bold text-sm tracking-tight">Need home nursing care?</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Choose a service and submit your care requirements. Our clinical care team will immediately review your request and contact you to schedule an initial home visit.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/user/services')}
                  className="w-full inline-flex items-center justify-center space-x-1.5 px-4 py-2 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-700 transition-all cursor-pointer"
                >
                  <span>Read Services Directory</span>
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* E. Emergency Notice Banner */}
      <div className="pt-4">
        <EmergencyNotice />
      </div>
    </div>
  );
};

export default UserDashboard;

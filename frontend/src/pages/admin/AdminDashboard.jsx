import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, 
  Eye, 
  Calendar, 
  Search, 
  Heart, 
  Users, 
  CheckCircle2, 
  ShieldAlert 
} from 'lucide-react';
import StatCard from '../../components/StatCard';
import RecentRequests from '../../components/RecentRequests';
import StatusOverview from '../../components/StatusOverview';
import QuickActions from '../../components/QuickActions';
import ActivityFeed from '../../components/ActivityFeed';

const AdminDashboard = () => {
  const { admin } = useAuth();
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // Read the latest requests from localStorage
    const loadRequests = () => {
      const saved = localStorage.getItem('homeNursingRequests');
      if (saved) {
        try {
          setRequests(JSON.parse(saved));
        } catch (e) {
          console.error('Error loading requests from localStorage', e);
        }
      }
    };

    loadRequests();

    // Listen for storage changes in other tabs
    window.addEventListener('storage', loadRequests);
    return () => window.removeEventListener('storage', loadRequests);
  }, []);

  // Compute KPIs dynamically
  const getKpiCount = (statusKeysOrLabels) => {
    return requests.filter(req => {
      const normalizedStatus = req.status.toLowerCase().trim();
      return statusKeysOrLabels.some(val => 
        normalizedStatus === val.toLowerCase().trim()
      );
    }).length;
  };

  // 1. New Requests: "Request Submitted" / key: "submitted"
  const newRequests = getKpiCount(['Request Submitted', 'submitted']);

  // 2. Under Review: "Under Review" / key: "under_review"
  const underReview = getKpiCount(['Under Review', 'under_review']);

  // 3. Assessments Today: "Home Assessment Scheduled" where the scheduled date is today
  const todayStr = new Date().toISOString().split('T')[0]; // "YYYY-MM-DD"
  const assessmentsToday = requests.filter(req => {
    const isScheduled = req.status === 'Home Assessment Scheduled' || req.status === 'assessment_scheduled';
    const isToday = req.schedule?.startDate === todayStr;
    return isScheduled && isToday;
  }).length;

  // 4. Pending Staff Assignment: "Staff Matching" / key: "staff_matching"
  const pendingStaff = getKpiCount(['Staff Matching', 'staff_matching']);

  // 5. Active Patients: "Service Active" / key: "service_active"
  const activePatients = getKpiCount(['Service Active', 'service_active']);

  // 6. Active Caregivers: Count requests with staff assigned or active service
  const activeCaregivers = getKpiCount([
    'Staff Assigned', 'staff_assigned', 
    'Service Scheduled', 'service_scheduled', 
    'Service Active', 'service_active'
  ]);

  // 7. Completed Services: "Service Completed" / key: "service_completed"
  const completedServices = getKpiCount(['Service Completed', 'service_completed']);

  // Latest 5 requests for the recent feed
  const recentRequests = [...requests]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xs border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.03] text-blue-500 pointer-events-none">
          <Calendar className="h-64 w-64" />
        </div>
        <div className="relative z-10 space-y-1">
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">
            Admin Dashboard
          </h2>
          <p className="text-slate-300 text-xs md:text-sm max-w-xl leading-relaxed">
            Monitor home care requests and service operations. Manage caregiver matches and review clinical evaluations across Bahrain governorates.
          </p>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        <StatCard 
          title="New Requests" 
          value={newRequests} 
          icon={FileText} 
          colorClass="text-slate-600 bg-slate-50 border-slate-200/50" 
        />
        <StatCard 
          title="Under Review" 
          value={underReview} 
          icon={Eye} 
          colorClass="text-blue-600 bg-blue-50 border-blue-100/50" 
        />
        <StatCard 
          title="Assessments Today" 
          value={assessmentsToday} 
          icon={Calendar} 
          colorClass="text-indigo-600 bg-indigo-50 border-indigo-100/50" 
        />
        <StatCard 
          title="Pending Staff" 
          value={pendingStaff} 
          icon={Search} 
          colorClass="text-purple-600 bg-purple-50 border-purple-100/50" 
        />
        <StatCard 
          title="Active Patients" 
          value={activePatients} 
          icon={Heart} 
          colorClass="text-emerald-600 bg-emerald-50 border-emerald-100/50" 
        />
        <StatCard 
          title="Active Caregivers" 
          value={activeCaregivers} 
          icon={Users} 
          colorClass="text-teal-600 bg-teal-50 border-teal-100/40" 
        />
        <StatCard 
          title="Completed Services" 
          value={completedServices} 
          icon={CheckCircle2} 
          colorClass="text-cyan-600 bg-cyan-50 border-cyan-100/50" 
        />
      </div>

      {/* Quick Actions Actions */}
      <QuickActions />

      {/* Two Column Layout for Table & Feeds */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Recent Requests Table (takes 2 cols on lg) */}
        <div className="lg:col-span-2">
          <RecentRequests requests={recentRequests} />
        </div>

        {/* Right Column: Status Overview & Live activity */}
        <div className="lg:col-span-1 space-y-6">
          <StatusOverview requests={requests} />
          <ActivityFeed requests={requests} />
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

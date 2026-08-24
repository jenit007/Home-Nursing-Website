import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  Eye, 
  Activity, 
  CheckCircle2, 
  XCircle, 
  BarChart3 
} from 'lucide-react';

// Reusable Components
import ReportStatCard from '../../components/ReportStatCard';
import DateFilter from '../../components/DateFilter';
import ExportButton from '../../components/ExportButton';
import StatusReport from '../../components/StatusReport';
import ServiceReport from '../../components/ServiceReport';
import CompletedServices from '../../components/CompletedServices';
import RecentActivity from '../../components/RecentActivity';

const AdminReports = () => {
  const [requests, setRequests] = useState([]);
  const [dateFilter, setDateFilter] = useState('all');

  useEffect(() => {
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

    window.addEventListener('storage', loadRequests);
    return () => window.removeEventListener('storage', loadRequests);
  }, []);

  // Filter requests based on selected date filter
  const getFilteredRequests = () => {
    if (dateFilter === 'all') return requests;
    
    const now = new Date();
    const cutoff = new Date();
    
    if (dateFilter === '7days') {
      cutoff.setDate(now.getDate() - 7);
    } else if (dateFilter === '30days') {
      cutoff.setDate(now.getDate() - 30);
    }
    
    // Set hours to midnight to include the full start day
    cutoff.setHours(0, 0, 0, 0);

    return requests.filter((req) => {
      if (!req.createdAt) return false;
      return new Date(req.createdAt) >= cutoff;
    });
  };

  const filteredRequests = getFilteredRequests();

  // Dynamic calculations from filtered list
  const totalRequests = filteredRequests.length;
  const underReview = filteredRequests.filter((r) => r.status === 'Under Review').length;
  const activeServices = filteredRequests.filter((r) => r.status === 'Service Active').length;
  const completedServicesCount = filteredRequests.filter((r) => r.status === 'Service Completed').length;
  const cancelledRequests = filteredRequests.filter((r) => r.status === 'Request Cancelled').length;

  return (
    <div className="space-y-6">
      {/* Header and Control Bar */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-2xs">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <div className="bg-blue-600 p-1.5 rounded-lg text-white">
              <BarChart3 className="h-5 w-5" />
            </div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight md:text-2xl">
              Reports & Overview
            </h2>
          </div>
          <p className="text-slate-500 text-xs font-semibold">
            View service request and home care activity summaries.
          </p>
        </div>

        {/* Date Filter & Export buttons */}
        <div className="flex flex-wrap items-center gap-3">
          <DateFilter activeFilter={dateFilter} onChange={setDateFilter} />
          <ExportButton data={filteredRequests} />
        </div>
      </div>

      {/* Summary Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        <ReportStatCard 
          title="Total Requests" 
          value={totalRequests} 
          icon={FileText} 
          colorClass="text-slate-600 bg-slate-50 border-slate-200/50" 
        />
        <ReportStatCard 
          title="Requests Under Review" 
          value={underReview} 
          icon={Eye} 
          colorClass="text-blue-600 bg-blue-50 border-blue-100/50" 
        />
        <ReportStatCard 
          title="Active Services" 
          value={activeServices} 
          icon={Activity} 
          colorClass="text-emerald-600 bg-emerald-50 border-emerald-100/50" 
        />
        <ReportStatCard 
          title="Completed Services" 
          value={completedServicesCount} 
          icon={CheckCircle2} 
          colorClass="text-teal-600 bg-teal-50 border-teal-100/40" 
        />
        <ReportStatCard 
          title="Cancelled Requests" 
          value={cancelledRequests} 
          icon={XCircle} 
          colorClass="text-rose-600 bg-rose-50 border-rose-100/50" 
        />
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left/Middle Columns: Status Breakdown and Popular Services */}
        <div className="lg:col-span-2 space-y-6">
          <StatusReport requests={filteredRequests} />
          <ServiceReport requests={filteredRequests} />
        </div>

        {/* Right Column: Live Operational Updates */}
        <div className="lg:col-span-1">
          <RecentActivity requests={filteredRequests} />
        </div>
      </div>

      {/* Full Width Bottom Column: Completed Services List */}
      <div>
        <CompletedServices requests={filteredRequests} />
      </div>
    </div>
  );
};

export default AdminReports;

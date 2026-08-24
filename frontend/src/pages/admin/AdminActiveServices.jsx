import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Heart, Users, CalendarRange } from 'lucide-react';
import StatCard from '../../components/StatCard';
import ActiveServiceCard from '../../components/ActiveServiceCard';
import ActiveServiceFilters from '../../components/ActiveServiceFilters';

const AdminActiveServices = () => {
  const navigate = useNavigate();
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState('');
  const [caregiverFilter, setCaregiverFilter] = useState('All');

  useEffect(() => {
    const loadRequests = () => {
      const saved = localStorage.getItem('homeNursingRequests');
      if (saved) {
        try {
          setRequests(JSON.parse(saved));
        } catch (e) {
          console.error('Error loading requests', e);
        }
      }
    };
    loadRequests();

    window.addEventListener('storage', loadRequests);
    return () => window.removeEventListener('storage', loadRequests);
  }, []);

  // Filter requests that are "Service Active"
  const activeRequests = requests.filter(
    (req) => req.status === 'Service Active'
  );

  // Compute metrics dynamically from active requests
  const activeServicesCount = activeRequests.length;
  const activePatientsCount = new Set(
    activeRequests.map((req) => req.patientInfo?.fullName).filter(Boolean)
  ).size;
  const assignedCaregiversCount = activeRequests.filter(
    (req) => req.assignedCaregiver
  ).length;

  // Get unique caregiver names from active requests for the dropdown filter
  const caregiversList = Array.from(
    new Set(
      activeRequests
        .map((req) => req.assignedCaregiver?.name)
        .filter(Boolean)
    )
  );

  const handleClearFilters = () => {
    setSearch('');
    setCaregiverFilter('All');
  };

  // Search filter logic
  const filteredServices = activeRequests.filter((service) => {
    const matchSearch =
      (service.requestId || '').toLowerCase().includes(search.toLowerCase()) ||
      (service.patientInfo?.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
      (service.selectedService || '').toLowerCase().includes(search.toLowerCase()) ||
      (service.assignedCaregiver?.name || '').toLowerCase().includes(search.toLowerCase());

    const matchCaregiver =
      caregiverFilter === 'All' ||
      service.assignedCaregiver?.name === caregiverFilter;

    return matchSearch && matchCaregiver;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Active Services</h2>
        <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">
          Monitor currently running home care services.
        </p>
      </div>

      {/* Service Summary KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="Active Services"
          value={activeServicesCount}
          icon={Activity}
          colorClass="text-emerald-600 bg-emerald-50 border-emerald-100/50"
        />
        <StatCard
          title="Active Patients"
          value={activePatientsCount}
          icon={Heart}
          colorClass="text-rose-600 bg-rose-50 border-rose-100/50"
        />
        <StatCard
          title="Assigned Caregivers"
          value={assignedCaregiversCount}
          icon={Users}
          colorClass="text-blue-600 bg-blue-50 border-blue-100/50"
        />
      </div>

      {/* Filters Section */}
      <ActiveServiceFilters
        search={search}
        setSearch={setSearch}
        caregiverFilter={caregiverFilter}
        setCaregiverFilter={setCaregiverFilter}
        caregiversList={caregiversList}
        onClear={handleClearFilters}
      />

      {/* Services Content / Cards List */}
      {filteredServices.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <ActiveServiceCard key={service.requestId} service={service} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-xs text-center space-y-4 max-w-lg mx-auto mt-8">
          <div className="inline-flex bg-slate-100 p-4 rounded-full text-slate-400">
            <Activity className="h-10 w-10" />
          </div>
          <h3 className="text-lg font-bold text-slate-800">No active services</h3>
          <p className="text-slate-500 max-w-md mx-auto text-xs leading-relaxed font-semibold">
            Services that have started will appear here.
          </p>
          <div className="pt-2">
            <button
              onClick={() => navigate('/admin/requests')}
              className="inline-flex items-center space-x-1.5 px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer border-none shadow-xs"
            >
              <CalendarRange className="h-4 w-4 shrink-0" />
              <span>View Service Requests</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminActiveServices;

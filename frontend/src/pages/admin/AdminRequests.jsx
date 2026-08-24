import React, { useState, useEffect } from 'react';
import { CalendarRange } from 'lucide-react';
import RequestFilters from '../../components/RequestFilters';
import AdminRequestTable from '../../components/AdminRequestTable';

const AdminRequests = () => {
  const [requests, setRequests] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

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
  }, []);

  const handleClearFilters = () => {
    setSearch('');
    setStatusFilter('All');
  };

  // Filter logic on the frontend
  const filteredRequests = requests.filter((req) => {
    const matchSearch =
      (req.requestId || '').toLowerCase().includes(search.toLowerCase()) ||
      (req.patientInfo?.fullName || '').toLowerCase().includes(search.toLowerCase()) ||
      (req.selectedService || '').toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === 'All' ||
      (req.status || '').toLowerCase().trim() === statusFilter.toLowerCase().trim();

    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">Service Requests</h2>
        <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">
          Review and manage customer home care requests.
        </p>
      </div>

      {/* Filters Section */}
      <RequestFilters
        search={search}
        setSearch={setSearch}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        onClear={handleClearFilters}
      />

      {/* Requests Table / Cards */}
      <AdminRequestTable requests={filteredRequests} />
    </div>
  );
};

export default AdminRequests;

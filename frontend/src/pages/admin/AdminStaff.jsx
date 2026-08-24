import React, { useState, useEffect } from 'react';
import { staffList } from '../../data/staff';
import StatCard from '../../components/StatCard';
import StaffFilters from '../../components/StaffFilters';
import StaffTable from '../../components/StaffTable';
import StaffCard from '../../components/StaffCard';
import StaffProfile from '../../components/StaffProfile';
import { Users, UserCheck, ClipboardCopy, UserX } from 'lucide-react';

const AdminStaff = () => {
  const [requests, setRequests] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState('All');
  const [selectedAvailability, setSelectedAvailability] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedStaff, setSelectedStaff] = useState(null);

  // Load requests from localStorage to dynamically compute caregiver availability/assignments
  const loadRequests = () => {
    const saved = localStorage.getItem('homeNursingRequests');
    if (saved) {
      try {
        setRequests(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading requests in staff list', e);
      }
    }
  };

  useEffect(() => {
    loadRequests();
    window.addEventListener('storage', loadRequests);
    return () => window.removeEventListener('storage', loadRequests);
  }, []);

  // Compute dynamic availability for staff members based on active requests
  const computedStaffList = staffList.map(staff => {
    const activeAssignments = requests.filter(r => 
      r.assignedCaregiver?.id === staff.id &&
      r.status !== 'Service Completed' &&
      r.status !== 'Request Cancelled'
    );

    let calculatedAvailability = staff.availability || 'Available';
    if (activeAssignments.length > 0) {
      calculatedAvailability = 'Assigned';
    } else if (staff.availability === 'Unavailable') {
      calculatedAvailability = 'Unavailable';
    } else {
      calculatedAvailability = 'Available';
    }

    return {
      ...staff,
      availability: calculatedAvailability
    };
  });

  // Calculate stats dynamically
  const totalStaffCount = computedStaffList.length;
  const availableCount = computedStaffList.filter(s => s.availability === 'Available').length;
  const assignedCount = computedStaffList.filter(s => s.availability === 'Assigned').length;
  const unavailableCount = computedStaffList.filter(s => s.availability === 'Unavailable').length;

  // Search and filter logic
  const filteredStaff = computedStaffList.filter(staff => {
    const q = searchQuery.toLowerCase().trim();
    const nameMatch = staff.name.toLowerCase().includes(q);
    const roleMatch = staff.role.toLowerCase().includes(q);
    const locationMatch = staff.location.toLowerCase().includes(q);
    const specMatch = staff.specializations?.some(s => s.toLowerCase().includes(q)) || false;
    const matchesSearch = !q || nameMatch || roleMatch || locationMatch || specMatch;

    const matchesRole = selectedRole === 'All' || staff.role === selectedRole;
    const matchesAvailability = selectedAvailability === 'All' || staff.availability === selectedAvailability;
    const matchesStatus = selectedStatus === 'All' || staff.employmentStatus === selectedStatus;

    return matchesSearch && matchesRole && matchesAvailability && matchesStatus;
  });

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedRole('All');
    setSelectedAvailability('All');
    setSelectedStatus('All');
  };

  const handleViewProfile = (staff) => {
    setSelectedStaff(staff);
  };

  // Find assignments for the selected staff member in the modal
  const selectedStaffAssignments = selectedStaff
    ? requests.filter(r => r.assignedCaregiver?.id === selectedStaff.id)
    : [];

  return (
    <div className="space-y-6">
      {/* Header Block */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-xs border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4 opacity-[0.03] text-blue-500 pointer-events-none">
          <Users className="h-64 w-64" />
        </div>
        <div className="relative z-10 space-y-1">
          <h2 className="text-xl font-bold tracking-tight md:text-2xl">
            Staff Management
          </h2>
          <p className="text-slate-300 text-xs md:text-sm max-w-xl leading-relaxed">
            Manage caregivers and nursing staff for home care services.
          </p>
        </div>
      </div>

      {/* Stats Counter Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Staff"
          value={totalStaffCount}
          icon={Users}
          colorClass="text-slate-600 bg-slate-50 border-slate-200/50"
        />
        <StatCard
          title="Available"
          value={availableCount}
          icon={UserCheck}
          colorClass="text-teal-600 bg-teal-50 border-teal-100/40"
        />
        <StatCard
          title="Assigned"
          value={assignedCount}
          icon={ClipboardCopy}
          colorClass="text-violet-600 bg-violet-50 border-violet-100/40"
        />
        <StatCard
          title="Unavailable"
          value={unavailableCount}
          icon={UserX}
          colorClass="text-rose-600 bg-rose-50 border-rose-100/40"
        />
      </div>

      {/* Filter and Search Panel */}
      <StaffFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedRole={selectedRole}
        setSelectedRole={setSelectedRole}
        selectedAvailability={selectedAvailability}
        setSelectedAvailability={setSelectedAvailability}
        selectedStatus={selectedStatus}
        setSelectedStatus={setSelectedStatus}
        onReset={handleResetFilters}
      />

      {/* Desktop List Table (hidden on mobile) */}
      <div className="hidden md:block">
        <StaffTable
          staffList={filteredStaff}
          onViewProfile={handleViewProfile}
        />
      </div>

      {/* Mobile Card Grid (hidden on desktop) */}
      <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
        {filteredStaff.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl border border-slate-200 p-8 text-center text-slate-500 font-bold text-xs">
            No staff members match the filters.
          </div>
        ) : (
          filteredStaff.map((staff) => (
            <StaffCard
              key={staff.id}
              staff={staff}
              onViewProfile={handleViewProfile}
            />
          ))
        )}
      </div>

      {/* Profile Detail Drawer Modal */}
      {selectedStaff && (
        <StaffProfile
          staff={selectedStaff}
          assignments={selectedStaffAssignments}
          onClose={() => setSelectedStaff(null)}
        />
      )}
    </div>
  );
};

export default AdminStaff;

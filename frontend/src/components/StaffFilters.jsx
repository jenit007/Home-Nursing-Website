import React from 'react';
import { Search, Filter, X } from 'lucide-react';

const StaffFilters = ({
  searchQuery,
  setSearchQuery,
  selectedRole,
  setSelectedRole,
  selectedAvailability,
  setSelectedAvailability,
  selectedStatus,
  setSelectedStatus,
  onReset
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-4 md:p-5 shadow-2xs space-y-4">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, role, specialization or location..."
            className="w-full bg-slate-50/50 border border-slate-200 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-700 placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:outline-hidden transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100 border-none bg-transparent cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        {/* Action button if any filter is active */}
        {(searchQuery || selectedRole !== 'All' || selectedAvailability !== 'All' || selectedStatus !== 'All') && (
          <button
            onClick={onReset}
            className="inline-flex items-center justify-center space-x-1.5 px-4 py-2.5 border border-slate-200 hover:bg-slate-50 text-slate-600 hover:text-slate-800 rounded-xl text-xs font-bold transition-all cursor-pointer bg-white"
          >
            <span>Reset Filters</span>
          </button>
        )}
      </div>

      {/* Select Dropdowns */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Role Filter */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
            Role
          </label>
          <select
            value={selectedRole}
            onChange={(e) => setSelectedRole(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
          >
            <option value="All">All Roles</option>
            <option value="Registered Nurse">Registered Nurse</option>
            <option value="Caregiver">Caregiver</option>
          </select>
        </div>

        {/* Availability Filter */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
            Availability
          </label>
          <select
            value={selectedAvailability}
            onChange={(e) => setSelectedAvailability(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
          >
            <option value="All">All Availability</option>
            <option value="Available">Available</option>
            <option value="Assigned">Assigned</option>
            <option value="Unavailable">Unavailable</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="space-y-1">
          <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
            Employment Status
          </label>
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default StaffFilters;

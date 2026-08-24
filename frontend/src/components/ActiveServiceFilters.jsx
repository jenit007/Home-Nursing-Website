import React from 'react';
import { Search, X, Users } from 'lucide-react';

const ActiveServiceFilters = ({
  search,
  setSearch,
  caregiverFilter,
  setCaregiverFilter,
  caregiversList,
  onClear
}) => {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 shadow-2xs space-y-4 sm:space-y-0 sm:flex sm:items-center sm:gap-4">
      {/* Search Input */}
      <div className="flex-1 relative">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="h-4.5 w-4.5" />
        </span>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by ID, patient, service, or caregiver..."
          className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-hidden transition-all placeholder-slate-400"
        />
        {search && (
          <button
            onClick={() => setSearch('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Caregiver Dropdown Filter */}
      <div className="w-full sm:w-64 relative">
        <select
          value={caregiverFilter}
          onChange={(e) => setCaregiverFilter(e.target.value)}
          className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:outline-hidden transition-all appearance-none cursor-pointer"
        >
          <option value="All">All Caregivers</option>
          {caregiversList.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
          <Users className="h-4 w-4" />
        </div>
      </div>

      {/* Clear Button */}
      {(search || caregiverFilter !== 'All') && (
        <button
          onClick={onClear}
          className="w-full sm:w-auto inline-flex items-center justify-center px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl transition-all cursor-pointer border-none"
        >
          Clear
        </button>
      )}
    </div>
  );
};

export default ActiveServiceFilters;

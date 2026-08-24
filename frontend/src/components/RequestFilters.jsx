import React from 'react';
import { Search, X, Filter } from 'lucide-react';
import { requestStatuses } from '../data/requestStatuses';

const RequestFilters = ({
  search,
  setSearch,
  statusFilter,
  setStatusFilter,
  onClear,
}) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1 relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by Request ID, Patient name, or Service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-slate-50 hover:bg-slate-100/60 focus:bg-white border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl pl-10 pr-4 py-2.5 text-xs font-semibold text-slate-700 focus:outline-hidden transition-all placeholder-slate-400"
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

        {/* Status Dropdown */}
        <div className="w-full md:w-64 flex items-center space-x-2">
          <div className="bg-slate-100 p-2.5 rounded-xl text-slate-500">
            <Filter className="h-4 w-4" />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-white border border-slate-200 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-700 focus:border-blue-500 focus:outline-hidden cursor-pointer"
          >
            <option value="All">All Statuses</option>
            {requestStatuses.map((statusObj) => (
              <option key={statusObj.key} value={statusObj.label}>
                {statusObj.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters Button (conditional) */}
        {(search || statusFilter !== 'All') && (
          <button
            onClick={onClear}
            className="inline-flex items-center justify-center space-x-1.5 px-4.5 py-2.5 border border-slate-200 hover:bg-slate-50 rounded-xl text-xs font-bold text-slate-600 transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
            <span>Clear Filters</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default RequestFilters;

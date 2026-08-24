import React from 'react';
import StaffStatusBadge from './StaffStatusBadge';
import { Eye } from 'lucide-react';

const StaffTable = ({ staffList, onViewProfile }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-2xs overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200/60 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
              <th className="py-4.5 px-6">Staff</th>
              <th className="py-4.5 px-6">Role</th>
              <th className="py-4.5 px-6">Qualification</th>
              <th className="py-4.5 px-6">Experience</th>
              <th className="py-4.5 px-6">Specialization</th>
              <th className="py-4.5 px-6">Availability</th>
              <th className="py-4.5 px-6">Shift</th>
              <th className="py-4.5 px-6">Status</th>
              <th className="py-4.5 px-6 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs font-semibold text-slate-700">
            {staffList.length === 0 ? (
              <tr>
                <td colSpan="9" className="py-12 text-center text-slate-400 font-bold">
                  No staff members match the filters.
                </td>
              </tr>
            ) : (
              staffList.map((staff) => {
                const initials = staff.name ? staff.name.substring(0, 2).toUpperCase() : '??';
                
                // Color codes for active/inactive status
                const isStatusActive = staff.employmentStatus?.toLowerCase() === 'active';
                const statusBadgeClasses = isStatusActive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-100/40'
                  : 'bg-slate-100 text-slate-500 border-slate-200';

                return (
                  <tr key={staff.id} className="hover:bg-slate-50/50 transition-colors">
                    {/* Staff Name & ID */}
                    <td className="py-4 px-6">
                      <div className="flex items-center space-x-3">
                        <div className="h-9 w-9 bg-blue-50 text-blue-700 border border-blue-100/50 rounded-xl flex items-center justify-center font-black text-xs shrink-0">
                          {initials}
                        </div>
                        <div>
                          <p className="font-black text-slate-800 leading-tight">{staff.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">{staff.id}</p>
                        </div>
                      </div>
                    </td>
                    
                    {/* Role */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-wider ${
                        staff.role === 'Registered Nurse'
                          ? 'bg-blue-50 text-blue-800 border border-blue-100'
                          : 'bg-orange-50 text-orange-800 border border-orange-100'
                      }`}>
                        {staff.role}
                      </span>
                    </td>
                    
                    {/* Qualification */}
                    <td className="py-4 px-6 text-slate-600">
                      {staff.qualification || 'N/A'}
                    </td>
                    
                    {/* Experience */}
                    <td className="py-4 px-6 text-slate-600 font-bold">
                      {staff.experience}
                    </td>
                    
                    {/* Specializations */}
                    <td className="py-4 px-6 max-w-[200px]">
                      <div className="flex flex-wrap gap-1">
                        {staff.specializations ? (
                          staff.specializations.map((spec, index) => (
                            <span key={index} className="inline-block bg-slate-100/80 text-slate-600 px-1.5 py-0.5 rounded-md text-[9px] font-semibold border border-slate-200/30">
                              {spec}
                            </span>
                          ))
                        ) : (
                          <span className="text-slate-400">None</span>
                        )}
                      </div>
                    </td>
                    
                    {/* Dynamic Availability */}
                    <td className="py-4 px-6">
                      <StaffStatusBadge status={staff.availability} />
                    </td>
                    
                    {/* Shift availability */}
                    <td className="py-4 px-6 text-slate-500 font-mono text-[10px]">
                      {staff.shiftAvailability || 'N/A'}
                    </td>
                    
                    {/* Employment Status */}
                    <td className="py-4 px-6">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold border ${statusBadgeClasses}`}>
                        {staff.employmentStatus}
                      </span>
                    </td>
                    
                    {/* View Profile Action */}
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => onViewProfile(staff)}
                        className="inline-flex items-center space-x-1 px-3 py-1.5 bg-slate-50 border border-slate-200 hover:border-blue-300 hover:bg-blue-50 text-slate-700 hover:text-blue-900 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        <Eye className="h-3.5 w-3.5 text-slate-400" />
                        <span>View Profile</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StaffTable;

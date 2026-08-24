import React, { useState, useEffect } from 'react';
import { staffList } from '../data/staff';
import { Users, UserCheck, ShieldAlert, Award, Star, RefreshCw } from 'lucide-react';

const CaregiverAssignment = ({ request, assignedCaregiver, onAssignCaregiver }) => {
  const [isEditing, setIsEditing] = useState(!assignedCaregiver);
  const [selectedStaffId, setSelectedStaffId] = useState('');
  const [conflictRequest, setConflictRequest] = useState(null);

  useEffect(() => {
    setIsEditing(!assignedCaregiver);
    setSelectedStaffId(assignedCaregiver?.id || '');
  }, [assignedCaregiver]);

  useEffect(() => {
    if (!selectedStaffId || !request) {
      setConflictRequest(null);
      return;
    }

    // Load requests from localStorage
    const saved = localStorage.getItem('homeNursingRequests');
    if (!saved) {
      setConflictRequest(null);
      return;
    }

    try {
      const allRequests = JSON.parse(saved);
      
      // Find other active requests with the same assigned caregiver
      const targetRequest = request;
      const conflicts = allRequests.filter(r => {
        // Skip current request, check same caregiver, check active statuses (not completed or cancelled)
        return (
          r.requestId !== targetRequest.requestId &&
          r.assignedCaregiver?.id === selectedStaffId &&
          r.status !== 'Service Completed' &&
          r.status !== 'Request Cancelled'
        );
      });

      if (conflicts.length === 0) {
        setConflictRequest(null);
        return;
      }

      // Check date/shift overlap
      const foundConflict = conflicts.find(r => {
        if (!r.schedule || !targetRequest.schedule) return false;

        const d1 = r.schedule.startDate;
        const d2 = targetRequest.schedule.startDate;
        const s1 = r.schedule.shift;
        const s2 = targetRequest.schedule.shift;
        const dur1 = r.schedule.expectedDuration || 'Long Term';
        const dur2 = targetRequest.schedule.expectedDuration || 'Long Term';

        // Shifts overlap if they are identical OR if either is Flexible / 24 Hours
        const shiftsOverlap = 
          s1 === s2 || 
          s1 === 'Flexible' || 
          s2 === 'Flexible' || 
          s1 === '24 Hours' || 
          s2 === '24 Hours';

        if (!shiftsOverlap) return false;

        const isOngoing = (dur) => ['Long Term', 'One Month', 'Until Further Notice', 'One Week'].includes(dur);

        // Conflict cases:
        // 1. Same exact start date and overlapping shift
        if (d1 === d2) return true;

        // 2. Both requests are ongoing and overlapping shift (they will overlap eventually)
        if (isOngoing(dur1) && isOngoing(dur2)) return true;

        // 3. One is ongoing and the other starts after it on the same shift
        if (isOngoing(dur1) && new Date(d2) >= new Date(d1)) return true;
        if (isOngoing(dur2) && new Date(d1) >= new Date(d2)) return true;

        return false;
      });

      setConflictRequest(foundConflict || null);
    } catch (e) {
      console.error('Error parsing requests in conflict detection', e);
      setConflictRequest(null);
    }
  }, [selectedStaffId, request]);

  const handleAssign = () => {
    if (!selectedStaffId) {
      alert('Please select a caregiver to assign.');
      return;
    }

    if (conflictRequest) {
      alert(`Scheduling Conflict: Cannot assign this caregiver. They are already assigned to request ${conflictRequest.requestId}.`);
      return;
    }

    const staff = staffList.find(s => s.id === selectedStaffId);
    if (staff) {
      onAssignCaregiver(staff);
      setIsEditing(false);
    }
  };

  const currentCaregiver = assignedCaregiver;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3.5 border-b border-slate-100/40">
        <div className="flex items-center space-x-3">
          <div className="bg-violet-50 text-violet-700 p-2.5 rounded-xl">
            <Users className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Caregiver Assignment</h3>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Match professional nursing staff to patient
            </p>
          </div>
        </div>

        {currentCaregiver ? (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-violet-50 text-violet-800 border border-violet-100/40">
            <UserCheck className="h-3.5 w-3.5 text-violet-600" />
            <span>Caregiver Assigned</span>
          </span>
        ) : (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-slate-50 text-slate-500 border border-slate-200">
            <span>Unassigned</span>
          </span>
        )}
      </div>

      {/* Detail or Form */}
      {currentCaregiver && !isEditing ? (
        <div className="space-y-4">
          <div className="bg-slate-50/50 border border-slate-200/60 rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            {/* Avatar Placeholder */}
            <div className="h-12 w-12 rounded-xl bg-violet-600 text-white flex items-center justify-center font-bold text-lg shadow-xs shrink-0 uppercase">
              {currentCaregiver.name ? currentCaregiver.name.charAt(0) : '?'}
            </div>

            <div className="flex-1 space-y-1 min-w-0">
              <div className="flex items-center space-x-2">
                <h4 className="text-sm font-black text-slate-800 tracking-tight">{currentCaregiver.name}</h4>
                <span className="inline-flex items-center text-[9px] font-bold text-violet-800 bg-violet-50 border border-violet-100/40 px-2 py-0.5 rounded-md uppercase">
                  {currentCaregiver.role}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-y-1 gap-x-4 text-[10px] font-semibold text-slate-500">
                <p>
                  <span className="font-bold text-slate-400">Exp: </span>
                  <span className="text-slate-700 font-bold">{currentCaregiver.experience}</span>
                </p>
                <p className="truncate">
                  <span className="font-bold text-slate-400">Spec: </span>
                  <span className="text-slate-700 font-bold">{currentCaregiver.specialization || currentCaregiver.specializations?.join(', ')}</span>
                </p>
                <p>
                  <span className="font-bold text-slate-400">Languages: </span>
                  <span className="text-slate-700 font-bold">{currentCaregiver.languages}</span>
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center space-x-1.5 px-4.5 py-2 border border-slate-200 hover:border-violet-300 hover:bg-violet-50 text-slate-700 hover:text-violet-900 rounded-xl text-xs font-bold transition-all cursor-pointer"
          >
            <RefreshCw className="h-3.5 w-3.5 text-slate-400" />
            <span>Change Caregiver</span>
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wide block">
              Select Caregiver / Nurse *
            </label>
            <select
              value={selectedStaffId}
              onChange={(e) => setSelectedStaffId(e.target.value)}
              className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-violet-500 focus:outline-hidden cursor-pointer"
            >
              <option value="">-- Choose a Demo Caregiver --</option>
              {staffList.map((staff) => (
                <option key={staff.id} value={staff.id}>
                  {staff.name} - {staff.role} ({staff.specialization || staff.specializations?.join(', ')} • Exp: {staff.experience})
                </option>
              ))}
            </select>
          </div>

          {/* Scheduling Conflict Alert Block */}
          {conflictRequest && (
            <div className="bg-rose-50 border border-rose-200 p-4 rounded-xl flex items-start space-x-3 text-xs text-rose-800 animate-in fade-in duration-200">
              <ShieldAlert className="h-5 w-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-bold text-rose-900 uppercase tracking-wider">Scheduling Conflict</h4>
                <p>
                  This caregiver is already assigned to active request <strong>{conflictRequest.requestId}</strong> ({conflictRequest.selectedService}) for patient <strong>{conflictRequest.patientInfo?.fullName}</strong>.
                </p>
                <p>
                  <strong>Overlap Schedule:</strong> Starting {conflictRequest.schedule?.startDate} ({conflictRequest.schedule?.shift} shift, {conflictRequest.schedule?.expectedDuration || 'Long Term'})
                </p>
                <p className="font-bold text-rose-700 pt-0.5">
                  Overlapping assignments are not permitted. Please select an available caregiver.
                </p>
              </div>
            </div>
          )}

          {selectedStaffId && !conflictRequest && (
            <div className="bg-violet-50/40 border border-violet-100/50 p-4 rounded-xl flex items-start space-x-3.5 animate-in fade-in slide-in-from-top-1 duration-200">
              <div className="bg-violet-600 text-white p-2.5 rounded-lg shrink-0">
                <Award className="h-4.5 w-4.5" />
              </div>
              <div className="space-y-1 text-xs">
                <h4 className="font-bold text-violet-900 uppercase tracking-wider">Staff Profile Details</h4>
                {(() => {
                  const staff = staffList.find(s => s.id === selectedStaffId);
                  return staff ? (
                    <div className="text-slate-600 space-y-0.5 font-medium">
                      <p><strong className="text-slate-800">Qualification:</strong> {staff.qualification || 'N/A'}</p>
                      <p><strong className="text-slate-800">Languages:</strong> {staff.languages}</p>
                      <p><strong className="text-slate-800">Specialization:</strong> {staff.specialization || staff.specializations?.join(', ')}</p>
                      <p><strong className="text-slate-800">Experience:</strong> {staff.experience}</p>
                    </div>
                  ) : null;
                })()}
              </div>
            </div>
          )}

          <div className="flex gap-2">
            <button
              onClick={handleAssign}
              disabled={!!conflictRequest || !selectedStaffId}
              className={`inline-flex items-center space-x-1.5 px-4.5 py-2.5 rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none ${
                conflictRequest || !selectedStaffId
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-violet-600 hover:bg-violet-700 text-white'
              }`}
            >
              <span>Assign Caregiver</span>
            </button>
            {currentCaregiver && (
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CaregiverAssignment;

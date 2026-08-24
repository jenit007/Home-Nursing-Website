import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { getStatusConfig } from '../../data/requestStatuses';
import { ArrowLeft, Calendar, User, MapPin, ClipboardCheck, Eye } from 'lucide-react';
import RequestTimeline from '../../components/RequestTimeline';
import RequestDetails from '../../components/RequestDetails';
import CaregiverCard from '../../components/CaregiverCard';
import ActiveCareCard from '../../components/ActiveCareCard';
import RequestStatusBadge from '../../components/RequestStatusBadge';

const UserRequestDetails = () => {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Read latest requests from localStorage
    const saved = localStorage.getItem('homeNursingRequests');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const userEmail = user?.email || 'user@example.com';
        
        // Find request by ID and check email owner
        const found = parsed.find(
          req => req.requestId === requestId && req.userEmail === userEmail
        );
        setRequest(found || null);
      } catch (e) {
        console.error('Error parsing requests', e);
      }
    }
    setLoading(false);
  }, [requestId, user]);

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoString;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-600"></div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12 space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Request Not Found</h3>
        <p className="text-slate-500 text-xs">
          The requested service application does not exist or you do not have permission to view it.
        </p>
        <button
          onClick={() => navigate('/user/requests')}
          className="inline-flex items-center space-x-1.5 px-4.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer shadow-xs border-none"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to My Requests</span>
        </button>
      </div>
    );
  }

  const statusConfig = getStatusConfig(request.status);

  // Show CaregiverCard if status is Staff Assigned (order 8) or beyond, and request is not cancelled
  const showCaregiver = statusConfig.order >= 8 && statusConfig.key !== 'cancelled';
  
  // Show ActiveCareCard if status is Service Active (order 10)
  const showActiveCare = statusConfig.key === 'service_active';

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Back navigation & Title */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={() => navigate('/user/requests')}
          className="inline-flex items-center space-x-1.5 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors cursor-pointer self-start"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to My Requests</span>
        </button>
        <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-200/30 self-start sm:self-auto">
          Submitted: {formatDate(request.createdAt)}
        </span>
      </div>

      {/* Main Request Summary Overview */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap justify-between items-start gap-3 pb-3 border-b border-slate-100/40">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Request {request.requestId}
            </h2>
            <p className="text-xs text-slate-500 font-bold mt-0.5 uppercase tracking-wide">
              {request.selectedService}
            </p>
          </div>
          <RequestStatusBadge status={request.status} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Patient</span>
            <p className="text-slate-800 font-bold mt-0.5">{request.patientInfo?.fullName || 'N/A'}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Age {request.patientInfo?.age || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Location</span>
            <p className="text-slate-800 font-bold mt-0.5">{request.patientInfo?.area || 'N/A'}</p>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">{request.patientInfo?.governorate || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Preferred Start Date</span>
            <p className="text-slate-800 font-bold mt-0.5">{request.schedule?.startDate || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Daily duration</span>
            <p className="text-slate-800 font-bold mt-0.5">
              {request.schedule?.duration === 'Other' 
                ? `${request.schedule.customHours} Hours` 
                : request.schedule?.duration || 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Two column layouts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column: Timeline */}
        <div className="lg:col-span-1">
          <RequestTimeline currentStatus={request.status} />
        </div>

        {/* Right column: Dynamic information panels */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Service Panel */}
          {showActiveCare && (
            <ActiveCareCard request={request} />
          )}

          {/* Assigned Caregiver Panel */}
          {showCaregiver && (
            <CaregiverCard caregiverInfo={request.assignedCaregiver} />
          )}

          {/* Collapsible Information Details */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
              Request Details & Information
            </h3>
            <RequestDetails request={request} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRequestDetails;

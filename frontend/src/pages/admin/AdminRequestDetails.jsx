import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, ShieldCheck, AlertCircle, CheckCircle } from 'lucide-react';

// Subcomponents
import PatientInfoCard from '../../components/PatientInfoCard';
import MedicalInfoCard from '../../components/MedicalInfoCard';
import CareRequirementsCard from '../../components/CareRequirementsCard';
import ScheduleCard from '../../components/ScheduleCard';
import DocumentsCard from '../../components/DocumentsCard';
import StatusActions from '../../components/StatusActions';
import AssessmentCard from '../../components/AssessmentCard';
import CaregiverAssignment from '../../components/CaregiverAssignment';
import AdminNotes from '../../components/AdminNotes';
import StatusHistory from '../../components/StatusHistory';
import { createNotification } from '../../services/notificationService';
import RequestStatusBadge from '../../components/RequestStatusBadge';


const AdminRequestDetails = () => {
  const { requestId } = useParams();
  const navigate = useNavigate();
  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const loadRequest = () => {
      const saved = localStorage.getItem('homeNursingRequests');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const found = parsed.find((req) => req.requestId === requestId);
          setRequest(found || null);
        } catch (e) {
          console.error('Error loading request', e);
        }
      }
      setLoading(false);
    };
    loadRequest();
  }, [requestId]);

  const showNotification = (message) => {
    setNotification(message);
    setTimeout(() => {
      setNotification(null);
    }, 4000);
  };

  const handleNotificationsForStatusChange = (requestId, newStatus) => {
    // 1. User notifications
    let userTitle = '';
    let userMessage = '';
    let userType = 'info';

    switch (newStatus) {
      case 'Under Review':
        userTitle = 'Request Under Review';
        userMessage = `Your request #${requestId} is now under review.`;
        break;
      case 'Documents Required':
        userTitle = 'Additional Documents Required';
        userMessage = `Additional information or documents are required for request #${requestId}.`;
        userType = 'warning';
        break;
      case 'Home Assessment Scheduled':
        userTitle = 'Home Assessment Scheduled';
        userMessage = `Your home assessment for request #${requestId} has been scheduled.`;
        break;
      case 'Staff Assigned':
        userTitle = 'Caregiver Assigned';
        userMessage = `A caregiver has been assigned to request #${requestId}.`;
        userType = 'success';
        break;
      case 'Service Scheduled':
        userTitle = 'Service Scheduled';
        userMessage = `Your home care service for request #${requestId} has been scheduled.`;
        break;
      case 'Service Active':
        userTitle = 'Service Started';
        userMessage = `Your home care service for request #${requestId} is now active.`;
        userType = 'success';
        break;
      case 'Service Completed':
        userTitle = 'Service Completed';
        userMessage = `Your home care service for request #${requestId} has been completed.`;
        userType = 'success';
        break;
      case 'Request Cancelled':
        userTitle = 'Request Cancelled';
        userMessage = `Your service request #${requestId} has been cancelled.`;
        userType = 'warning';
        break;
      default:
        break;
    }

    if (userTitle) {
      createNotification({
        recipientRole: 'user',
        requestId,
        title: userTitle,
        message: userMessage,
        type: userType
      });
    }

    // 2. Admin notifications (concise)
    let adminTitle = '';
    let adminMessage = '';

    switch (newStatus) {
      case 'Home Assessment Scheduled':
        adminTitle = 'Assessment Scheduled';
        adminMessage = `Assessment scheduled for request #${requestId}.`;
        break;
      case 'Staff Assigned':
        adminTitle = 'Caregiver Assigned';
        adminMessage = `Caregiver assigned to request #${requestId}.`;
        break;
      case 'Service Completed':
        adminTitle = 'Service Completed';
        adminMessage = `Service completed for request #${requestId}.`;
        break;
      default:
        break;
    }

    if (adminTitle) {
      createNotification({
        recipientRole: 'admin',
        requestId,
        title: adminTitle,
        message: adminMessage,
        type: 'info'
      });
    }
  };

  const updateRequestInStorage = (updatedReq) => {
    const saved = localStorage.getItem('homeNursingRequests');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const index = parsed.findIndex((r) => r.requestId === requestId);
        if (index !== -1) {
          const oldStatus = request?.status;
          const newStatus = updatedReq.status;

          parsed[index] = updatedReq;
          localStorage.setItem('homeNursingRequests', JSON.stringify(parsed));
          setRequest(updatedReq);

          // Trigger notifications if status changed
          if (oldStatus !== newStatus) {
            handleNotificationsForStatusChange(updatedReq.requestId, newStatus);
          }

          // Dispatch storage event to update other pages/tabs
          window.dispatchEvent(new Event('storage'));
        }
      } catch (e) {
        console.error('Error saving request update', e);
      }
    }
  };

  const handleUpdateStatus = (newStatus) => {
    if (!request) return;
    
    // Ensure we don't duplicate identical consecutive status updates
    if (request.status === newStatus) {
      showNotification('Request is already in this status.');
      return;
    }

    const timestamp = new Date().toISOString();
    
    // Create new status event
    const newEvent = {
      status: newStatus,
      timestamp,
    };

    // Get existing history or initialize it
    const existingHistory = request.statusHistory || [
      { status: 'Request Submitted', timestamp: request.createdAt }
    ];

    const updatedReq = {
      ...request,
      status: newStatus,
      updatedAt: timestamp,
      statusHistory: [...existingHistory, newEvent]
    };

    updateRequestInStorage(updatedReq);
    showNotification('Request status updated successfully.');
  };

  const handleApprove = () => {
    handleUpdateStatus('Staff Matching');
  };

  const handleReject = () => {
    if (window.confirm('Are you sure you want to reject this request? This will mark it as Request Cancelled.')) {
      handleUpdateStatus('Request Cancelled');
    }
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel this request?')) {
      if (!request) return;
      const timestamp = new Date().toISOString();
      const newEvent = {
        status: 'Request Cancelled',
        timestamp,
      };

      const existingHistory = request.statusHistory || [
        { status: 'Request Submitted', timestamp: request.createdAt }
      ];

      const updatedReq = {
        ...request,
        status: 'Request Cancelled',
        cancelledAt: timestamp,
        updatedAt: timestamp,
        statusHistory: [...existingHistory, newEvent]
      };

      updateRequestInStorage(updatedReq);
      showNotification('Request status updated successfully.');
    }
  };

  const handleScheduleAssessment = (assessmentDetails) => {
    if (!request) return;
    const timestamp = new Date().toISOString();
    const newEvent = {
      status: 'Home Assessment Scheduled',
      timestamp,
    };

    const existingHistory = request.statusHistory || [
      { status: 'Request Submitted', timestamp: request.createdAt }
    ];

    const updatedReq = {
      ...request,
      status: 'Home Assessment Scheduled',
      assessmentDetails,
      updatedAt: timestamp,
      statusHistory: [...existingHistory, newEvent]
    };

    updateRequestInStorage(updatedReq);
    showNotification('Home assessment scheduled successfully.');
  };

  const handleCompleteAssessment = () => {
    handleUpdateStatus('Home Assessment Completed');
  };

  const handleAssignCaregiver = (caregiver) => {
    if (!request) return;
    const timestamp = new Date().toISOString();
    const newEvent = {
      status: 'Staff Assigned',
      timestamp,
    };

    const existingHistory = request.statusHistory || [
      { status: 'Request Submitted', timestamp: request.createdAt }
    ];

    const updatedReq = {
      ...request,
      status: 'Staff Assigned',
      assignedCaregiver: caregiver,
      updatedAt: timestamp,
      statusHistory: [...existingHistory, newEvent]
    };

    updateRequestInStorage(updatedReq);
    showNotification(`Caregiver ${caregiver.name} assigned successfully.`);
  };

  const handleToggleReviewed = (checked) => {
    if (!request) return;
    const updatedReq = {
      ...request,
      documentsReviewed: checked,
      updatedAt: new Date().toISOString(),
    };
    updateRequestInStorage(updatedReq);
    showNotification(checked ? 'Documents marked as reviewed.' : 'Documents review state reset.');
  };

  const handleSaveNotes = (adminNotes) => {
    if (!request) return;
    const updatedReq = {
      ...request,
      adminNotes,
      updatedAt: new Date().toISOString(),
    };
    updateRequestInStorage(updatedReq);
    showNotification('Admin notes updated.');
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!request) {
    return (
      <div className="max-w-2xl mx-auto text-center py-12 space-y-4">
        <h3 className="text-lg font-bold text-slate-800">Request Not Found</h3>
        <p className="text-slate-500 text-xs font-semibold">
          The requested service application does not exist or has been deleted.
        </p>
        <button
          onClick={() => navigate('/admin/requests')}
          className="inline-flex items-center space-x-1.5 px-4.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer border-none"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Requests</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Back Button & Top Meta */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={() => navigate('/admin/requests')}
          className="inline-flex items-center space-x-1.5 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors cursor-pointer self-start"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Requests</span>
        </button>
        <div className="flex flex-wrap gap-2 text-[10px] font-mono font-bold text-slate-400">
          <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/50">
            Created: {formatDate(request.createdAt)}
          </span>
          {request.updatedAt && (
            <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/50">
              Updated: {formatDate(request.updatedAt)}
            </span>
          )}
        </div>
      </div>

      {/* Floating Success Banner */}
      {notification && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center space-x-3 text-emerald-800 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
          <span className="text-xs font-bold">{notification}</span>
        </div>
      )}

      {/* Hero Overview Card */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-4">
        <div className="flex flex-wrap justify-between items-start gap-3 pb-3 border-b border-slate-100/40">
          <div>
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Service Request Details
            </h2>
            <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-0.5 font-mono">
              ID: {request.requestId}
            </p>
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <span className="text-[9px] text-slate-400 uppercase tracking-widest font-black">Current Status</span>
            <RequestStatusBadge status={request.status} />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-slate-700">
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Patient</span>
            <p className="text-slate-800 font-bold mt-0.5">{request.patientInfo?.fullName || 'N/A'}</p>
            <p className="text-[10px] text-slate-400 mt-0.5">Age {request.patientInfo?.age || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Service Plan</span>
            <p className="text-slate-800 font-bold mt-0.5">{request.selectedService}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Preferred Start</span>
            <p className="text-slate-800 font-bold mt-0.5">{request.schedule?.startDate || 'N/A'}</p>
          </div>
          <div>
            <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Daily Duration</span>
            <p className="text-slate-800 font-bold mt-0.5">
              {request.schedule?.duration === 'Other'
                ? `${request.schedule.customHours} Hours`
                : request.schedule?.duration || 'N/A'}
            </p>
          </div>
        </div>
      </div>

      {/* Two Column details layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Client Data (Takes 2 cols on lg) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Patient Details */}
          <PatientInfoCard patientInfo={request.patientInfo} />

          {/* Medical Details */}
          <MedicalInfoCard medicalInfo={request.medicalInfo} />

          {/* Care Requirements */}
          <CareRequirementsCard careRequirements={request.careRequirements} />

          {/* Schedule */}
          <ScheduleCard schedule={request.schedule} selectedService={request.selectedService} />

          {/* Documents */}
          <DocumentsCard
            documents={request.documents}
            isReviewed={request.documentsReviewed}
            onToggleReviewed={handleToggleReviewed}
          />
        </div>

        {/* Right Column: Workflow Actions */}
        <div className="lg:col-span-1 space-y-6">
          {/* Status Actions */}
          <StatusActions
            currentStatus={request.status}
            onUpdateStatus={handleUpdateStatus}
            onApprove={handleApprove}
            onReject={handleReject}
            onCancel={handleCancel}
          />

          {/* Home Assessment Scheduling */}
          <AssessmentCard
            assessment={request.assessmentDetails}
            currentStatus={request.status}
            onScheduleAssessment={handleScheduleAssessment}
            onCompleteAssessment={handleCompleteAssessment}
          />

          {/* Caregiver matching */}
          <CaregiverAssignment
            request={request}
            assignedCaregiver={request.assignedCaregiver}
            onAssignCaregiver={handleAssignCaregiver}
          />

          {/* Internal Notes */}
          <AdminNotes notes={request.adminNotes} onSaveNotes={handleSaveNotes} />

          {/* History Log */}
          <StatusHistory
            history={
              request.statusHistory || [
                { status: 'Request Submitted', timestamp: request.createdAt },
              ]
            }
          />
        </div>
      </div>
    </div>
  );
};

export default AdminRequestDetails;

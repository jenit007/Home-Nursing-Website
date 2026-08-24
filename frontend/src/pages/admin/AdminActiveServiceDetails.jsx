import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, AlertTriangle, ShieldCheck, Heart } from 'lucide-react';
import ActiveServiceDetails from '../../components/ActiveServiceDetails';
import CaregiverSummary from '../../components/CaregiverSummary';
import ServiceNotes from '../../components/ServiceNotes';
import ServiceStatusCard from '../../components/ServiceStatusCard';
import { createNotification } from '../../services/notificationService';


const AdminActiveServiceDetails = () => {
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
    if (newStatus === 'Service Completed') {
      createNotification({
        recipientRole: 'user',
        requestId,
        title: 'Service Completed',
        message: `Your home care service for request #${requestId} has been completed.`,
        type: 'success'
      });
      createNotification({
        recipientRole: 'admin',
        requestId,
        title: 'Service Completed',
        message: `Service completed for request #${requestId}.`,
        type: 'success'
      });
    } else if (newStatus === 'Request Cancelled') {
      createNotification({
        recipientRole: 'user',
        requestId,
        title: 'Request Cancelled',
        message: `Your service request #${requestId} has been cancelled.`,
        type: 'warning'
      });
    }
  };

  const updateRequestInStorage = (updatedReq, callback) => {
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
          if (callback) callback();
        }
      } catch (e) {
        console.error('Error saving request update', e);
      }
    }
  };

  // Complete Service
  const handleMarkCompleted = () => {
    if (!request) return;
    if (window.confirm('Are you sure you want to mark this service as completed? This will end the active care sessions.')) {
      const timestamp = new Date().toISOString();
      const newEvent = {
        status: 'Service Completed',
        timestamp,
      };

      const existingHistory = request.statusHistory || [
        { status: 'Request Submitted', timestamp: request.createdAt }
      ];

      const updatedReq = {
        ...request,
        status: 'Service Completed',
        updatedAt: timestamp,
        statusHistory: [...existingHistory, newEvent]
      };

      updateRequestInStorage(updatedReq, () => {
        showNotification('Service marked completed successfully.');
        setTimeout(() => {
          navigate('/admin/active-services');
        }, 1500);
      });
    }
  };

  // Cancel Service
  const handleCancelService = () => {
    if (!request) return;
    if (window.confirm('Are you sure you want to cancel this active service? This action is not reversible.')) {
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
        updatedAt: timestamp,
        statusHistory: [...existingHistory, newEvent]
      };

      updateRequestInStorage(updatedReq, () => {
        showNotification('Service cancelled successfully.');
        setTimeout(() => {
          navigate('/admin/active-services');
        }, 1500);
      });
    }
  };

  // Save operational notes
  const handleSaveNotes = (newNotes) => {
    if (!request) return;
    const updatedReq = {
      ...request,
      serviceNotes: newNotes,
      updatedAt: new Date().toISOString()
    };
    updateRequestInStorage(updatedReq, () => {
      // The ServiceNotes component has its own success indicator, but let's make sure it is updated.
    });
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
        <h3 className="text-lg font-bold text-slate-800">Active Service Not Found</h3>
        <p className="text-slate-500 text-xs font-semibold">
          The requested care service does not exist or is not active.
        </p>
        <button
          onClick={() => navigate('/admin/active-services')}
          className="inline-flex items-center space-x-1.5 px-4.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-all cursor-pointer border-none"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Active Services</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Bar with back button */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <button
          onClick={() => navigate('/admin/active-services')}
          className="inline-flex items-center space-x-1.5 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors cursor-pointer self-start"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Active Services</span>
        </button>

        <span className="text-[10px] font-mono font-bold text-slate-400 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200/50 self-start sm:self-auto">
          Request ID: {request.requestId}
        </span>
      </div>

      {/* Floating Notification */}
      {notification && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center space-x-3 text-emerald-800 shadow-sm animate-in fade-in slide-in-from-top-2 duration-300">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span className="text-xs font-bold">{notification}</span>
        </div>
      )}

      {/* Title block */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <Heart className="h-5 w-5 text-emerald-600 animate-pulse" />
            <h2 className="text-xl font-black text-slate-900 tracking-tight">
              Active Care Service Details
            </h2>
          </div>
          <p className="text-xs text-slate-500 font-bold mt-1 uppercase tracking-wider">
            Patient: {request.patientInfo?.fullName} • {request.selectedService}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Service status indicator */}
          <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-50 text-emerald-900 border border-emerald-200">
            <span className="h-2 w-2 rounded-full bg-emerald-600"></span>
            <span>Care Active</span>
          </span>
        </div>
      </div>

      {/* Three Column Info Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Details (Patient & Service) - Takes 2 cols */}
        <div className="lg:col-span-2 space-y-6">
          {/* Detailed Patient and Schedule Components */}
          <ActiveServiceDetails request={request} />

          {/* Service Notes text area */}
          <ServiceNotes initialNotes={request.serviceNotes} onSave={handleSaveNotes} />
        </div>

        {/* Right Panel (Status Card, Caregiver Info, Service Control) - Takes 1 col */}
        <div className="lg:col-span-1 space-y-6">
          {/* Service Status Status Card */}
          <ServiceStatusCard status={request.status} startDate={request.schedule?.startDate} />

          {/* Caregiver summary card */}
          <div>
            <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
              Caregiver Information
            </h3>
            <CaregiverSummary assignedCaregiver={request.assignedCaregiver} />
          </div>

          {/* Service Control panel */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs space-y-4">
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Service Controls</h3>
            <p className="text-[11px] font-semibold text-slate-500 leading-relaxed">
              Administrative actions to update the operational lifecycle of this care service.
            </p>

            <div className="space-y-2.5 pt-2">
              {/* Mark Completed button */}
              <button
                onClick={handleMarkCompleted}
                className="w-full inline-flex items-center justify-center space-x-2 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer border-none"
              >
                <CheckCircle2 className="h-4.5 w-4.5" />
                <span>Mark Service Completed</span>
              </button>

              {/* Cancel Service button */}
              <button
                onClick={handleCancelService}
                className="w-full inline-flex items-center justify-center space-x-2 py-3 bg-white border border-rose-200 hover:border-rose-300 hover:bg-rose-50 text-rose-800 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <AlertTriangle className="h-4.5 w-4.5 text-rose-500" />
                <span>Cancel Service</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminActiveServiceDetails;

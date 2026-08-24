import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { services } from '../data/services';
import { AlertCircle, CheckCircle2, ChevronDown, FileText } from 'lucide-react';

const ComplaintForm = ({ onSubmitSuccess }) => {
  const { user } = useAuth();
  const [userRequests, setUserRequests] = useState([]);
  const [requestIdType, setRequestIdType] = useState('select'); // 'select', 'custom', 'none'
  const [selectedRequestId, setSelectedRequestId] = useState('');
  const [customRequestId, setCustomRequestId] = useState('');
  const [selectedService, setSelectedService] = useState('');
  const [complaintType, setComplaintType] = useState('');
  const [description, setDescription] = useState('');
  
  // Status and validation states
  const [successMessage, setSuccessMessage] = useState('');
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Load requests from localStorage to link them
    const saved = localStorage.getItem('homeNursingRequests');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const filtered = parsed.filter(req => req.userEmail === user?.email);
        setUserRequests(filtered);
      } catch (e) {
        console.error('Error loading requests for complaints form', e);
      }
    }
  }, [user]);

  // When selected request changes, auto-populate service
  const handleRequestChange = (e) => {
    const val = e.target.value;
    setSelectedRequestId(val);

    if (val === 'none') {
      setRequestIdType('none');
      setSelectedService('General Support');
    } else if (val === 'custom') {
      setRequestIdType('custom');
      setSelectedService('');
    } else {
      setRequestIdType('select');
      const matched = userRequests.find(req => req.requestId === val);
      if (matched) {
        setSelectedService(matched.selectedService);
      } else {
        setSelectedService('');
      }
    }

    // Reset errors for these
    setErrors(prev => ({ ...prev, requestId: '', service: '' }));
  };

  const validate = () => {
    const newErrors = {};

    if (requestIdType === 'select' && !selectedRequestId) {
      newErrors.requestId = 'Please select a request ID';
    }

    if (requestIdType === 'custom' && !customRequestId.trim()) {
      newErrors.requestId = 'Please enter a custom Request ID';
    }

    if (!selectedService) {
      newErrors.service = 'Please select a service';
    }

    if (!complaintType) {
      newErrors.type = 'Please select a complaint type';
    }

    if (!description.trim()) {
      newErrors.description = 'Please describe your concern';
    } else if (description.trim().length < 10) {
      newErrors.description = 'Please write a description of at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    // Get values
    const finalRequestId = 
      requestIdType === 'none' 
        ? 'N/A' 
        : requestIdType === 'custom' 
          ? customRequestId.trim() 
          : selectedRequestId;

    // Load existing complaints
    let existingComplaints = [];
    const saved = localStorage.getItem('homeNursingComplaints');
    if (saved) {
      try {
        existingComplaints = JSON.parse(saved);
      } catch (err) {
        console.error('Error parsing existing complaints', err);
      }
    }

    // Generate neat sequential-style ID
    const complaintNum = 1001 + existingComplaints.length;
    const complaintId = `CMP-${complaintNum}`;

    const newComplaint = {
      id: complaintId,
      requestId: finalRequestId,
      service: selectedService,
      type: complaintType,
      description: description.trim(),
      createdAt: new Date().toISOString(),
      status: 'Submitted',
      userEmail: user?.email || 'user@example.com'
    };

    // Save
    const updated = [newComplaint, ...existingComplaints];
    localStorage.setItem('homeNursingComplaints', JSON.stringify(updated));

    // Reset Form
    setSelectedRequestId('');
    setCustomRequestId('');
    setSelectedService('');
    setComplaintType('');
    setDescription('');
    setRequestIdType('select');
    setErrors({});

    // Notify Success
    setSuccessMessage('Your complaint has been submitted successfully.');
    setTimeout(() => setSuccessMessage(''), 5000);

    // Call Parent Callback to reload complaints list
    if (onSubmitSuccess) {
      onSubmitSuccess();
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/85 p-6 shadow-2xs">
      <h3 className="text-base font-bold text-slate-800 tracking-tight mb-5 pb-2 border-b border-slate-100 flex items-center space-x-2">
        <FileText className="h-5 w-5 text-teal-600" />
        <span>Submit a Complaint</span>
      </h3>

      {successMessage && (
        <div className="mb-5 bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex items-start space-x-3 text-xs font-semibold text-emerald-800 animate-in fade-in duration-200">
          <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>{successMessage}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        
        {/* Request ID selection */}
        <div className="space-y-1">
          <label htmlFor="requestId" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Related Service Request *
          </label>
          <div className="relative">
            <select
              id="requestId"
              value={
                requestIdType === 'none' 
                  ? 'none' 
                  : requestIdType === 'custom' 
                    ? 'custom' 
                    : selectedRequestId
              }
              onChange={handleRequestChange}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all appearance-none cursor-pointer outline-hidden focus:ring-2 focus:ring-teal-500/25 ${
                errors.requestId ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-teal-500'
              }`}
            >
              <option value="">Select a request ID...</option>
              {userRequests.map((req) => (
                <option key={req.requestId} value={req.requestId}>
                  Request #{req.requestId} ({req.selectedService})
                </option>
              ))}
              <option value="none">General Support (Not related to a request)</option>
              <option value="custom">Other Request ID (Type manually)</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
              <ChevronDown className="h-4.5 w-4.5" />
            </div>
          </div>
          {errors.requestId && (
            <p className="text-[11px] font-bold text-red-600 flex items-center space-x-1 mt-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.requestId}</span>
            </p>
          )}
        </div>

        {/* Custom Request ID Input (If 'custom' selected) */}
        {requestIdType === 'custom' && (
          <div className="space-y-1 animate-in slide-in-from-top-1 duration-150">
            <label htmlFor="customRequestId" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
              Enter Request ID *
            </label>
            <input
              type="text"
              id="customRequestId"
              value={customRequestId}
              onChange={(e) => {
                setCustomRequestId(e.target.value);
                setErrors(prev => ({ ...prev, requestId: '' }));
              }}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:border-teal-500 text-sm font-semibold transition-all outline-hidden"
              placeholder="e.g. REQ-1002"
            />
          </div>
        )}

        {/* Service Type Selection */}
        <div className="space-y-1">
          <label htmlFor="service" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Service Category *
          </label>
          <div className="relative">
            <select
              id="service"
              value={selectedService}
              disabled={requestIdType === 'select' && selectedRequestId !== ''}
              onChange={(e) => {
                setSelectedService(e.target.value);
                setErrors(prev => ({ ...prev, service: '' }));
              }}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all appearance-none outline-hidden focus:ring-2 focus:ring-teal-500/25 ${
                requestIdType === 'select' && selectedRequestId !== ''
                  ? 'bg-slate-100 border-slate-200 text-slate-500 cursor-not-allowed'
                  : errors.service
                    ? 'border-red-300 focus:border-red-500 cursor-pointer'
                    : 'border-slate-200 focus:border-teal-500 cursor-pointer'
              }`}
            >
              <option value="">Select a service category...</option>
              {services.map((srv) => (
                <option key={srv.id} value={srv.name}>
                  {srv.name}
                </option>
              ))}
              <option value="General Support">General Support</option>
              <option value="Other Service">Other Service</option>
            </select>
            {!(requestIdType === 'select' && selectedRequestId !== '') && (
              <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
                <ChevronDown className="h-4.5 w-4.5" />
              </div>
            )}
          </div>
          {errors.service && (
            <p className="text-[11px] font-bold text-red-600 flex items-center space-x-1 mt-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.service}</span>
            </p>
          )}
        </div>

        {/* Complaint Type */}
        <div className="space-y-1">
          <label htmlFor="complaintType" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Complaint Type *
          </label>
          <div className="relative">
            <select
              id="complaintType"
              value={complaintType}
              onChange={(e) => {
                setComplaintType(e.target.value);
                setErrors(prev => ({ ...prev, type: '' }));
              }}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all appearance-none cursor-pointer outline-hidden focus:ring-2 focus:ring-teal-500/25 ${
                errors.type ? 'border-red-300 focus:border-red-500' : 'border-slate-200 focus:border-teal-500'
              }`}
            >
              <option value="">Select a type...</option>
              <option value="Service Issue">Service Issue</option>
              <option value="Caregiver Issue">Caregiver Issue</option>
              <option value="Scheduling Issue">Scheduling Issue</option>
              <option value="Other">Other</option>
            </select>
            <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none text-slate-400">
              <ChevronDown className="h-4.5 w-4.5" />
            </div>
          </div>
          {errors.type && (
            <p className="text-[11px] font-bold text-red-600 flex items-center space-x-1 mt-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.type}</span>
            </p>
          )}
        </div>

        {/* Description Textarea */}
        <div className="space-y-1">
          <label htmlFor="description" className="text-xs font-bold text-slate-500 uppercase tracking-wider block">
            Describe the Issue *
          </label>
          <textarea
            id="description"
            rows="3"
            value={description}
            onChange={(e) => {
              setDescription(e.target.value);
              setErrors(prev => ({ ...prev, description: '' }));
            }}
            className={`w-full px-4 py-2.5 rounded-xl border text-sm font-semibold transition-all outline-hidden resize-none focus:ring-2 focus:ring-teal-500/25 ${
              errors.description ? 'border-red-300 focus:border-red-500 bg-red-50/10' : 'border-slate-200 focus:border-teal-500 bg-slate-50/25'
            }`}
            placeholder="Please provide details about the scheduling conflict, caregiver concern or service quality issue..."
          />
          {errors.description && (
            <p className="text-[11px] font-bold text-red-600 flex items-center space-x-1 mt-1">
              <AlertCircle className="h-3 w-3 shrink-0" />
              <span>{errors.description}</span>
            </p>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center space-x-2 px-5 py-3 border border-transparent rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 active:bg-teal-800 transition-all shadow-xs cursor-pointer"
          >
            <span>Submit Complaint</span>
          </button>
        </div>

      </form>
    </div>
  );
};

export default ComplaintForm;

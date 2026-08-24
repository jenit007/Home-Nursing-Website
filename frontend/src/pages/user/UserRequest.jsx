import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { services } from '../../data/services';
import { 
  currentConditionOptions, 
  medicalConditionOptions, 
  assistanceOptions, 
  serviceDurationOptions, 
  preferredShiftOptions, 
  expectedDurationOptions,
  relationshipOptions,
  governorateOptions
} from '../../data/requestData';

import RequestStepper from '../../components/RequestStepper';
import FormSection from '../../components/FormSection';
import CheckboxGroup from '../../components/CheckboxGroup';
import SummaryCard from '../../components/SummaryCard';
import FileUpload from '../../components/FileUpload';
import RequestSuccess from '../../components/RequestSuccess';
import EmergencyNotice from '../../components/EmergencyNotice';

import { ClipboardList, ArrowLeft, ArrowRight, ShieldAlert, Heart } from 'lucide-react';
import { createNotification } from '../../services/notificationService';

const STEP_NAMES = [
  'Service',
  'Patient',
  'Medical',
  'Care',
  'Schedule',
  'Documents',
  'Review'
];

const UserRequest = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  // Step state
  const [currentStep, setCurrentStep] = useState(1);
  const [formError, setFormError] = useState('');
  const [submittedId, setSubmittedId] = useState(null);

  // Form fields state
  const [formData, setFormData] = useState({
    // Step 1: Service
    selectedService: location.state?.serviceName || '',

    // Step 2: Patient Information
    patientInfo: {
      fullName: '',
      age: '',
      gender: 'Male',
      mobile: user?.mobile || '',
      email: user?.email || '',
      nationality: user?.nationality || 'Bahraini',
      relationship: 'Parent',
      houseNumber: '',
      street: '',
      area: '',
      governorate: 'Capital Governorate',
      landmark: '',
      googleMapsUrl: ''
    },

    // Step 3: Medical Information
    medicalInfo: {
      currentConditions: [],
      medicalConditions: [],
      additionalDetails: ''
    },

    // Step 4: Care Requirements
    careRequirements: {
      assistanceList: [],
      additionalRequirements: ''
    },

    // Step 5: Shift & Schedule
    schedule: {
      duration: '12 Hours',
      customHours: '',
      shift: 'Flexible',
      startDate: '',
      expectedDuration: 'Long Term'
    },

    // Step 6: Documents
    documents: []
  });

  // Handle nested object state changes
  const updateNestedField = (section, field, value) => {
    setFormData(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  // Helper validation
  const validateStep = (step) => {
    setFormError('');
    if (step === 1) {
      if (!formData.selectedService) {
        setFormError('Please select a service before proceeding.');
        return false;
      }
    } else if (step === 2) {
      const p = formData.patientInfo;
      if (!p.fullName.trim()) {
        setFormError('Patient Full Name is required.');
        return false;
      }
      if (!p.age || isNaN(p.age) || Number(p.age) <= 0) {
        setFormError('Please enter a valid patient age.');
        return false;
      }
      if (!p.mobile.trim()) {
        setFormError('Patient mobile number is required.');
        return false;
      }
      if (!p.area.trim()) {
        setFormError('Location Area is required.');
        return false;
      }
      if (!p.governorate) {
        setFormError('Please select a Governorate.');
        return false;
      }
    } else if (step === 5) {
      const s = formData.schedule;
      if (s.duration === 'Other' && (!s.customHours || isNaN(s.customHours) || Number(s.customHours) <= 0)) {
        setFormError('Please enter the custom required hours.');
        return false;
      }
      if (!s.startDate) {
        setFormError('Please select a preferred start date.');
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handleBack = () => {
    setFormError('');
    setCurrentStep(prev => prev - 1);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (currentStep !== 7) return;

    // Generate a demo request ID (e.g. HC-10348)
    const randomNum = Math.floor(10000 + Math.random() * 90000);
    const demoId = `HC-${randomNum}`;

    // Prepare complete request packet
    const requestData = {
      requestId: demoId,
      userEmail: user?.email || 'user@example.com',
      userName: user?.name || 'Demo User',
      selectedService: formData.selectedService,
      patientInfo: formData.patientInfo,
      medicalInfo: formData.medicalInfo,
      careRequirements: formData.careRequirements,
      schedule: formData.schedule,
      documents: formData.documents.map(d => ({ name: d.name, type: d.type })),
      status: 'Request Submitted',
      createdAt: new Date().toISOString()
    };

    // Store in localStorage
    const existingRequests = JSON.parse(localStorage.getItem('homeNursingRequests') || '[]');
    existingRequests.unshift(requestData);
    localStorage.setItem('homeNursingRequests', JSON.stringify(existingRequests));

    // Create notifications for User and Admin
    createNotification({
      recipientRole: 'user',
      requestId: demoId,
      title: 'Request Submitted',
      message: `Your service request #${demoId} has been submitted successfully.`,
      type: 'success'
    });

    createNotification({
      recipientRole: 'admin',
      requestId: demoId,
      title: 'New Service Request',
      message: `A new service request #${demoId} has been submitted.`,
      type: 'info'
    });

    // Show success view
    setSubmittedId(demoId);
  };

  // If successfully submitted, render Success card
  if (submittedId) {
    return <RequestSuccess requestId={submittedId} />;
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header and Back Link */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('/user/services')}
          className="inline-flex items-center space-x-1.5 text-slate-500 hover:text-slate-800 text-xs font-bold transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </button>
        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
          Step {currentStep} of 7
        </span>
      </div>

      {/* Main card wrapper */}
      <div className="bg-white rounded-2xl border border-slate-200/85 p-5 md:p-8 shadow-xs space-y-6">
        {/* Banner header */}
        <div className="flex items-center space-x-3.5 pb-4 border-b border-slate-100">
          <div className="bg-teal-50 text-teal-700 p-2.5 rounded-xl">
            <ClipboardList className="h-5 w-5 stroke-1.5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900 tracking-tight">Request Home Care</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
              Bahrain Home Nursing Portal
            </p>
          </div>
        </div>

        {/* Stepper progress indicator */}
        <RequestStepper
          currentStep={currentStep}
          steps={STEP_NAMES}
          onStepClick={(step) => {
            // Can jump to any step <= currentStep (going back)
            if (step < currentStep) {
              setFormError('');
              setCurrentStep(step);
            }
          }}
        />

        {/* Step contents */}
        <form onSubmit={handleSubmit} className="pt-2 space-y-6">
          
          {/* STEP 1: SERVICE */}
          {currentStep === 1 && (
            <FormSection
              title="Select Care Service"
              description="Confirm or select the clinical home nursing service you require."
              error={formError}
            >
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                    Choose Nursing Service
                  </label>
                  <select
                    value={formData.selectedService}
                    onChange={(e) => setFormData({ ...formData, selectedService: e.target.value })}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden cursor-pointer"
                  >
                    <option value="">-- Choose a Service --</option>
                    {services.map((s) => (
                      <option key={s.id} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                {formData.selectedService && (
                  <div className="bg-teal-50/50 border border-teal-100/70 rounded-xl p-4 flex items-start space-x-3">
                    <div className="bg-teal-600 text-white p-2 rounded-lg mt-0.5 shrink-0">
                      <Heart className="h-4.5 w-4.5 fill-white/10" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-teal-900 uppercase tracking-wider">
                        Selected Service Info
                      </h4>
                      <p className="text-sm font-black text-teal-950 mt-0.5">{formData.selectedService}</p>
                      <p className="text-xs text-slate-500 mt-1">
                        {services.find(s => s.name === formData.selectedService)?.description || 
                          'Professional home care tailored for you.'}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </FormSection>
          )}

          {/* STEP 2: PATIENT INFORMATION */}
          {currentStep === 2 && (
            <FormSection
              title="Patient Information"
              description="Provide personal details and location of the patient receiving nursing care."
              error={formError}
            >
              <div className="space-y-5">
                <h4 className="text-[10px] font-bold text-teal-800 uppercase tracking-widest">
                  Personal Information
                </h4>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Patient Full Name *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Johnathan Smith"
                      value={formData.patientInfo.fullName}
                      onChange={(e) => updateNestedField('patientInfo', 'fullName', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Age */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Age *
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 72"
                      value={formData.patientInfo.age}
                      onChange={(e) => updateNestedField('patientInfo', 'age', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Gender */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Gender *
                    </label>
                    <select
                      value={formData.patientInfo.gender}
                      onChange={(e) => updateNestedField('patientInfo', 'gender', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden cursor-pointer"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  {/* Mobile */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +973 3900 0000"
                      value={formData.patientInfo.mobile}
                      onChange={(e) => updateNestedField('patientInfo', 'mobile', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. patient@example.com"
                      value={formData.patientInfo.email}
                      onChange={(e) => updateNestedField('patientInfo', 'email', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Nationality */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Nationality
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Bahraini"
                      value={formData.patientInfo.nationality}
                      onChange={(e) => updateNestedField('patientInfo', 'nationality', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Relationship to applicant */}
                  <div className="space-y-1 sm:col-span-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Relationship to Applicant *
                    </label>
                    <select
                      value={formData.patientInfo.relationship}
                      onChange={(e) => updateNestedField('patientInfo', 'relationship', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden cursor-pointer"
                    >
                      {relationshipOptions.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="h-px bg-slate-100 my-4" />

                <h4 className="text-[10px] font-bold text-teal-800 uppercase tracking-widest">
                  Location Details
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Building */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      House / Building Number
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Building 123"
                      value={formData.patientInfo.houseNumber}
                      onChange={(e) => updateNestedField('patientInfo', 'houseNumber', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Street */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Street / Road
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Road 45"
                      value={formData.patientInfo.street}
                      onChange={(e) => updateNestedField('patientInfo', 'street', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Area */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Area / Block *
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Adliya"
                      value={formData.patientInfo.area}
                      onChange={(e) => updateNestedField('patientInfo', 'area', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Governorate */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Governorate *
                    </label>
                    <select
                      value={formData.patientInfo.governorate}
                      onChange={(e) => updateNestedField('patientInfo', 'governorate', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden cursor-pointer"
                    >
                      {governorateOptions.map(gov => (
                        <option key={gov} value={gov}>{gov}</option>
                      ))}
                    </select>
                  </div>

                  {/* Landmark */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Landmark
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Behind Adliya Post Office"
                      value={formData.patientInfo.landmark}
                      onChange={(e) => updateNestedField('patientInfo', 'landmark', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>

                  {/* Google Maps text field */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Google Maps Location (URL or text)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. https://maps.app.goo.gl/..."
                      value={formData.patientInfo.googleMapsUrl}
                      onChange={(e) => updateNestedField('patientInfo', 'googleMapsUrl', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>
                </div>
              </div>
            </FormSection>
          )}

          {/* STEP 3: MEDICAL INFORMATION */}
          {currentStep === 3 && (
            <FormSection
              title="Medical Information"
              description="Declare current condition indicators and chronic medical histories."
              error={formError}
            >
              <div className="space-y-6">
                {/* Current condition */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Current Condition (Select all that apply)
                  </label>
                  <CheckboxGroup
                    options={currentConditionOptions}
                    selectedValues={formData.medicalInfo.currentConditions}
                    onChange={(vals) => updateNestedField('medicalInfo', 'currentConditions', vals)}
                  />
                </div>

                {/* Medical conditions */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Known Medical Conditions (Select all that apply)
                  </label>
                  <CheckboxGroup
                    options={medicalConditionOptions}
                    selectedValues={formData.medicalInfo.medicalConditions}
                    onChange={(vals) => updateNestedField('medicalInfo', 'medicalConditions', vals)}
                  />
                </div>

                {/* Textarea info */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Additional Medical Information
                  </label>
                  <textarea
                    placeholder="Enter any additional details, allergies, symptoms or history..."
                    rows={4}
                    value={formData.medicalInfo.additionalDetails}
                    onChange={(e) => updateNestedField('medicalInfo', 'additionalDetails', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                  />
                </div>

                {/* Notice banner */}
                <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3.5 flex items-start space-x-2.5">
                  <ShieldAlert className="h-4.5 w-4.5 text-blue-700 shrink-0 mt-0.5" />
                  <p className="text-[11px] text-blue-900 leading-normal font-semibold">
                    <strong>Medical Disclaimer:</strong> This portal does not diagnose or prescribe treatment. The fields represent information supplied by applicant for planning purposes.
                  </p>
                </div>
              </div>
            </FormSection>
          )}

          {/* STEP 4: CARE REQUIREMENTS */}
          {currentStep === 4 && (
            <FormSection
              title="What assistance is required?"
              description="Specify what caregiving support operations are required at home."
              error={formError}
            >
              <div className="space-y-6">
                <CheckboxGroup
                  options={assistanceOptions}
                  selectedValues={formData.careRequirements.assistanceList}
                  onChange={(vals) => updateNestedField('careRequirements', 'assistanceList', vals)}
                  gridCols="grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                />

                {/* Additional notes text-area */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Additional Care Requirements
                  </label>
                  <textarea
                    placeholder="Explain any details regarding bathing, schedules, or specific nurse skill preferences..."
                    rows={4}
                    value={formData.careRequirements.additionalRequirements}
                    onChange={(e) => updateNestedField('careRequirements', 'additionalRequirements', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-3 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                  />
                </div>

                {/* Clinical disclaimer */}
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 text-center">
                  <p className="text-[10px] text-slate-500 italic font-semibold max-w-lg mx-auto">
                    "Medical procedures are provided only by appropriately qualified healthcare personnel and according to applicable clinical requirements."
                  </p>
                </div>
              </div>
            </FormSection>
          )}

          {/* STEP 5: SHIFT & SCHEDULE */}
          {currentStep === 5 && (
            <FormSection
              title="Service Schedule"
              description="Define duration, shifts, preferred start date, and frequency."
              error={formError}
            >
              <div className="space-y-4">
                {/* Required duration */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Required Service Duration *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {serviceDurationOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateNestedField('schedule', 'duration', opt)}
                        className={`py-2 px-3 text-xs font-bold border rounded-xl cursor-pointer transition-all ${
                          formData.schedule.duration === opt
                            ? 'bg-teal-500 border-teal-500 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Custom Hours (shown if "Other" is selected) */}
                {formData.schedule.duration === 'Other' && (
                  <div className="space-y-1 max-w-xs animate-in fade-in slide-in-from-top-1 duration-200">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                      Required Hours *
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 10"
                      value={formData.schedule.customHours}
                      onChange={(e) => updateNestedField('schedule', 'customHours', e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden"
                    />
                  </div>
                )}

                {/* Preferred Shift */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Preferred Shift *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {preferredShiftOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateNestedField('schedule', 'shift', opt)}
                        className={`py-2 px-3 text-xs font-bold border rounded-xl cursor-pointer transition-all ${
                          formData.schedule.shift === opt
                            ? 'bg-teal-500 border-teal-500 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Start Date */}
                <div className="space-y-1 max-w-xs">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Start Date *
                  </label>
                  <input
                    type="date"
                    value={formData.schedule.startDate}
                    min={new Date().toISOString().split('T')[0]} // Cannot choose past dates
                    onChange={(e) => updateNestedField('schedule', 'startDate', e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-700 focus:border-teal-500 focus:outline-hidden cursor-pointer"
                  />
                </div>

                {/* Expected Duration */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wide block">
                    Expected Total Duration *
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {expectedDurationOptions.map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => updateNestedField('schedule', 'expectedDuration', opt)}
                        className={`py-2 px-3 text-xs font-bold border rounded-xl cursor-pointer transition-all ${
                          formData.schedule.expectedDuration === opt
                            ? 'bg-teal-500 border-teal-500 text-white shadow-xs'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </FormSection>
          )}

          {/* STEP 6: MEDICAL DOCUMENTS */}
          {currentStep === 6 && (
            <FormSection
              title="Medical Documents"
              description="Attach relevant physical/clinical certificates, lists, or clinical records."
              error={formError}
            >
              <FileUpload
                files={formData.documents}
                onChange={(updatedFiles) => setFormData({ ...formData, documents: updatedFiles })}
              />
            </FormSection>
          )}

          {/* STEP 7: REVIEW */}
          {currentStep === 7 && (
            <FormSection
              title="Review & Confirm Request"
              description="Examine the request details below. Once confirmed, click Submit to complete."
              error={formError}
            >
              <div className="space-y-4 pt-1">
                {/* 1. Service summary */}
                <SummaryCard title="Service Selection" onEdit={() => setCurrentStep(1)}>
                  <div className="flex items-center space-x-3 bg-teal-50/40 p-3.5 rounded-xl border border-teal-100/50">
                    <div className="bg-teal-600 text-white p-2 rounded-lg">
                      <Heart className="h-4 w-4 fill-white/10" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold text-teal-800 uppercase tracking-wide">Selected Plan</p>
                      <p className="text-sm font-black text-slate-800 mt-0.5">{formData.selectedService}</p>
                    </div>
                  </div>
                </SummaryCard>

                {/* 2. Patient details */}
                <SummaryCard title="Patient & Applicant Info" onEdit={() => setCurrentStep(2)} items={[
                  { label: "Patient Full Name", value: formData.patientInfo.fullName },
                  { label: "Age / Gender", value: `${formData.patientInfo.age} Years old (${formData.patientInfo.gender})` },
                  { label: "Mobile Number", value: formData.patientInfo.mobile },
                  { label: "Email Address", value: formData.patientInfo.email },
                  { label: "Nationality", value: formData.patientInfo.nationality },
                  { label: "Relationship to Applicant", value: formData.patientInfo.relationship },
                ]} />

                {/* 3. Location */}
                <SummaryCard title="Location" onEdit={() => setCurrentStep(2)} items={[
                  { label: "Governorate", value: formData.patientInfo.governorate },
                  { label: "Area / Block", value: formData.patientInfo.area },
                  { label: "House & Street", value: `Building ${formData.patientInfo.houseNumber || 'N/A'}, Road ${formData.patientInfo.street || 'N/A'}` },
                  { label: "Landmark", value: formData.patientInfo.landmark },
                  { label: "Google Maps Location", value: formData.patientInfo.googleMapsUrl },
                ]} />

                {/* 4. Medical info */}
                <SummaryCard title="Medical Info & Status" onEdit={() => setCurrentStep(3)}>
                  <div className="space-y-3.5">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Current Conditions
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {formData.medicalInfo.currentConditions.length > 0 ? (
                          formData.medicalInfo.currentConditions.map(c => (
                            <span key={c} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200/50">
                              {c}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400 italic font-medium">None declared</span>
                        )}
                      </div>
                    </div>

                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide font-semibold">
                        Known Diagnoses
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {formData.medicalInfo.medicalConditions.length > 0 ? (
                          formData.medicalInfo.medicalConditions.map(c => (
                            <span key={c} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2 py-0.5 rounded-md border border-slate-200/50">
                              {c}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400 italic font-medium">None declared</span>
                        )}
                      </div>
                    </div>

                    {formData.medicalInfo.additionalDetails && (
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                          Additional Details
                        </span>
                        <p className="text-xs text-slate-600 mt-1 whitespace-pre-line leading-relaxed font-semibold">
                          {formData.medicalInfo.additionalDetails}
                        </p>
                      </div>
                    )}
                  </div>
                </SummaryCard>

                {/* 5. Care assistance requirements */}
                <SummaryCard title="Care Requirements" onEdit={() => setCurrentStep(4)}>
                  <div className="space-y-3">
                    <div>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                        Assistance List
                      </span>
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {formData.careRequirements.assistanceList.length > 0 ? (
                          formData.careRequirements.assistanceList.map(c => (
                            <span key={c} className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-teal-100/50">
                              {c}
                            </span>
                          ))
                        ) : (
                          <span className="text-xs text-slate-400 italic font-medium">None declared</span>
                        )}
                      </div>
                    </div>

                    {formData.careRequirements.additionalRequirements && (
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">
                          Additional Requirements
                        </span>
                        <p className="text-xs text-slate-600 mt-1 whitespace-pre-line leading-relaxed font-semibold">
                          {formData.careRequirements.additionalRequirements}
                        </p>
                      </div>
                    )}
                  </div>
                </SummaryCard>

                {/* 6. Schedule info */}
                <SummaryCard title="Schedule Details" onEdit={() => setCurrentStep(5)} items={[
                  { label: "Shift Duration", value: formData.schedule.duration === 'Other' ? `${formData.schedule.customHours} Hours` : formData.schedule.duration },
                  { label: "Preferred Shift Type", value: formData.schedule.shift },
                  { label: "Start Date", value: formData.schedule.startDate },
                  { label: "Expected Frequency", value: formData.schedule.expectedDuration },
                ]} />

                {/* 7. Documents summary */}
                <SummaryCard title="Documents Summary" onEdit={() => setCurrentStep(6)}>
                  {formData.documents.length > 0 ? (
                    <div className="divide-y divide-slate-100">
                      {formData.documents.map((doc, idx) => (
                        <div key={idx} className="flex justify-between items-center py-1.5 text-xs text-slate-700">
                          <span className="font-bold truncate max-w-xs">{doc.name}</span>
                          <span className="text-[10px] text-teal-800 bg-teal-50/80 px-2 py-0.5 rounded-md border border-teal-100/40">
                            {doc.type}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <span className="text-xs text-slate-400 italic font-medium">No documents attached</span>
                  )}
                </SummaryCard>
              </div>
            </FormSection>
          )}

          {/* Form Actions Footer Buttons */}
          <div className="flex justify-between items-center pt-4 border-t border-slate-100">
            {/* Back Button */}
            {currentStep > 1 ? (
              <button
                type="button"
                onClick={handleBack}
                className="inline-flex items-center space-x-1.5 px-4.5 py-2.5 border border-slate-200 hover:border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Back</span>
              </button>
            ) : (
              <div />
            )}

            {/* Next / Submit Button */}
            {currentStep < 7 ? (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center space-x-1.5 px-5 py-2.5 border border-transparent rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 transition-all shadow-xs cursor-pointer"
              >
                <span>Continue</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="submit"
                className="inline-flex items-center space-x-1.5 px-6 py-2.5 border border-transparent rounded-xl text-xs font-bold text-white bg-teal-600 hover:bg-teal-700 transition-all shadow-xs cursor-pointer"
              >
                <span>Submit Service Request</span>
              </button>
            )}
          </div>
        </form>
      </div>

      {/* Emergency Disclaimer Banner */}
      <EmergencyNotice />
    </div>
  );
};

export default UserRequest;

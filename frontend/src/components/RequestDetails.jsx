import React, { useState } from 'react';
import { 
  User, 
  Activity, 
  ClipboardList, 
  Calendar, 
  FileText, 
  ChevronDown, 
  ChevronUp, 
  MapPin, 
  Phone, 
  Mail, 
  Heart,
  Clock
} from 'lucide-react';

const AccordionItem = ({ title, icon: Icon, isOpen, onClick, children }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 shadow-3xs overflow-hidden">
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-center justify-between p-4.5 text-left font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
      >
        <div className="flex items-center space-x-3">
          <div className="bg-slate-100 p-2 rounded-xl text-slate-500">
            <Icon className="h-4.5 w-4.5" />
          </div>
          <span className="text-sm font-bold tracking-tight">{title}</span>
        </div>
        {isOpen ? (
          <ChevronUp className="h-4.5 w-4.5 text-slate-400" />
        ) : (
          <ChevronDown className="h-4.5 w-4.5 text-slate-400" />
        )}
      </button>

      {isOpen && (
        <div className="p-5 border-t border-slate-100 bg-slate-50/30 text-xs font-semibold text-slate-700 space-y-4 animate-in fade-in slide-in-from-top-1 duration-150">
          {children}
        </div>
      )}
    </div>
  );
};

const DetailRow = ({ label, value }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between py-1.5 border-b border-slate-100 last:border-b-0">
      <span className="text-[10px] text-slate-400 uppercase tracking-wide">{label}</span>
      <span className="text-slate-800 mt-0.5 sm:mt-0 font-bold break-all">{value || 'N/A'}</span>
    </div>
  );
};

const RequestDetails = ({ request }) => {
  const [openSection, setOpenSection] = useState('patient');

  const toggleSection = (section) => {
    setOpenSection(openSection === section ? null : section);
  };

  const getDurationText = (schedule) => {
    if (!schedule) return 'N/A';
    if (schedule.duration === 'Other') {
      return `${schedule.customHours} Hours`;
    }
    return schedule.duration;
  };

  return (
    <div className="space-y-3">
      {/* 1. Patient Information */}
      <AccordionItem
        title="Patient Information"
        icon={User}
        isOpen={openSection === 'patient'}
        onClick={() => toggleSection('patient')}
      >
        <div className="space-y-1">
          <DetailRow label="Full Name" value={request.patientInfo?.fullName} />
          <DetailRow label="Age / Gender" value={`${request.patientInfo?.age || 'N/A'} Years old • ${request.patientInfo?.gender || 'N/A'}`} />
          <DetailRow label="Mobile Number" value={request.patientInfo?.mobile} />
          <DetailRow label="Email Address" value={request.patientInfo?.email} />
          <DetailRow label="Nationality" value={request.patientInfo?.nationality} />
          <DetailRow label="Relationship" value={request.patientInfo?.relationship} />
          
          <div className="pt-3">
            <span className="text-[9px] font-black text-teal-800 uppercase tracking-widest block mb-2">Location & Address</span>
            <DetailRow label="Governorate" value={request.patientInfo?.governorate} />
            <DetailRow label="Area / Block" value={request.patientInfo?.area} />
            <DetailRow label="Street / Road" value={request.patientInfo?.street} />
            <DetailRow label="Building / House" value={request.patientInfo?.houseNumber} />
            <DetailRow label="Landmark" value={request.patientInfo?.landmark} />
            {request.patientInfo?.googleMapsUrl && (
              <div className="flex flex-col py-1.5">
                <span className="text-[10px] text-slate-400 uppercase tracking-wide">Google Maps Link</span>
                <a 
                  href={request.patientInfo.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-teal-600 hover:text-teal-800 font-bold underline mt-1 truncate"
                >
                  {request.patientInfo.googleMapsUrl}
                </a>
              </div>
            )}
          </div>
        </div>
      </AccordionItem>

      {/* 2. Medical Information */}
      <AccordionItem
        title="Medical Information"
        icon={Activity}
        isOpen={openSection === 'medical'}
        onClick={() => toggleSection('medical')}
      >
        <div className="space-y-4">
          <div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">Current Condition Status</span>
            <div className="flex flex-wrap gap-1.5">
              {request.medicalInfo?.currentConditions?.length > 0 ? (
                request.medicalInfo.currentConditions.map(cond => (
                  <span key={cond} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-200/50">
                    {cond}
                  </span>
                ))
              ) : (
                <span className="text-slate-400 italic">No declarations made</span>
              )}
            </div>
          </div>

          <div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">Chronic or Known Diagnoses</span>
            <div className="flex flex-wrap gap-1.5">
              {request.medicalInfo?.medicalConditions?.length > 0 ? (
                request.medicalInfo.medicalConditions.map(cond => (
                  <span key={cond} className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-200/50">
                    {cond}
                  </span>
                ))
              ) : (
                <span className="text-slate-400 italic">No chronic conditions declared</span>
              )}
            </div>
          </div>

          {request.medicalInfo?.additionalDetails && (
            <div className="bg-slate-100/50 p-3 rounded-xl border border-slate-200/40">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Additional Medical Details</span>
              <p className="text-slate-700 text-xs font-semibold leading-relaxed whitespace-pre-line">
                {request.medicalInfo.additionalDetails}
              </p>
            </div>
          )}
        </div>
      </AccordionItem>

      {/* 3. Care Requirements */}
      <AccordionItem
        title="Care Requirements"
        icon={ClipboardList}
        isOpen={openSection === 'care'}
        onClick={() => toggleSection('care')}
      >
        <div className="space-y-4">
          <div>
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1.5">Requested Care Operations</span>
            <div className="flex flex-wrap gap-1.5">
              {request.careRequirements?.assistanceList?.length > 0 ? (
                request.careRequirements.assistanceList.map(item => (
                  <span key={item} className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-teal-100/30">
                    {item}
                  </span>
                ))
              ) : (
                <span className="text-slate-400 italic">No care items selected</span>
              )}
            </div>
          </div>

          {request.careRequirements?.additionalRequirements && (
            <div className="bg-slate-100/50 p-3 rounded-xl border border-slate-200/40">
              <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest block mb-1">Additional Instructions</span>
              <p className="text-slate-700 text-xs font-semibold leading-relaxed whitespace-pre-line">
                {request.careRequirements.additionalRequirements}
              </p>
            </div>
          )}
        </div>
      </AccordionItem>

      {/* 4. Schedule Details */}
      <AccordionItem
        title="Schedule & Frequency"
        icon={Calendar}
        isOpen={openSection === 'schedule'}
        onClick={() => toggleSection('schedule')}
      >
        <div className="space-y-1">
          <DetailRow label="Selected Plan" value={request.selectedService} />
          <DetailRow label="Daily Care Shift" value={`${request.schedule?.shift || 'N/A'} Shift`} />
          <DetailRow label="Daily Duration" value={getDurationText(request.schedule)} />
          <DetailRow label="Total Contract Duration" value={request.schedule?.expectedDuration} />
          <DetailRow label="Preferred Start Date" value={request.schedule?.startDate} />
        </div>
      </AccordionItem>

      {/* 5. Documents */}
      <AccordionItem
        title="Attached Clinical Documents"
        icon={FileText}
        isOpen={openSection === 'documents'}
        onClick={() => toggleSection('documents')}
      >
        {request.documents?.length > 0 ? (
          <div className="grid grid-cols-1 gap-2.5">
            {request.documents.map((doc, idx) => (
              <div 
                key={idx} 
                className="bg-white p-3 border border-slate-200/60 rounded-xl flex items-center justify-between"
              >
                <div className="flex items-center space-x-2.5 min-w-0">
                  <div className="bg-teal-50 text-teal-600 p-1.5 rounded-lg shrink-0">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div className="truncate">
                    <p className="text-slate-800 font-bold truncate text-xs">{doc.name}</p>
                    <span className="text-[9px] text-slate-400 font-semibold">{doc.type || 'Document'}</span>
                  </div>
                </div>
                <span className="text-[9px] text-emerald-700 bg-emerald-50 border border-emerald-200/20 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">
                  Uploaded
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-4 bg-slate-100/30 border border-slate-200/40 rounded-xl">
            <p className="text-slate-400 italic text-xs">No clinical documents or reports uploaded.</p>
          </div>
        )}
      </AccordionItem>
    </div>
  );
};

export default RequestDetails;

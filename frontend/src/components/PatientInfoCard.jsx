import React from 'react';
import { User, Phone, Mail, Globe, HeartHandshake, MapPin, ExternalLink } from 'lucide-react';

const InfoRow = ({ icon: Icon, label, value }) => {
  return (
    <div className="flex items-start space-x-3 py-2 border-b border-slate-100 last:border-b-0">
      <div className="bg-slate-100 p-1.5 rounded-lg text-slate-500 mt-0.5">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="flex-1 min-w-0">
        <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">{label}</span>
        <span className="text-slate-800 text-xs font-bold break-words">{value || 'N/A'}</span>
      </div>
    </div>
  );
};

const PatientInfoCard = ({ patientInfo }) => {
  if (!patientInfo) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-100/40">
        <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
          <User className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Patient Information</h3>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
            Personal & Relationship Details
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
        <InfoRow icon={User} label="Patient Full Name" value={patientInfo.fullName} />
        <InfoRow icon={User} label="Age / Gender" value={`${patientInfo.age ? `${patientInfo.age} Years old` : 'N/A'} • ${patientInfo.gender || 'N/A'}`} />
        <InfoRow icon={Phone} label="Mobile Number" value={patientInfo.mobile} />
        <InfoRow icon={Mail} label="Email Address" value={patientInfo.email} />
        <InfoRow icon={Globe} label="Nationality" value={patientInfo.nationality} />
        <InfoRow icon={HeartHandshake} label="Relationship to Applicant" value={patientInfo.relationship} />
      </div>

      {/* Address Details */}
      <div className="pt-4 border-t border-slate-100 space-y-4">
        <h4 className="text-[10px] font-black text-blue-800 uppercase tracking-widest flex items-center space-x-1.5">
          <MapPin className="h-3.5 w-3.5" />
          <span>Location & Address Details</span>
        </h4>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
          <InfoRow icon={MapPin} label="Governorate" value={patientInfo.governorate} />
          <InfoRow icon={MapPin} label="Area / Block" value={patientInfo.area} />
          <InfoRow icon={MapPin} label="Street / Road" value={patientInfo.street} />
          <InfoRow icon={MapPin} label="House / Building Number" value={patientInfo.houseNumber} />
          <InfoRow icon={MapPin} label="Landmark" value={patientInfo.landmark} />
          
          {patientInfo.googleMapsUrl && (
            <div className="flex items-start space-x-3 py-2">
              <div className="bg-teal-50 p-1.5 rounded-lg text-teal-600 mt-0.5">
                <ExternalLink className="h-3.5 w-3.5" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-bold">Google Maps Location</span>
                <a
                  href={patientInfo.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-teal-600 hover:text-teal-800 text-xs font-bold underline truncate block mt-0.5"
                >
                  {patientInfo.googleMapsUrl}
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PatientInfoCard;

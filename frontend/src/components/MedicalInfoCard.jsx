import React from 'react';
import { Activity, ShieldAlert } from 'lucide-react';

const MedicalInfoCard = ({ medicalInfo }) => {
  if (!medicalInfo) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-100/40">
        <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
          <Activity className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Medical Information</h3>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
            Declared Conditions & Symptom Indicators
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Current Condition */}
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold mb-1.5">
            Current Condition Status
          </span>
          <div className="flex flex-wrap gap-1.5">
            {medicalInfo.currentConditions?.length > 0 ? (
              medicalInfo.currentConditions.map((cond) => (
                <span
                  key={cond}
                  className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-200/60"
                >
                  {cond}
                </span>
              ))
            ) : (
              <span className="text-slate-400 text-xs italic font-semibold">No general conditions declared</span>
            )}
          </div>
        </div>

        {/* Chronic or Diagnoses */}
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold mb-1.5">
            Chronic or Known Diagnoses
          </span>
          <div className="flex flex-wrap gap-1.5">
            {medicalInfo.medicalConditions?.length > 0 ? (
              medicalInfo.medicalConditions.map((cond) => (
                <span
                  key={cond}
                  className="bg-slate-100 text-slate-700 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-slate-200/60"
                >
                  {cond}
                </span>
              ))
            ) : (
              <span className="text-slate-400 text-xs italic font-semibold">No chronic conditions declared</span>
            )}
          </div>
        </div>

        {/* Additional Info */}
        {medicalInfo.additionalDetails && (
          <div className="bg-slate-100/50 p-3.5 border border-slate-200/40 rounded-xl">
            <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold mb-1">
              Additional Medical Information
            </span>
            <p className="text-slate-700 text-xs font-semibold leading-relaxed whitespace-pre-line">
              {medicalInfo.additionalDetails}
            </p>
          </div>
        )}

        {/* Disclaimer Notice */}
        <div className="bg-blue-50/50 border border-blue-100 rounded-xl p-3.5 flex items-start space-x-2.5">
          <ShieldAlert className="h-4.5 w-4.5 text-blue-700 shrink-0 mt-0.5" />
          <p className="text-[10px] text-blue-900 leading-normal font-semibold">
            <strong>Medical Disclaimer:</strong> This portal does not diagnose or prescribe treatment. The fields represent information supplied by applicant for planning purposes.
          </p>
        </div>
      </div>
    </div>
  );
};

export default MedicalInfoCard;

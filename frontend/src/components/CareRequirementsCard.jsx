import React from 'react';
import { ClipboardList } from 'lucide-react';

const CareRequirementsCard = ({ careRequirements }) => {
  if (!careRequirements) return null;

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      <div className="flex items-center space-x-3 pb-3.5 border-b border-slate-100/40">
        <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
          <ClipboardList className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight">Care Requirements</h3>
          <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
            Requested Nursing Tasks & Preferences
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Required Assistance */}
        <div>
          <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold mb-1.5">
            Required Assistance
          </span>
          <div className="flex flex-wrap gap-1.5">
            {careRequirements.assistanceList?.length > 0 ? (
              careRequirements.assistanceList.map((item) => (
                <span
                  key={item}
                  className="bg-teal-50 text-teal-800 text-[10px] font-bold px-2.5 py-1 rounded-lg border border-teal-100/30 shadow-3xs"
                >
                  {item}
                </span>
              ))
            ) : (
              <span className="text-slate-400 text-xs italic font-semibold">No assistance options selected</span>
            )}
          </div>
        </div>

        {/* Additional Care Requirements */}
        {careRequirements.additionalRequirements && (
          <div className="bg-slate-100/50 p-3.5 border border-slate-200/40 rounded-xl">
            <span className="text-[9px] text-slate-400 uppercase tracking-widest block font-bold mb-1">
              Additional Care Requirements
            </span>
            <p className="text-slate-700 text-xs font-semibold leading-relaxed whitespace-pre-line">
              {careRequirements.additionalRequirements}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CareRequirementsCard;

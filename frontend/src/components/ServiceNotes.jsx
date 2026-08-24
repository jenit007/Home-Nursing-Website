import React, { useState, useEffect } from 'react';
import { FileText, CheckCircle2 } from 'lucide-react';

const ServiceNotes = ({ initialNotes, onSave }) => {
  const [notes, setNotes] = useState(initialNotes || '');
  const [savedMessage, setSavedMessage] = useState(false);

  useEffect(() => {
    setNotes(initialNotes || '');
  }, [initialNotes]);

  const handleSave = () => {
    onSave(notes);
    setSavedMessage(true);
    setTimeout(() => {
      setSavedMessage(false);
    }, 4500);
  };

  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-5 md:p-6 shadow-2xs space-y-4">
      <div className="flex items-center space-x-3 pb-3 border-b border-slate-100/40">
        <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
          <FileText className="h-5 w-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-800 tracking-tight text-left">Service Notes</h3>
          <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
            Operational and clinical notes for caregiver visits
          </p>
        </div>
      </div>

      {savedMessage && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 flex items-center space-x-2 text-emerald-800 animate-in fade-in slide-in-from-top-1 duration-200">
          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
          <span className="text-[11px] font-bold">Service notes saved.</span>
        </div>
      )}

      <div className="space-y-3">
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Enter operational updates, caregiver reports, special instructions or shift summaries..."
          rows={5}
          className="w-full bg-slate-50 hover:bg-slate-100/50 focus:bg-white border border-slate-200 focus:border-blue-500 rounded-xl p-3 text-xs font-semibold text-slate-700 focus:outline-hidden transition-all placeholder-slate-400"
        />

        <button
          onClick={handleSave}
          className="w-full sm:w-auto inline-flex items-center justify-center px-4.5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-xl transition-all cursor-pointer border-none shadow-xs"
        >
          Save Notes
        </button>
      </div>
    </div>
  );
};

export default ServiceNotes;

import React from 'react';
import { FileText, CheckCircle2, ShieldCheck, AlertCircle } from 'lucide-react';

const DocumentsCard = ({ documents, isReviewed, onToggleReviewed }) => {
  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-2 pb-3.5 border-b border-slate-100/40">
        <div className="flex items-center space-x-3">
          <div className="bg-blue-50 text-blue-700 p-2.5 rounded-xl">
            <FileText className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-800 tracking-tight">Uploaded Documents</h3>
            <p className="text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
              Clinical reports and guidelines
            </p>
          </div>
        </div>
        
        {/* Verification Status Badge */}
        {isReviewed ? (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-100/40">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>Reviewed & Logged</span>
          </span>
        ) : (
          <span className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-50 text-amber-800 border border-amber-100/40">
            <AlertCircle className="h-3.5 w-3.5 text-amber-600" />
            <span>Pending Review</span>
          </span>
        )}
      </div>

      {/* Documents List */}
      {documents && documents.length > 0 ? (
        <div className="grid grid-cols-1 gap-2.5">
          {documents.map((doc, idx) => (
            <div
              key={idx}
              className="bg-slate-50 p-3 border border-slate-200/60 rounded-xl flex items-center justify-between"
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
                Attached
              </span>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-6 bg-slate-50/50 border border-slate-200/40 rounded-xl">
          <p className="text-slate-400 italic text-xs">No clinical documents or reports uploaded.</p>
        </div>
      )}

      {/* Review Checkbox & Warning Section */}
      <div className="pt-4 border-t border-slate-100 space-y-4">
        {/* Toggle Checkbox */}
        <label className="flex items-start space-x-3 p-3 bg-slate-50 hover:bg-slate-100/50 rounded-xl border border-slate-200/60 cursor-pointer select-none transition-all">
          <input
            type="checkbox"
            checked={!!isReviewed}
            onChange={(e) => onToggleReviewed(e.target.checked)}
            className="h-4 w-4 rounded-md border-slate-300 text-teal-600 focus:ring-teal-500 mt-0.5 cursor-pointer"
          />
          <div className="flex-1">
            <span className="text-xs font-bold text-slate-800 block">Mark Documents as Reviewed</span>
            <span className="text-[10px] text-slate-400 font-semibold block mt-0.5 leading-relaxed">
              Confirm that clinical attachments have been successfully verified for completeness.
            </span>
          </div>
        </label>

        {/* Clinical verification disclaimer */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 flex items-start space-x-2.5">
          <AlertCircle className="h-4.5 w-4.5 text-slate-400 shrink-0 mt-0.5" />
          <p className="text-[10px] text-slate-500 leading-normal italic font-semibold">
            <strong>Disclaimer:</strong> Checking "Documents Reviewed" indicates that the administrator has verified the presence and legibility of files. It does not represent clinical validation, medical diagnosis, or healthcare auditing.
          </p>
        </div>
      </div>
    </div>
  );
};

export default DocumentsCard;

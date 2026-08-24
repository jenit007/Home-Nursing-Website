import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Clock, AlertTriangle, AlertCircle, FileText, CheckCircle } from 'lucide-react';

const ComplaintList = ({ complaints }) => {
  const [expandedId, setExpandedId] = useState(null);

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const d = new Date(isoString);
      return d.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      });
    } catch {
      return isoString;
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Resolved':
        return (
          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold px-2 py-1 rounded-lg flex items-center space-x-1 w-fit">
            <CheckCircle className="h-3 w-3" />
            <span>Resolved</span>
          </span>
        );
      case 'Under Review':
        return (
          <span className="bg-amber-50 text-amber-700 border border-amber-200 text-[10px] font-bold px-2 py-1 rounded-lg flex items-center space-x-1 w-fit">
            <Clock className="h-3 w-3 animate-pulse" />
            <span>Under Review</span>
          </span>
        );
      case 'Submitted':
      default:
        return (
          <span className="bg-sky-50 text-sky-700 border border-sky-200 text-[10px] font-bold px-2 py-1 rounded-lg flex items-center space-x-1 w-fit">
            <AlertCircle className="h-3 w-3" />
            <span>Submitted</span>
          </span>
        );
    }
  };

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  if (!complaints || complaints.length === 0) {
    return (
      <div className="bg-slate-50 rounded-2xl border border-dashed border-slate-200 p-8 text-center">
        <FileText className="h-10 w-10 text-slate-400 mx-auto mb-3" />
        <h4 className="font-bold text-slate-800 text-sm">No complaints submitted</h4>
        <p className="text-xs text-slate-500 mt-1">If you have service issues, submit them using the form above.</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {complaints.map((complaint) => {
        const isExpanded = expandedId === complaint.id;
        return (
          <div
            key={complaint.id}
            className={`bg-white rounded-xl border transition-all ${
              isExpanded 
                ? 'border-slate-300 shadow-xs ring-1 ring-slate-100' 
                : 'border-slate-200 hover:border-slate-300 hover:shadow-2xs'
            }`}
          >
            {/* Header / Summary row */}
            <div
              onClick={() => toggleExpand(complaint.id)}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer select-none"
            >
              <div className="flex items-center space-x-3">
                <div className="bg-slate-100 p-2 rounded-xl text-slate-500 shrink-0">
                  <AlertTriangle className="h-4.5 w-4.5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      {complaint.id}
                    </span>
                    <span className="text-[10px] font-bold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md border border-slate-200">
                      Req: #{complaint.requestId}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-slate-800 tracking-tight mt-1">
                    {complaint.type} - <span className="font-semibold text-slate-600">{complaint.service}</span>
                  </h4>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0">
                <span className="text-[11px] font-semibold text-slate-400 flex items-center">
                  {formatDate(complaint.createdAt)}
                </span>
                
                <div className="flex items-center space-x-2">
                  {getStatusBadge(complaint.status)}
                  {isExpanded ? (
                    <ChevronUp className="h-4 w-4 text-slate-400" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-slate-400" />
                  )}
                </div>
              </div>
            </div>

            {/* Expandable description panel */}
            {isExpanded && (
              <div className="px-4 pb-4 pt-1 border-t border-slate-100 bg-slate-50/50 rounded-b-xl animate-in fade-in duration-150">
                <div className="space-y-2">
                  <div>
                    <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Description of Issue
                    </h5>
                    <p className="text-xs md:text-sm text-slate-700 leading-relaxed font-medium mt-1 whitespace-pre-wrap">
                      {complaint.description}
                    </p>
                  </div>

                  {complaint.adminNotes && (
                    <div className="mt-3 bg-amber-50/60 p-3 rounded-lg border border-amber-100 text-xs">
                      <h6 className="font-bold text-amber-950 uppercase tracking-wider text-[9px]">
                        Coordinator Response
                      </h6>
                      <p className="text-slate-700 font-semibold mt-1 leading-relaxed">
                        {complaint.adminNotes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ComplaintList;

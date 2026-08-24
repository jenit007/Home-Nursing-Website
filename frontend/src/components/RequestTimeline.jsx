import React from 'react';
import { Check, X, Circle, AlertCircle } from 'lucide-react';
import { requestStatuses, getStatusConfig } from '../data/requestStatuses';

const RequestTimeline = ({ currentStatus }) => {
  const currentConfig = getStatusConfig(currentStatus);
  const isCancelled = currentConfig.key === 'cancelled';

  // Get steps to render
  let steps = [];
  if (!isCancelled) {
    // Normal sequential flow: order 1 to 11
    steps = requestStatuses.filter(s => s.key !== 'cancelled');
  } else {
    // Cancelled flow: Request Submitted, then Request Cancelled, then the rest of normal steps as muted
    const submittedStep = requestStatuses.find(s => s.key === 'submitted');
    const cancelledStep = requestStatuses.find(s => s.key === 'cancelled');
    const otherSteps = requestStatuses.filter(s => s.key !== 'submitted' && s.key !== 'cancelled');
    steps = [submittedStep, cancelledStep, ...otherSteps];
  }

  const getStepState = (step, idx) => {
    if (isCancelled) {
      if (step.key === 'submitted') {
        return 'completed';
      }
      if (step.key === 'cancelled') {
        return 'cancelled';
      }
      return 'future';
    } else {
      if (step.order < currentConfig.order) {
        return 'completed';
      }
      if (step.order === currentConfig.order) {
        return 'current';
      }
      return 'future';
    }
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-2xs">
      <h3 className="text-sm font-bold text-slate-800 tracking-tight mb-6 pb-3 border-b border-slate-100/40">
        Request Status Timeline
      </h3>

      <div className="relative pl-6 space-y-6">
        {/* Timeline bar */}
        <div className="absolute left-[33px] top-3 bottom-3 w-0.5 border-l border-dashed border-slate-200"></div>

        {steps.map((step, idx) => {
          const state = getStepState(step, idx);

          return (
            <div key={step.key} className="relative flex items-start space-x-4 animate-in fade-in duration-200">
              {/* Step indicator dot */}
              <div className="relative z-10 flex items-center justify-center shrink-0">
                {state === 'completed' && (
                  <div className="h-7 w-7 rounded-full bg-emerald-500 border border-emerald-600 text-white flex items-center justify-center shadow-3xs">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                )}
                {state === 'current' && (
                  <div className="relative flex items-center justify-center h-7 w-7">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                    <div className="relative h-7 w-7 rounded-full bg-teal-600 border border-teal-700 text-white flex items-center justify-center shadow-2xs">
                      <span className="h-2 w-2 rounded-full bg-white"></span>
                    </div>
                  </div>
                )}
                {state === 'cancelled' && (
                  <div className="h-7 w-7 rounded-full bg-rose-500 border border-rose-600 text-white flex items-center justify-center shadow-3xs">
                    <X className="h-4 w-4 stroke-[3]" />
                  </div>
                )}
                {state === 'future' && (
                  <div className="h-7 w-7 rounded-full bg-slate-50 border border-slate-200 text-slate-400 flex items-center justify-center">
                    <div className="h-2 w-2 rounded-full bg-slate-300"></div>
                  </div>
                )}
              </div>

              {/* Step Content */}
              <div className="flex-1 min-w-0 pt-0.5">
                <div className="flex items-center space-x-2">
                  <h4 className={`text-xs font-bold tracking-tight ${
                    state === 'current'
                      ? 'text-teal-900 text-sm'
                      : state === 'cancelled'
                      ? 'text-rose-900 text-sm font-black'
                      : state === 'completed'
                      ? 'text-slate-800'
                      : 'text-slate-400'
                  }`}>
                    {step.label}
                  </h4>
                  {state === 'current' && (
                    <span className="inline-flex items-center text-[9px] font-black text-teal-700 bg-teal-50 border border-teal-200/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Current Status
                    </span>
                  )}
                  {state === 'cancelled' && (
                    <span className="inline-flex items-center text-[9px] font-black text-rose-700 bg-rose-50 border border-rose-200/50 px-2 py-0.5 rounded-full uppercase tracking-wider">
                      Cancelled
                    </span>
                  )}
                </div>

                {(state === 'current' || state === 'cancelled') && (
                  <p className={`mt-1.5 text-xs leading-relaxed max-w-md font-semibold ${
                    state === 'cancelled' ? 'text-rose-700' : 'text-slate-500'
                  }`}>
                    {step.description}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RequestTimeline;

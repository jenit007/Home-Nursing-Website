import React from 'react';
import { Check } from 'lucide-react';

const RequestStepper = ({ currentStep, steps, onStepClick }) => {
  return (
    <div className="w-full">
      {/* Desktop Stepper */}
      <div className="hidden md:flex items-center justify-between w-full select-none">
        {steps.map((stepName, index) => {
          const stepNum = index + 1;
          const isCompleted = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          const isFuture = stepNum > currentStep;

          return (
            <React.Fragment key={stepNum}>
              {/* Step Node */}
              <button
                type="button"
                disabled={!isCompleted} // Can only click completed steps to go back
                onClick={() => onStepClick && onStepClick(stepNum)}
                className={`flex flex-col items-center focus:outline-hidden transition-all relative ${
                  isCompleted ? 'cursor-pointer hover:opacity-85' : 'cursor-default'
                }`}
              >
                {/* Node Circle */}
                <div
                  className={`h-9 w-9 rounded-full flex items-center justify-center border font-bold text-xs transition-all ${
                    isCompleted
                      ? 'bg-teal-600 text-white border-teal-600 shadow-xs'
                      : isActive
                      ? 'bg-white text-teal-800 border-teal-600 ring-2 ring-teal-100/40 shadow-xs scale-105'
                      : 'bg-white text-slate-400 border-slate-200'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-4.5 w-4.5 stroke-[2.5]" />
                  ) : (
                    <span>{stepNum}</span>
                  )}
                </div>

                {/* Step Name */}
                <span
                  className={`text-[10px] font-bold mt-2 whitespace-nowrap tracking-wide uppercase transition-colors ${
                    isActive
                      ? 'text-teal-800'
                      : isCompleted
                      ? 'text-slate-600'
                      : 'text-slate-400'
                  }`}
                >
                  {stepName}
                </span>
              </button>

              {/* Connecting Line (omit after last step) */}
              {index < steps.length - 1 && (
                <div className="flex-1 mx-2 h-0.5 transition-all duration-300 relative -translate-y-3">
                  <div
                    className={`absolute inset-0 transition-all duration-300 ${
                      stepNum < currentStep ? 'bg-teal-600' : 'bg-slate-200'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Mobile Stepper */}
      <div className="md:hidden bg-slate-50 border border-slate-100 rounded-xl p-3.5 flex flex-col space-y-2">
        <div className="flex justify-between items-center text-xs font-bold text-slate-800">
          <span className="uppercase tracking-wider text-[10px] text-teal-800 bg-teal-50 px-2 py-0.5 rounded-md">
            Step {currentStep} of {steps.length}
          </span>
          <span className="text-slate-900">{steps[currentStep - 1]}</span>
        </div>
        {/* Progress Bar */}
        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
          <div
            className="bg-teal-600 h-full transition-all duration-300"
            style={{ width: `${(currentStep / steps.length) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
};

export default RequestStepper;

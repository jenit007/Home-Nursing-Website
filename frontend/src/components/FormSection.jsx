import React from 'react';

const FormSection = ({ title, description, children, error }) => {
  return (
    <div className="space-y-4">
      {/* Section Header */}
      <div className="pb-3 border-b border-slate-100">
        <h3 className="text-base font-bold text-slate-800 tracking-tight">{title}</h3>
        {description && (
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">{description}</p>
        )}
      </div>

      {/* Main Content */}
      <div className="space-y-4">
        {children}
      </div>

      {/* Optional Validation Error message */}
      {error && (
        <div className="bg-rose-50 border border-rose-100 text-rose-800 rounded-xl p-3 text-xs font-semibold animate-in fade-in slide-in-from-top-1 duration-200">
          {error}
        </div>
      )}
    </div>
  );
};

export default FormSection;

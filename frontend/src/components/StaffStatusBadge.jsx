import React from 'react';

const StaffStatusBadge = ({ status }) => {
  const normalized = status ? status.toLowerCase().trim() : 'available';

  let config = {
    classes: 'bg-teal-50 text-teal-700 border-teal-100/40',
    dotClass: 'bg-teal-500',
    label: 'Available'
  };

  if (normalized === 'assigned') {
    config = {
      classes: 'bg-violet-50 text-violet-700 border-violet-100/40',
      dotClass: 'bg-violet-500',
      label: 'Assigned'
    };
  } else if (normalized === 'unavailable') {
    config = {
      classes: 'bg-rose-50 text-rose-700 border-rose-100/40',
      dotClass: 'bg-rose-500',
      label: 'Unavailable'
    };
  }

  return (
    <span className={`inline-flex items-center space-x-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${config.classes}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${config.dotClass}`}></span>
      <span>{config.label}</span>
    </span>
  );
};

export default StaffStatusBadge;

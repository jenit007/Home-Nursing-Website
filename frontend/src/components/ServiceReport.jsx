import React from 'react';

const ServiceReport = ({ requests }) => {
  // Compute counts
  const serviceCounts = requests.reduce((acc, req) => {
    const sName = req.selectedService || 'Unknown Service';
    acc[sName] = (acc[sName] || 0) + 1;
    return acc;
  }, {});

  // Convert to array and sort descending
  const sortedServices = Object.entries(serviceCounts)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);

  const maxCount = sortedServices[0]?.count || 1;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-5 md:p-6 space-y-4">
      <div>
        <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Popular Services</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Demands by Care Specialty</p>
      </div>

      {sortedServices.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-slate-400 text-xs font-semibold">No service request data found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {sortedServices.map((service, index) => {
            const barWidth = (service.count / maxCount) * 100;
            return (
              <div key={service.name} className="flex items-center space-x-3">
                {/* Ranking circle */}
                <div className={`h-6.5 w-6.5 rounded-lg flex items-center justify-center text-[10px] font-black shrink-0 ${
                  index === 0
                    ? 'bg-blue-600 text-white shadow-3xs'
                    : 'bg-slate-100 text-slate-500'
                }`}>
                  {index + 1}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-center text-xs font-bold text-slate-700 mb-1">
                    <span className="truncate">{service.name}</span>
                    <span className="text-blue-600 bg-blue-50/50 border border-blue-100/50 px-2 py-0.5 rounded-md font-mono text-[10px]">
                      {service.count} {service.count === 1 ? 'request' : 'requests'}
                    </span>
                  </div>
                  
                  {/* Subtle bar indicator */}
                  <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500/70 rounded-full transition-all duration-500"
                      style={{ width: `${barWidth}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ServiceReport;

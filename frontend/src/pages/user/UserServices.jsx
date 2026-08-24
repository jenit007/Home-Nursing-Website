import React from 'react';
import { services } from '../../data/services';
import ServiceCard from '../../components/ServiceCard';

const UserServices = () => {
  return (
    <div className="space-y-6 max-w-6xl mx-auto">
      {/* Title & Subtitle */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Our Services</h2>
        <p className="mt-1 text-slate-500 text-xs md:text-sm leading-relaxed max-w-2xl">
          Professional home care and nursing support tailored to your needs.
        </p>
      </div>

      {/* Grid of 12 Services */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
};

export default UserServices;

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Heart, 
  HeartHandshake, 
  Baby, 
  Smile, 
  Activity, 
  Wind, 
  Gauge, 
  Bed, 
  Plus, 
  ClipboardList, 
  Users, 
  Clock,
  ArrowRight
} from 'lucide-react';

const iconMap = {
  Heart,
  HeartHandshake,
  Baby,
  Smile,
  Activity,
  Wind,
  Gauge,
  Bed,
  Plus,
  ClipboardList,
  Users,
  Clock
};

const ServiceCard = ({ service }) => {
  const navigate = useNavigate();
  const IconComponent = iconMap[service.iconName] || Heart;

  const handleRequest = () => {
    navigate('/user/request', { state: { serviceName: service.name } });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200/80 p-5 md:p-6 shadow-xs hover:shadow-md hover:border-teal-200 transition-all flex flex-col justify-between group">
      <div>
        {/* Service Icon Banner */}
        <div className="h-12 w-12 bg-teal-50 text-teal-700 rounded-xl flex items-center justify-center mb-4 group-hover:bg-teal-600 group-hover:text-white transition-all">
          <IconComponent className="h-6 w-6 stroke-1.5" />
        </div>

        {/* Service Details */}
        <h3 className="text-base font-bold text-slate-800 tracking-tight group-hover:text-teal-900 transition-colors">
          {service.name}
        </h3>
        <p className="mt-2 text-slate-500 text-xs md:text-sm leading-relaxed">
          {service.description}
        </p>
      </div>

      {/* Action Button */}
      <div className="mt-6">
        <button
          onClick={handleRequest}
          className="w-full inline-flex items-center justify-center space-x-2 px-4 py-2.5 border border-slate-200 hover:border-teal-300 rounded-xl text-xs font-bold text-slate-700 hover:bg-teal-50 hover:text-teal-950 transition-all cursor-pointer"
        >
          <span>Request Service</span>
          <ArrowRight className="h-3.5 w-3.5 text-slate-400 group-hover:text-teal-600 transition-colors" />
        </button>
      </div>
    </div>
  );
};

export default ServiceCard;

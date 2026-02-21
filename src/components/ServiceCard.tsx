import React from 'react';
import { Clock } from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onClick: (service: Service) => void;
  key?: React.Key;
}

export default function ServiceCard({ service, onClick }: ServiceCardProps) {
  return (
    <button
      onClick={() => onClick(service)}
      className="group relative flex items-center w-full bg-card-dark/80 rounded-2xl border border-white/5 transition-all duration-300 hover:bg-card-dark hover:border-white/10 active:scale-[0.99] overflow-hidden h-24"
    >
      {/* Image - Full Height */}
      <div className="h-full w-24 flex-shrink-0 bg-black border-r border-white/5 overflow-hidden">
        {service.imageUrl ? (
          <img 
            src={service.imageUrl} 
            alt={service.title}
            className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="material-symbols-outlined text-[32px] text-primary">{service.icon}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 items-center justify-between px-5">
        <div className="flex flex-col text-left">
          <span className="text-lg font-bold text-white leading-tight group-hover:text-primary transition-colors">{service.title}</span>
          <div className="flex items-center gap-1.5 mt-1.5 text-gray-400">
            <Clock size={14} />
            <span className="text-xs font-medium">{service.duration}</span>
          </div>
        </div>
        <div className="flex items-center justify-center h-9 px-4 rounded-full bg-primary text-black font-bold text-sm shadow-[0_0_10px_rgba(211,255,51,0.2)] group-hover:shadow-[0_0_20px_rgba(211,255,51,0.4)] transition-all">
          {service.price}
        </div>
      </div>
    </button>
  );
}

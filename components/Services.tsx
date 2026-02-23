import React from 'react';
import { Language } from '../types';
import { translations } from '../translations';
import { Wrench, RefreshCw, Lightbulb, GraduationCap, Settings, Activity } from 'lucide-react';

interface ServicesProps {
  language?: Language;
}

export const Services: React.FC<ServicesProps> = ({ language = 'en' }) => {
  const t = translations[language];

  const services = [
    {
      icon: <Wrench className="w-10 h-10 text-brand-600" />,
      title: t.maintenance,
      description: t.maintenanceDesc,
    },
    {
      icon: <RefreshCw className="w-10 h-10 text-brand-600" />,
      title: t.modernization,
      description: t.modernizationDesc,
    },
    {
      icon: <Lightbulb className="w-10 h-10 text-brand-600" />,
      title: t.consulting,
      description: t.consultingDesc,
    },
    {
      icon: <GraduationCap className="w-10 h-10 text-brand-600" />,
      title: t.training,
      description: t.trainingDesc,
    },
    {
      icon: <Settings className="w-10 h-10 text-brand-600" />,
      title: t.spareParts,
      description: t.sparePartsDesc,
    },
    {
      icon: <Activity className="w-10 h-10 text-brand-600" />,
      title: t.digitalServices,
      description: t.digitalServicesDesc,
    },
  ];

  return (
    <div className="bg-white py-16 md:py-24" id="services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">{t.ourServices}</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {t.servicesDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="bg-gray-50 rounded-xl p-8 border border-gray-100 hover:shadow-lg transition-shadow duration-300 flex flex-col items-start"
            >
              <div className="bg-white p-3 rounded-lg shadow-sm mb-6 border border-gray-100">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
              <a href="#" className="mt-6 text-brand-600 font-medium hover:text-brand-700 inline-flex items-center group">
                Learn more
                <svg className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

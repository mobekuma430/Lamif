import React from 'react';
import { User, Award, Zap } from 'lucide-react';
import { Language } from '../types';
import { translations } from '../translations';

interface AboutProps {
  language?: Language;
}

export const About: React.FC<AboutProps> = ({ language = 'en' }) => {
  const t = translations[language];

  const leaders = [
    {
      name: 'Ifa Tariku',
      role: 'CEO & Co-Founder',
      phone: '0913744118',
      description: 'Visionary leader driving the strategic direction of Lammiif Electric.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    },
    {
      name: 'Gutu Asefa',
      role: 'Operations Director',
      phone: '0917675165',
      description: 'Ensuring operational excellence and project delivery standards.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
    }
  ];

  return (
    <div className="bg-white py-16 md:py-24" id="about">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:text-center mb-16">
          <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">{t.whoWeAre}</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            {t.buildingTomorrow}
          </p>
          <div className="mt-4 max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-black text-brand-900 uppercase tracking-wide mb-4">
              LAMMIIF ELECTRIC LINE DISTRIBUTOR PLC
            </h1>
            <p className="text-xl text-gray-500">
              {t.aboutDesc}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          {leaders.map((person) => (
            <div key={person.name} className="flex flex-col sm:flex-row items-center sm:items-start bg-brand-50 rounded-2xl p-8 border border-brand-100 hover:shadow-lg transition-shadow">
              <div className="flex-shrink-0">
                <img className="h-24 w-24 rounded-full object-cover border-4 border-white shadow-md" src={person.image} alt={person.name} />
              </div>
              <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left">
                <h3 className="text-xl font-bold text-gray-900">{person.name}</h3>
                <p className="text-sm font-medium text-brand-600 mb-1">{person.role}</p>
                <p className="text-sm font-medium text-gray-500 mb-2">{person.phone}</p>
                <p className="text-base text-gray-600">{person.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="text-center p-6">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-brand-500 text-white mb-4">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">{t.powerDistribution}</h3>
            <p className="mt-2 text-base text-gray-500">{t.powerDistDesc}</p>
          </div>
          <div className="text-center p-6">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-brand-500 text-white mb-4">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">{t.certifiedQuality}</h3>
            <p className="mt-2 text-base text-gray-500">{t.certifiedQualityDesc}</p>
          </div>
          <div className="text-center p-6">
            <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-md bg-brand-500 text-white mb-4">
              <User className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-medium text-gray-900">{t.clientFocused}</h3>
            <p className="mt-2 text-base text-gray-500">{t.clientFocusedDesc}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
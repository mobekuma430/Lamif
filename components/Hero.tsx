import React from 'react';
import { ArrowRight, CheckCircle, Activity, Users } from 'lucide-react';
import { CompanyStats, Language } from '../types';
import { translations } from '../translations';

interface HeroProps {
  stats: CompanyStats;
  onViewProjects: () => void;
  language: Language;
}

export const Hero: React.FC<HeroProps> = ({ stats, onViewProjects, language }) => {
  const t = translations[language];
  
  return (
    <div className="relative bg-brand-900 pt-20 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 z-0">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-1/2 -left-24 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/2 w-96 h-96 bg-brand-gold rounded-full mix-blend-multiply filter blur-3xl opacity-10"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8 items-center">
          <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full border border-brand-500/30 bg-brand-500/10 text-brand-300 text-sm font-semibold mb-6">
              <span className="flex h-2 w-2 rounded-full bg-brand-400 mr-2 animate-pulse"></span>
              {t.heroSubtitle}
            </div>
            <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
              <span className="block">{t.heroTitle}</span>
            </h1>
            <p className="mt-3 text-base text-gray-300 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
              {t.heroDesc}
            </p>
            <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
              <button
                onClick={onViewProjects}
                className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-sm text-white bg-brand-600 hover:bg-brand-700 md:text-lg transition-all hover:shadow-lg hover:shadow-brand-500/30"
              >
                {t.viewProjects}
                <ArrowRight className="ml-2 -mr-1 h-5 w-5" />
              </button>
            </div>
          </div>
          <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center">
            <div className="relative mx-auto w-full rounded-lg shadow-lg lg:max-w-md">
              <div className="relative block w-full bg-white rounded-lg overflow-hidden shadow-2xl ring-1 ring-black ring-opacity-5">
                <img 
                  className="w-full h-full object-cover opacity-90 hover:scale-105 transition-transform duration-700"
                  src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                  alt="Electric lines"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-900/90 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between mb-1">
                        <CheckCircle className="text-green-400 h-5 w-5" />
                        <span className="text-2xl font-bold text-white">{stats.projectsCompleted}+</span>
                      </div>
                      <p className="text-xs text-gray-300 uppercase tracking-wider font-semibold">{t.projectsDone}</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 border border-white/20">
                      <div className="flex items-center justify-between mb-1">
                        <Users className="text-brand-gold h-5 w-5" />
                        <span className="text-2xl font-bold text-white">{stats.clientsServed}+</span>
                      </div>
                      <p className="text-xs text-gray-300 uppercase tracking-wider font-semibold">{t.happyClients}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Wave Separator */}
      <div className="absolute bottom-0 w-full">
        <svg className="block w-full h-12 md:h-24 lg:h-32 text-gray-50" viewBox="0 0 1440 320" preserveAspectRatio="none">
           <path fill="currentColor" fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
        </svg>
      </div>
    </div>
  );
};
import React from 'react';
import { Menu, X, Lock, LogOut, Globe } from 'lucide-react';
import { Language, translations } from '../translations';

interface NavbarProps {
  onLoginClick: () => void;
  onLogoutClick: () => void;
  isLoggedIn: boolean;
  currentPage: string;
  setPage: (page: string) => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ 
  onLoginClick, 
  onLogoutClick, 
  isLoggedIn, 
  currentPage, 
  setPage,
  language,
  setLanguage
}) => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const t = translations[language];

  const navLinks = [
    { name: t.home, id: 'home' },
    { name: t.projects, id: 'projects' },
    { name: t.about, id: 'about' },
    { name: t.contact, id: 'contact' },
  ];

  return (
    <nav className="fixed w-full z-50 glass-dark text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center cursor-pointer" onClick={() => setPage('home')}>
            <div className="bg-brand-500 p-2 rounded-lg mr-3 shadow-lg shadow-brand-500/50 flex items-center justify-center">
              {/* Transmission Line Icon */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <path d="M12 2L12 22" />
                <path d="M6 8L18 8" />
                <path d="M4 14L20 14" />
                <path d="M8 2L4 22" />
                <path d="M16 2L20 22" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-xl tracking-tight leading-none">LAMMIIF</h1>
              <p className="text-xs text-gray-400 tracking-widest font-medium">ELECTRIC LINE DISTRIBUTOR PLC</p>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-center space-x-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => setPage(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                    currentPage === link.id
                      ? 'text-brand-500 bg-white/10'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </button>
              ))}

              {/* Language Switcher */}
              <div className="flex items-center bg-white/5 rounded-full px-2 py-1 border border-white/10">
                <Globe className="w-4 h-4 text-gray-400 mr-2" />
                <select 
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as Language)}
                  className="bg-transparent text-sm text-gray-300 focus:outline-none cursor-pointer border-none"
                >
                  <option value="en" className="bg-gray-800">English</option>
                  <option value="om" className="bg-gray-800">Afan Oromo</option>
                  <option value="am" className="bg-gray-800">Amharic</option>
                </select>
              </div>

              {isLoggedIn ? (
                <button
                  onClick={onLogoutClick}
                  className="flex items-center px-4 py-2 rounded-full bg-red-600/20 text-red-400 hover:bg-red-600/40 border border-red-500/30 transition-all text-sm font-medium"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  {t.logout}
                </button>
              ) : (
                <button
                  onClick={onLoginClick}
                  className="flex items-center px-4 py-2 rounded-full bg-brand-600 text-white hover:bg-brand-500 shadow-lg shadow-brand-600/20 transition-all text-sm font-medium"
                >
                  <Lock className="w-4 h-4 mr-2" />
                  {t.adminLogin}
                </button>
              )}
            </div>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isMenuOpen ? <X className="block h-6 w-6" /> : <Menu className="block h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden glass-dark border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setPage(link.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md text-base font-medium ${
                  currentPage === link.id ? 'text-white bg-brand-600' : 'text-gray-300 hover:text-white hover:bg-gray-700'
                }`}
              >
                {link.name}
              </button>
            ))}

             {/* Mobile Language Switcher */}
             <div className="px-3 py-2">
                <div className="flex items-center text-gray-300 mb-2">
                  <Globe className="w-4 h-4 mr-2" />
                  <span className="text-sm font-medium">Language</span>
                </div>
                <div className="flex space-x-2">
                  {(['en', 'om', 'am'] as Language[]).map((lang) => (
                    <button
                      key={lang}
                      onClick={() => { setLanguage(lang); setIsMenuOpen(false); }}
                      className={`px-3 py-1 rounded text-sm ${language === lang ? 'bg-brand-600 text-white' : 'bg-white/10 text-gray-300'}`}
                    >
                      {lang === 'en' ? 'EN' : lang === 'om' ? 'OM' : 'AM'}
                    </button>
                  ))}
                </div>
             </div>

            {isLoggedIn ? (
               <button
               onClick={() => { onLogoutClick(); setIsMenuOpen(false); }}
               className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-400 hover:bg-red-900/20"
             >
               {t.logout}
             </button>
            ) : (
              <button
                onClick={() => { onLoginClick(); setIsMenuOpen(false); }}
                className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-brand-400 hover:bg-brand-900/20"
              >
                {t.adminLogin}
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};
import React, { useState, useEffect } from 'react';
import { Project, Testimonial, CompanyStats, Language, User } from './types';
import { INITIAL_PROJECTS, INITIAL_TESTIMONIALS, AUTH_CREDENTIALS } from './constants';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectList } from './components/ProjectList';
import { AdminPanel } from './components/AdminPanel';
import { UserManagement } from './components/UserManagement';
import { Services } from './components/Services';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { LogIn, Code, Phone, Mail, MapPin } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { translations } from './translations';

function App() {
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [testimonials, setTestimonials] = useState<Testimonial[]>(INITIAL_TESTIMONIALS);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [users, setUsers] = useState<User[]>([
    {
      id: '1',
      username: AUTH_CREDENTIALS.username,
      password: AUTH_CREDENTIALS.password,
      role: 'Admin',
      name: 'System Admin'
    }
  ]);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [loginForm, setLoginForm] = useState({ username: '', password: '' });
  const [loginError, setLoginError] = useState('');
  const [currentPage, setCurrentPage] = useState('home');
  const [language, setLanguage] = useState<Language>('en');

  const t = translations[language];

  // Stats calculation
  const stats: CompanyStats = {
    projectsCompleted: projects.filter(p => p.status === 'Completed').length,
    clientsServed: 50 + projects.length * 2, // Mock logic
    yearsActive: 3,
    satisfactionRate: 100
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.username === loginForm.username && u.password === loginForm.password);
    
    if (user) {
      setIsLoggedIn(true);
      setCurrentUser(user);
      setShowLoginModal(false);
      setLoginError('');
      setLoginForm({ username: '', password: '' });
    } else {
      setLoginError('Invalid username or password');
    }
  };

  const handleAddProject = (newProject: Project) => {
    setProjects([newProject, ...projects]);
  };

  const handleAddUser = (newUser: User) => {
    setUsers([...users, newUser]);
  };

  const handleDeleteUser = (userId: string) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      setUsers(users.filter(u => u.id !== userId));
    }
  };

  const handleDeleteProject = (id: string) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      setProjects(projects.filter(p => p.id !== id));
    }
  };

  // Prepare chart data
  const chartData = [
    { name: t.completed, count: projects.filter(p => p.status === 'Completed').length },
    { name: t.ongoing, count: projects.filter(p => p.status === 'Ongoing').length },
    { name: t.planned, count: projects.filter(p => p.status === 'Planned').length },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-200 selection:text-brand-900 flex flex-col">
      
      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="bg-brand-600 p-6 text-center">
              <h2 className="text-2xl font-bold text-white">Admin Access</h2>
              <p className="text-brand-100 mt-2">Lammiif Electric Management</p>
            </div>
            <form onSubmit={handleLogin} className="p-8 space-y-6">
              {loginError && <div className="p-3 bg-red-50 text-red-600 text-sm rounded-md">{loginError}</div>}
              <div>
                <label className="block text-sm font-medium text-gray-700">Username</label>
                <input
                  type="text"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-brand-500 focus:border-brand-500"
                  value={loginForm.username}
                  onChange={e => setLoginForm({...loginForm, username: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Password</label>
                <input
                  type="password"
                  className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm p-3 focus:ring-brand-500 focus:border-brand-500"
                  value={loginForm.password}
                  onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowLoginModal(false)}
                  className="flex-1 py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-brand-600 hover:bg-brand-700"
                >
                  Login
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <Navbar 
        onLoginClick={() => setShowLoginModal(true)} 
        onLogoutClick={() => setIsLoggedIn(false)} 
        isLoggedIn={isLoggedIn}
        currentPage={currentPage}
        setPage={setCurrentPage}
        language={language}
        setLanguage={setLanguage}
      />

      <div className="flex-grow">
        {currentPage === 'home' && (
          <>
            <Hero stats={stats} onViewProjects={() => setCurrentPage('projects')} language={language} />
            
            <Services language={language} />

            {/* Dashboard Summary for Public */}
            <div className="py-16 bg-gray-50">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center mb-10">
                  <h2 className="text-base text-brand-600 font-semibold tracking-wide uppercase">{t.activityDashboard}</h2>
                  <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                    {t.currentImpact}
                  </p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                  <div className="h-80 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                        <XAxis dataKey="name" tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                        <YAxis tick={{fill: '#6b7280'}} axisLine={false} tickLine={false} />
                        <Tooltip 
                          contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                          cursor={{fill: '#f3f4f6'}}
                        />
                        <Bar dataKey="count" fill="#0ea5e9" radius={[4, 4, 0, 0]} barSize={60} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </div>

            <About language={language} />
          </>
        )}

        {currentPage === 'projects' && (
          <div className="pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {isLoggedIn && currentUser?.role === 'Admin' && (
              <>
                <UserManagement 
                  users={users} 
                  onAddUser={handleAddUser} 
                  onDeleteUser={handleDeleteUser}
                  language={language}
                />
                <AdminPanel onAddProject={handleAddProject} language={language} />
              </>
            )}
            <ProjectList 
              projects={projects} 
              isAdmin={isLoggedIn && currentUser?.role === 'Admin'} 
              onDeleteProject={handleDeleteProject}
              language={language}
            />
          </div>
        )}

        {currentPage === 'about' && (
          <div className="pt-20">
            <About language={language} />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
              <h2 className="text-3xl font-bold mb-8 text-center">{t.whatClientsSay}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                    <div className="flex items-center mb-4">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < testimonial.rating ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-600 italic mb-4">"{testimonial.content}"</p>
                    <div>
                      <p className="font-bold text-gray-900">{testimonial.clientName}</p>
                      <p className="text-sm text-brand-600">{testimonial.company}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="pt-20">
            <Contact language={language} />
          </div>
        )}
      </div>

      <footer className="bg-gray-900 text-gray-400 pt-16 pb-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 lg:col-span-2">
              <span className="text-2xl font-bold text-white tracking-tight">LAMMIIF</span>
              <p className="text-sm mt-1 text-gray-400">ELECTRIC LINE DISTRIBUTOR PLC</p>
              <p className="mt-4 text-sm text-gray-500 max-w-sm">
                {t.heroDesc}
              </p>
            </div>
            
            <div>
              <h3 className="text-white font-semibold mb-4">{t.quickLinks}</h3>
              <ul className="space-y-2 text-sm">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors">{t.home}</button></li>
                <li><button onClick={() => setCurrentPage('projects')} className="hover:text-white transition-colors">{t.projects}</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors">{t.about}</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors">{t.contact}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-white font-semibold mb-4">{t.legal}</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white transition-colors">{t.privacyPolicy}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.termsOfService}</a></li>
                <li><a href="#" className="hover:text-white transition-colors">{t.safetyStandards}</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 mt-8">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
              <div className="mb-6 md:mb-0">
                <p className="text-xs text-gray-500">&copy; {new Date().getFullYear()} Lammiif Electric. {t.allRightsReserved}</p>
              </div>

              <div className="bg-gray-800/50 rounded-lg p-4 w-full md:w-auto border border-gray-700">
                <div className="flex items-center gap-2 mb-2">
                  <Code className="w-4 h-4 text-brand-500" />
                  <span className="text-xs font-semibold text-gray-300 uppercase tracking-wider">{t.systemDevelopedBy}</span>
                </div>
                <div className="flex flex-col md:flex-row gap-6 text-sm">
                  <div>
                    <p className="font-bold text-white">Moti Bekuma</p>
                    <div className="flex items-center gap-2 mt-1 text-gray-400">
                      <MapPin className="w-3 h-3" />
                      <span className="text-xs">Addis Ababa, 4kilo Plaza</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <a href="tel:0917725269" className="flex items-center gap-2 text-gray-400 hover:text-brand-400 transition-colors">
                      <Phone className="w-3 h-3" />
                      <span className="text-xs">0917725269</span>
                    </a>
                    <a href="mailto:motionline2023@gmail.com" className="flex items-center gap-2 text-gray-400 hover:text-brand-400 transition-colors">
                      <Mail className="w-3 h-3" />
                      <span className="text-xs">motionline2023@gmail.com</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
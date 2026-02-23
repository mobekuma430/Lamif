import React, { useState } from 'react';
import { Project, ProjectStatus, Language } from '../types';
import { MapPin, Calendar, Activity, CheckCircle2, Clock } from 'lucide-react';
import { translations } from '../translations';

interface ProjectListProps {
  projects: Project[];
  isAdmin: boolean;
  onDeleteProject?: (id: string) => void;
  language?: Language;
}

export const ProjectList: React.FC<ProjectListProps> = ({ projects, isAdmin, onDeleteProject, language = 'en' }) => {
  const [filter, setFilter] = useState<ProjectStatus | 'All'>('All');
  const t = translations[language];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.status === filter);

  const getStatusColor = (status: ProjectStatus) => {
    switch (status) {
      case ProjectStatus.COMPLETED: return 'bg-green-100 text-green-800 border-green-200';
      case ProjectStatus.ONGOING: return 'bg-blue-100 text-blue-800 border-blue-200';
      case ProjectStatus.PLANNED: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusLabel = (status: string) => {
    if (status === 'All') return t.all;
    if (status === ProjectStatus.ONGOING) return t.ongoing;
    if (status === ProjectStatus.COMPLETED) return t.completed;
    if (status === ProjectStatus.PLANNED) return t.planned;
    return status;
  };

  return (
    <div className="bg-gray-50 py-16 md:py-24" id="projects-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">{t.ourProjects}</h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            {t.projectsDesc}
          </p>
        </div>

        {/* Filters */}
        <div className="mt-8 flex justify-center space-x-4">
          {['All', ProjectStatus.ONGOING, ProjectStatus.COMPLETED, ProjectStatus.PLANNED].map((status) => (
            <button
              key={status}
              onClick={() => setFilter(status as any)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                filter === status 
                  ? 'bg-brand-600 text-white shadow-md' 
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {getStatusLabel(status)}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <div key={project.id} className="flex flex-col bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-gray-100 group">
              <div className="flex-shrink-0 relative h-48 w-full overflow-hidden">
                <img
                  className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src={project.imageUrl || `https://picsum.photos/seed/${project.id}/600/400`}
                  alt={project.title}
                />
                <div className="absolute top-4 right-4">
                   <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                    {project.status === ProjectStatus.COMPLETED ? <CheckCircle2 className="w-3 h-3 mr-1"/> : <Activity className="w-3 h-3 mr-1"/>}
                    {getStatusLabel(project.status)}
                  </span>
                </div>
              </div>
              <div className="flex-1 p-6 flex flex-col justify-between">
                <div className="flex-1">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                    <Calendar className="flex-shrink-0 mr-1.5 h-4 w-4 text-brand-500" />
                    <p>{new Date(project.date).toLocaleDateString()}</p>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-brand-600 transition-colors">
                    {project.title}
                  </h3>
                  <div className="flex items-center mt-2 text-sm text-gray-500">
                    <MapPin className="flex-shrink-0 mr-1.5 h-4 w-4 text-gray-400" />
                    {project.location}
                  </div>
                  <p className="mt-3 text-base text-gray-500 line-clamp-3">
                    {project.description}
                  </p>
                </div>
                
                {isAdmin && onDeleteProject && (
                  <div className="mt-6 pt-6 border-t border-gray-100">
                    <button 
                      onClick={() => onDeleteProject(project.id)}
                      className="w-full inline-flex justify-center items-center px-4 py-2 border border-red-300 shadow-sm text-sm font-medium rounded-md text-red-700 bg-white hover:bg-red-50 transition-colors"
                    >
                      {t.deleteProject}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-12 text-center py-12 bg-white rounded-lg border border-dashed border-gray-300">
            <Activity className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">{t.noProjects}</h3>
            <p className="mt-1 text-sm text-gray-500">
              There are no projects with this status currently listed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
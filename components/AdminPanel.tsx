import React, { useState } from 'react';
import { Project, ProjectStatus, Language } from '../types';
import { generateProjectDescription } from '../services/geminiService';
import { Plus, Wand2, Loader2, Save } from 'lucide-react';
import { translations } from '../translations';

interface AdminPanelProps {
  onAddProject: (project: Project) => void;
  language?: Language;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({ onAddProject, language = 'en' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState<Partial<Project>>({
    title: '',
    location: '',
    description: '',
    status: ProjectStatus.ONGOING,
    date: new Date().toISOString().split('T')[0]
  });

  const t = translations[language];

  const handleGenerateDescription = async () => {
    if (!formData.title || !formData.location) {
      alert("Please enter a title and location first.");
      return;
    }
    setIsGenerating(true);
    const desc = await generateProjectDescription(formData.title, formData.location);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.description) return;
    
    onAddProject({
      id: Date.now().toString(),
      title: formData.title,
      description: formData.description,
      location: formData.location || 'Unknown',
      status: formData.status as ProjectStatus,
      date: formData.date as string,
      imageUrl: `https://picsum.photos/seed/${Date.now()}/800/600`
    });
    
    setIsOpen(false);
    setFormData({
      title: '',
      location: '',
      description: '',
      status: ProjectStatus.ONGOING,
      date: new Date().toISOString().split('T')[0]
    });
  };

  return (
    <div className="mb-8">
       <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{t.adminDashboard}</h2>
          <p className="text-gray-500">{t.manageProjects}</p>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center px-4 py-2 bg-brand-600 text-white rounded-md hover:bg-brand-700 shadow-md transition-all"
        >
          <Plus className="w-5 h-5 mr-2" />
          {t.addNewProject}
        </button>
      </div>

      {isOpen && (
        <div className="bg-white rounded-xl shadow-xl border border-gray-200 p-6 animate-fade-in-down mb-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">{t.newProjectDetails}</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.projectTitle}</label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  value={formData.title}
                  onChange={e => setFormData({ ...formData, title: e.target.value })}
                  placeholder="e.g. City Line Expansion"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.location}</label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  value={formData.location}
                  onChange={e => setFormData({ ...formData, location: e.target.value })}
                  placeholder="e.g. Adama, Oromia"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.status}</label>
                <select
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  value={formData.status}
                  onChange={e => setFormData({ ...formData, status: e.target.value as ProjectStatus })}
                >
                  <option value={ProjectStatus.ONGOING}>{t.ongoing}</option>
                  <option value={ProjectStatus.COMPLETED}>{t.completed}</option>
                  <option value={ProjectStatus.PLANNED}>{t.planned}</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">{t.date}</label>
                <input
                  type="date"
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                  value={formData.date}
                  onChange={e => setFormData({ ...formData, date: e.target.value })}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">{t.description}</label>
                <button
                  type="button"
                  onClick={handleGenerateDescription}
                  disabled={isGenerating}
                  className="text-xs flex items-center text-brand-600 hover:text-brand-800 font-medium"
                >
                  {isGenerating ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Wand2 className="w-3 h-3 mr-1" />}
                  {t.generateWithAI}
                </button>
              </div>
              <textarea
                required
                rows={4}
                className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-brand-500 focus:border-brand-500"
                value={formData.description}
                onChange={e => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the project activities..."
              />
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="mr-3 px-4 py-2 text-gray-700 hover:text-gray-900 font-medium"
              >
                {t.cancel}
              </button>
              <button
                type="submit"
                className="flex items-center px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 shadow-md transition-all"
              >
                <Save className="w-4 h-4 mr-2" />
                {t.saveProject}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
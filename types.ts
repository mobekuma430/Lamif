export enum ProjectStatus {
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed',
  PLANNED = 'Planned'
}

export interface Project {
  id: string;
  title: string;
  description: string;
  location: string;
  status: ProjectStatus;
  date: string;
  imageUrl?: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  company: string;
  content: string;
  rating: number;
}

export type Role = 'Admin' | 'Viewer';

export interface User {
  id: string;
  username: string;
  password?: string;
  role: Role;
  name: string;
}

export interface CompanyStats {
  projectsCompleted: number;
  clientsServed: number;
  yearsActive: number;
  satisfactionRate: number;
}

export type Language = 'en' | 'om' | 'am';
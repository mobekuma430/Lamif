import { Project, ProjectStatus, Testimonial } from './types';

export const INITIAL_PROJECTS: Project[] = [];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    clientName: 'Abebe Kebede',
    company: 'Oromia Industrial Bureau',
    content: 'Lammiif Electric delivered the project on time and with exceptional quality. Their team is highly professional and safety-conscious.',
    rating: 5
  },
  {
    id: '2',
    clientName: 'Sara Mohammed',
    company: 'Private Real Estate Dev',
    content: 'We hired them for our residential complex power distribution. Great communication and transparent pricing. Highly recommended.',
    rating: 5
  }
];

export const AUTH_CREDENTIALS = {
  username: 'admin',
  password: '12345'
};
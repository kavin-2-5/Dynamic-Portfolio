// Note: Types are now in ../types/index.js as JSDoc comments

export const initialProjects = [
  {
    id: 'p1',
    title: 'Personal Portfolio',
    description: 'Responsive portfolio built with React, TypeScript and Tailwind CSS.',
    image: '/images/portfolio.png',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    demoLink: 'https://portfolio.example.com',
    githubLink: 'https://github.com/yourusername/portfolio',
    featured: true,
    date: new Date().toISOString()
  },
  {
    id: 'p2',
    title: 'Task Manager API',
    description: 'RESTful API for task management using Node, Express and MongoDB.',
    image: '/images/task-api.png',
    technologies: ['Node.js', 'Express', 'MongoDB'],
    demoLink: '',
    githubLink: 'https://github.com/yourusername/task-api',
    featured: false,
    date: new Date().toISOString()
  }
];

export const initialSkills = [
  { id: 's1', name: 'JavaScript', category: 'Programming Languages' },
  { id: 's2', name: 'TypeScript', category: 'Programming Languages' },
  { id: 's3', name: 'React', category: 'Frontend' },
  { id: 's4', name: 'Node.js', category: 'Backend' }
];

export const initialProfile = {
  name: 'Your Name',
  title: 'Full‑Stack Developer',
  bio: 'I build web applications with a focus on performance and user experience.',
  email: 'you@domain.com',
  phone: '',
  location: '',
  socialLinks: {
    github: 'https://github.com/yourusername',
    linkedin: 'https://linkedin.com/in/yourusername',
    twitter: '',
    website: ''
  },
  resume: ''
};

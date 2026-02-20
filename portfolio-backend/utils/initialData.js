// Sample projects for the portfolio
const initialProjects = [
  {
    title: 'Portfolio Website',
    description: 'A responsive portfolio website built with React and Tailwind CSS.',
    image: 'https://images.unsplash.com/photo-1517180102446-f3ece451e9d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    demoLink: 'https://portfolio-demo.com',
    githubLink: 'https://github.com/username/portfolio',
    featured: true,
    date: '2023-06-15',
  },
  {
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce platform with product listings, cart, and checkout functionality.',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80',
    technologies: ['React', 'Node.js', 'MongoDB', 'Express'],
    demoLink: 'https://ecommerce-demo.com',
    githubLink: 'https://github.com/username/ecommerce',
    featured: true,
    date: '2023-04-10',
  },
  {
    title: 'Task Management App',
    description: 'A productivity app for managing tasks and projects with team collaboration features.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1169&q=80',
    technologies: ['React', 'Firebase', 'Material UI'],
    demoLink: 'https://taskmanager-demo.com',
    githubLink: 'https://github.com/username/taskmanager',
    featured: false,
    date: '2023-02-22',
  },
];

// Sample skills for the portfolio
const initialSkills = [
  {
    name: 'React',
    level: 90,
    category: 'Frontend',
  },
  {
    name: 'TypeScript',
    level: 85,
    category: 'Frontend',
  },
  {
    name: 'Node.js',
    level: 80,
    category: 'Backend',
  },
  {
    name: 'CSS/Tailwind',
    level: 90,
    category: 'Frontend',
  },
  {
    name: 'MongoDB',
    level: 75,
    category: 'Backend',
  },
  {
    name: 'UI/UX Design',
    level: 70,
    category: 'Design',
  },
];

// Profile information
const initialProfile = {
  name: 'Alex Johnson',
  title: 'Full Stack Developer',
  bio: 'Passionate developer with 5+ years of experience building modern web applications. Specializing in React, Node.js, and everything in between.',
  email: 'alex@example.com',
  phone: '+1 (555) 123-4567',
  location: 'San Francisco, CA',
  socialLinks: {
    github: 'https://github.com/username',
    linkedin: 'https://linkedin.com/in/username',
    twitter: 'https://twitter.com/username',
    website: 'https://personal-website.com',
  },
  resume: 'https://example.com/resume.pdf'
};

module.exports = {
  initialProjects,
  initialSkills,
  initialProfile
};

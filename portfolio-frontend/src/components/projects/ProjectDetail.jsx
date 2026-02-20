import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { usePortfolio } from '../../context/PortfolioContext';
import Button from '../common/Button';
import { ArrowLeft, Calendar, ExternalLink, Github } from 'lucide-react';

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects } = usePortfolio();
  
  const project = projects.find(p => p.id === id);
  
  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
        <p className="text-gray-600 mb-8">The project you're looking for doesn't exist or has been removed.</p>
        <Link to="/projects">
          <Button variant="primary">Back to Projects</Button>
        </Link>
      </div>
    );
  }
  
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button 
        onClick={() => navigate(-1)} 
        className="flex items-center text-indigo-600 hover:text-indigo-800 mb-6"
      >
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </button>
      
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="h-80 overflow-hidden">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="p-8">
            <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
              <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
              
              <div className="flex items-center gap-4">
                {project.demoLink && (
                  <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="primary" size="md">
                      Live Demo <ExternalLink className="ml-1 h-4 w-4" />
                    </Button>
                  </a>
                )}
                {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                    <Button variant="outlined" size="md">
                      Code <Github className="ml-1 h-4 w-4" />
                    </Button>
                  </a>
                )}
              </div>
            </div>
            
            <div className="flex items-center text-gray-600 text-sm mb-6">
              <Calendar className="h-4 w-4 mr-1" />
              <span>{new Date(project.date).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}</span>
            </div>
            
            <div className="mb-8">
              <h2 className="text-xl font-semibold mb-3">Description</h2>
              <p className="text-gray-700 whitespace-pre-line">{project.description}</p>
            </div>
            
            <div>
              <h2 className="text-xl font-semibold mb-3">Technologies Used</h2>
              <div className="flex flex-wrap gap-2 mt-4">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-medium bg-indigo-100 text-indigo-800 px-2 py-1 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

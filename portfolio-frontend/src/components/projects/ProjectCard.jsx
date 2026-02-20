import { Link } from 'react-router-dom';
import Card from '../common/Card';
import Button from '../common/Button';
import { ExternalLink, Github } from 'lucide-react';
import { formatMonthYear } from '../../utils/formatDate';

export default function ProjectCard({ project }) {
  return (
    <Card hoverable className="h-full flex flex-col">
      <div className="h-48 overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <div className="p-6 flex-grow">
        <div className="flex flex-wrap gap-2 mb-4">
          <div className="min-w-0 flex-1">
            <h3 className="text-sm font-medium text-gray-900 truncate">{project.title}</h3>
            <p className="text-xs text-gray-500 truncate">{project.technologies.join(', ')}</p>
            <p className="text-xs text-gray-400 mt-1">{formatMonthYear(project.date)}</p>
          </div>
        </div>
      </div>
      <div className="px-6 pb-6 pt-2 mt-auto">
        <div className="flex flex-wrap gap-2">
          <Link to={`/projects/${project.id}`} className="flex-1">
            <Button variant="primary" fullWidth>
              Details
            </Button>
          </Link>
          <div className="flex gap-2">
            {project.demoLink && (
              <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary">
                  <ExternalLink size={16} />
                </Button>
              </a>
            )}
            {project.githubLink && (
              <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                <Button variant="secondary">
                  <Github size={16} />
                </Button>
              </a>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}

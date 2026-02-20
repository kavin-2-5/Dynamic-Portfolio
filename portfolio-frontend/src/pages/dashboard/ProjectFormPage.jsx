import { useParams, useNavigate } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import ProjectForm from '../../components/dashboard/ProjectForm';

export default function ProjectFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, addProject, updateProject } = usePortfolio();
  
  const project = id ? projects.find(p => p.id === id) : undefined;
  const isEditing = Boolean(project);
  
  const handleSubmit = (projectData) => {
    if (isEditing && project) {
      updateProject({ ...projectData, id: project.id });
    } else {
      addProject(projectData);
    }
  };
  
  const handleCancel = () => {
    navigate('/dashboard/projects');
  };
  
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        {isEditing ? 'Edit Project' : 'Add New Project'}
      </h1>
      
      <div className="bg-white shadow-md rounded-lg p-6">
        <ProjectForm
          project={project}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

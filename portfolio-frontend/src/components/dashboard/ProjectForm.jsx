import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, TextArea } from '../common/Input';
import Button from '../common/Button';
import { Plus, X } from 'lucide-react';

export default function ProjectForm({ project, onSubmit, onCancel }) {
  const navigate = useNavigate();
  const [formState, setFormState] = useState(
    project || {
      title: '',
      description: '',
      image: '',
      technologies: [],
      demoLink: '',
      githubLink: '',
      featured: false,
      date: new Date().toISOString().split('T')[0]
    }
  );
  const [techInput, setTechInput] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  // store month input as "YYYY-MM"
  const [dateMonth, setDateMonth] = useState(() => {
    if (project?.date) {
      const d = new Date(project.date);
      if (!Number.isNaN(d.getTime())) return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    }
    return '';
  });
  
  const handleChange = (e) => {
    const { name, value, type } = e.target;
    
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? e.target.checked : value
    }));
  };
  
  const handleAddTech = () => {
    if (techInput.trim() && !formState.technologies.includes(techInput.trim())) {
      setFormState((prev) => ({
        ...prev,
        technologies: [...prev.technologies, techInput.trim()]
      }));
      setTechInput('');
    }
  };
  
  const handleRemoveTech = (tech) => {
    setFormState((prev) => ({
      ...prev,
      technologies: prev.technologies.filter((t) => t !== tech)
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      // convert month input to a Date (first day of month)
      const dateIso = dateMonth ? new Date(`${dateMonth}-01`).toISOString() : undefined;
      const payload = {
        ...formState,
        date: dateIso ?? formState.date
      };
      onSubmit(payload);
      setIsSubmitting(false);
      
      // Redirect to projects page after submission
      navigate('/dashboard/projects');
    }, 800);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        type="text"
        name="title"
        label="Project Title"
        placeholder="My Awesome Project"
        value={formState.title}
        onChange={handleChange}
        required
        fullWidth
      />
      
      <TextArea
        name="description"
        label="Project Description"
        placeholder="Describe your project in detail..."
        value={formState.description}
        onChange={handleChange}
        required
        fullWidth
        rows={5}
      />
      
      <Input
        type="url"
        name="image"
        label="Project Image URL"
        placeholder="https://example.com/image.jpg"
        value={formState.image}
        onChange={handleChange}
        required
        fullWidth
      />
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Technologies Used
        </label>
        <div className="flex">
          <Input
            type="text"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
            placeholder="React, Node.js, etc."
            className="rounded-r-none"
          />
          <Button
            type="button"
            onClick={handleAddTech}
            className="rounded-l-none"
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="mt-2 flex flex-wrap gap-2">
          {formState.technologies.map(tech => (
            <div 
              key={tech} 
              className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm flex items-center"
            >
              {tech}
              <button 
                type="button"
                onClick={() => handleRemoveTech(tech)}
                className="ml-1 text-gray-500 hover:text-gray-700"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          type="url"
          name="demoLink"
          label="Demo Link (optional)"
          placeholder="https://example.com"
          value={formState.demoLink}
          onChange={handleChange}
          fullWidth
        />
        
        <Input
          type="url"
          name="githubLink"
          label="GitHub Link (optional)"
          placeholder="https://github.com/username/repo"
          value={formState.githubLink}
          onChange={handleChange}
          fullWidth
        />
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Project Month</label>
          <input
            type="month"
            value={dateMonth}
            onChange={e => setDateMonth(e.target.value)}
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm"
          />
          <p className="text-xs text-gray-400 mt-1">Select month and year (will be saved as the first day of the month).</p>
        </div>
        
        <div className="flex items-center h-full pt-6">
          <input
            type="checkbox"
            id="featured"
            name="featured"
            checked={formState.featured}
            onChange={handleChange}
            className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
          />
          <label htmlFor="featured" className="ml-2 block text-sm text-gray-900">
            Featured Project
          </label>
        </div>
      </div>
      
      <div className="flex justify-end space-x-4 pt-4">
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? (
            <span className="flex items-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Saving...
            </span>
          ) : (
            'Save Project'
          )}
        </Button>
      </div>
    </form>
  );
}

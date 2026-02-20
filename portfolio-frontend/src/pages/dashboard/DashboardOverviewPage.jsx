import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import Card, { CardBody, CardHeader } from '../../components/common/Card';
import Button from '../../components/common/Button';
import { Briefcase, Cpu, Plus } from 'lucide-react';
import { formatMonthYear } from '../../utils/formatDate';

export default function DashboardOverviewPage() {
  const { projects, skills, profile } = usePortfolio();
  
  const stats = [
    { name: 'Total Projects', value: projects.length, icon: <Briefcase className="h-5 w-5" />, path: '/dashboard/projects' },
    { name: 'Total Skills', value: skills.length, icon: <Cpu className="h-5 w-5" />, path: '/dashboard/skills' },
    { name: 'Featured Projects', value: projects.filter(p => p.featured).length, icon: <Briefcase className="h-5 w-5" />, path: '/dashboard/projects' },
  ];
  
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Dashboard</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {stats.map((stat) => (
          <Link key={stat.name} to={stat.path} className="block">
            <Card hoverable className="h-full">
              <CardBody className="flex items-center p-6">
                <div className="rounded-full bg-indigo-100 p-3 mr-4">
                  <div className="text-indigo-600">{stat.icon}</div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </CardBody>
            </Card>
          </Link>
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Recent Projects</h2>
            <Link to="/dashboard/projects/new">
              <Button variant="primary" size="sm">
                <Plus className="h-4 w-4 mr-1" /> Add Project
              </Button>
            </Link>
          </CardHeader>
          <CardBody className="p-0">
            <div className="divide-y">
              {projects.length === 0 ? (
                <div className="py-6 text-center text-gray-500">
                  No projects yet. Add your first project!
                </div>
              ) : (
                projects.slice(0, 5).map((project) => (
                  <div key={project.id} className="flex items-center p-4">
                    <div className="w-12 h-12 flex-shrink-0 bg-gray-200 rounded-md overflow-hidden mr-4">
                      <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-gray-900 truncate">{project.title}</h3>
                      <p className="text-xs text-gray-500 truncate">{project.technologies.join(', ')}</p>
                      <p className="text-xs text-gray-400 mt-1">{formatMonthYear(project.date)}</p>
                    </div>
                    <Link to={`/dashboard/projects/edit/${project.id}`}>
                      <Button variant="secondary" size="sm">Edit</Button>
                    </Link>
                  </div>
                ))
              )}
            </div>
          </CardBody>
        </Card>
        
        <Card>
          <CardHeader className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Recent Skills</h2>
            <Link to="/dashboard/skills/new">
              <Button variant="primary" size="sm">
                <Plus className="h-4 w-4 mr-1" /> Add Skill
              </Button>
            </Link>
          </CardHeader>
          <CardBody className="p-0">
            <div className="divide-y">
              {skills.length === 0 ? (
                <div className="py-6 text-center text-gray-500">
                  No skills yet. Add your first skill!
                </div>
              ) : (
                skills.slice(0, 5).map((skill) => (
                  <div key={skill.id} className="flex items-center p-4">
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-medium text-gray-900">{skill.name}</h3>
                      <p className="text-xs text-gray-500 truncate">{skill.category}</p>
                    </div>
                    <Link to={`/dashboard/skills/edit/${skill.id}`} className="ml-4">
                      <Button variant="secondary" size="sm">Edit</Button>
                    </Link>
                  </div>
                ))
              )}
            </div>
          </CardBody>
        </Card>
      </div>
      
      <div className="mt-8">
        <Card>
          <CardHeader className="flex justify-between items-center">
            <h2 className="text-lg font-medium">Profile Information</h2>
            <Link to="/dashboard/profile">
              <Button variant="primary" size="sm">
                Edit Profile
              </Button>
            </Link>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Name</h3>
                <p className="text-base text-gray-900">{profile.name}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Title</h3>
                <p className="text-base text-gray-900">{profile.title}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Email</h3>
                <p className="text-base text-gray-900">{profile.email}</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-gray-500 mb-1">Phone</h3>
                <p className="text-base text-gray-900">{profile.phone || 'Not specified'}</p>
              </div>
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  );
}

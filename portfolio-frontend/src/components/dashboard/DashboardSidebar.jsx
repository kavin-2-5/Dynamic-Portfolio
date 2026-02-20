import { NavLink, useNavigate } from 'react-router-dom';
import { Briefcase, Cpu, User, House, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { path: '/dashboard', label: 'Overview', icon: <House className="h-5 w-5" /> },
  { path: '/dashboard/projects', label: 'Projects', icon: <Briefcase className="h-5 w-5" /> },
  { path: '/dashboard/skills', label: 'Skills', icon: <Cpu className="h-5 w-5" /> },
  { path: '/dashboard/profile', label: 'Profile', icon: <User className="h-5 w-5" /> },
  { path: '/dashboard/settings', label: 'Admin Settings', icon: <Settings className="h-5 w-5" /> },
];

export default function DashboardSidebar() {
  const { logout, admin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-gray-900 text-white h-screen flex-shrink-0 w-64 hidden md:block">
      <div className="p-5 border-b border-gray-800">
        <h2 className="text-xl font-bold">Dashboard</h2>
        {admin && (
          <p className="text-sm text-gray-400 mt-1">Welcome, {admin.name || admin.username}</p>
        )}
      </div>
      
      <nav className="mt-5 px-2">
        <div className="space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/dashboard'}
              className={({ isActive }) =>
                `group flex items-center px-4 py-3 text-sm font-medium rounded-md transition-colors ${
                  isActive
                    ? 'bg-gray-800 text-white'
                    : 'text-gray-300 hover:bg-gray-700 hover:text-white'
                }`
              }
            >
              <span className="mr-3">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
      
      <div className="absolute bottom-0 w-64 p-4 border-t border-gray-800">
        <NavLink
          to="/"
          className="group flex items-center px-4 py-3 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Back to Site
        </NavLink>
        
        <button
          onClick={handleLogout}
          className="w-full group flex items-center px-4 py-3 text-sm font-medium rounded-md text-gray-300 hover:bg-gray-700 hover:text-white transition-colors mt-2"
        >
          <LogOut className="h-5 w-5 mr-3" />
          Logout
        </button>
      </div>
    </div>
  );
}

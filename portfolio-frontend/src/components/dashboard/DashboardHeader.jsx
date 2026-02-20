import { Link } from 'react-router-dom';
import { Settings} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function DashboardHeader() {
  const { admin } = useAuth();
  
  return (
    <header className="bg-white shadow-sm z-10">
      <div className="px-6 py-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-gray-800">Admin Dashboard</h2>
        
        <div className="flex items-center">
          <Link 
            to="/dashboard/settings"
            className="mr-4 p-2 rounded-md hover:bg-gray-100 text-gray-500"
            title="Admin Settings"
          >
            <Settings className="h-5 w-5" />
          </Link>
          
          <div className="flex items-center">
            <div className="mr-2">
              <span className="text-sm text-gray-600">Logged in as:</span>
              <span className="ml-1 font-medium text-gray-800">{admin?.name || admin?.username}</span>
            </div>
            <div className="h-8 w-8 rounded-full bg-indigo-600 text-white flex items-center justify-center">
              {admin?.name.charAt(0).toUpperCase() || admin?.username.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

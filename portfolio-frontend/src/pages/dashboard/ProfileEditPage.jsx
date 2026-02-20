import { useNavigate } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import ProfileForm from '../../components/dashboard/ProfileForm';

export default function ProfileEditPage() {
  const navigate = useNavigate();
  const { profile, updateProfile } = usePortfolio();
  
  const handleSubmit = (profileData) => {
    updateProfile(profileData);
  };
  
  const handleCancel = () => {
    navigate('/dashboard');
  };
  
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">Edit Profile</h1>
      
      <div className="bg-white shadow-md rounded-lg p-6">
        <ProfileForm
          profile={profile}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

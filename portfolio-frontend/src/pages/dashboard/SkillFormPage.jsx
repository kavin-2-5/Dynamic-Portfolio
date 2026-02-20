import { useNavigate, useParams } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import SkillForm from '../../components/dashboard/SkillForm';

export default function SkillFormPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { skills, addSkill, updateSkill } = usePortfolio();
  
  const skill = id ? skills.find(s => s.id === id) : undefined;
  const isEditing = Boolean(skill);
  
  const handleSubmit = (skillData) => {
    if (isEditing && skill) {
      updateSkill({ ...skillData, id: skill.id });
    } else {
      addSkill(skillData);
    }
  };
  
  const handleCancel = () => {
    navigate('/dashboard/skills');
  };
  
  return (
    <div>
      <h1 className="text-2xl font-semibold text-gray-900 mb-6">
        {isEditing ? 'Edit Skill' : 'Add New Skill'}
      </h1>
      
      <div className="bg-white shadow-md rounded-lg p-6">
        <SkillForm
          skill={skill}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
        />
      </div>
    </div>
  );
}

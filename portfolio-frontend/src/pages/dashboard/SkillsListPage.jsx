import { Link } from 'react-router-dom';
import { usePortfolio } from '../../context/PortfolioContext';
import Button from '../../components/common/Button';
import { Pencil, Plus, Trash2 } from 'lucide-react';

export default function SkillsListPage() {
  const { skills, deleteSkill } = usePortfolio();

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  // Order categories: "Programming Languages" first, then alphabetical
  const orderedCategories = Object.keys(skillsByCategory).sort((a, b) => {
    if (a === 'Programming Languages') return -1;
    if (b === 'Programming Languages') return 1;
    return a.localeCompare(b);
  });

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this skill? This action cannot be undone.')) {
      deleteSkill(id);
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-semibold text-gray-900">Skills</h1>
        <Link to="/dashboard/skills/new">
          <Button variant="primary">
            <Plus className="h-4 w-4 mr-1" /> Add Skill
          </Button>
        </Link>
      </div>

      {skills.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <p className="text-gray-500 mb-4">You haven't added any skills yet.</p>
          <Link to="/dashboard/skills/new">
            <Button variant="primary">Add Your First Skill</Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-8">
          {orderedCategories.map((category, catIdx) => {
            const categorySkills = skillsByCategory[category] || [];
            return (
              <div key={`${category}-${catIdx}`} className="bg-white shadow-md rounded-lg overflow-hidden">
                <div className="bg-gray-50 px-6 py-3 border-b">
                  <h2 className="text-lg font-medium text-gray-800">{category}</h2>
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap gap-2">
                    {categorySkills.map((skill, idx) => (
                      <div
                        key={`${category}-${skill.id ?? skill.name}-${idx}`}
                        className="group relative bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 flex items-center"
                      >
                        <span className="text-sm font-medium text-gray-800">{skill.name}</span>
                        <div className="ml-3 flex space-x-1">
                          <Link to={`/dashboard/skills/edit/${skill.id ?? idx}`}>
                            <Button variant="secondary" size="sm">
                              <Pencil className="h-3 w-3" />
                            </Button>
                          </Link>
                          <Button
                            variant="danger"
                            size="sm"
                            onClick={() => handleDelete(skill.id)}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

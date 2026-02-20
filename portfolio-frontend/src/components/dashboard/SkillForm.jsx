import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../common/Button';

const CATEGORY_OPTIONS = [
  'Programming Languages',
  'Frontend',
  'Backend',
  'Database',
  'Other'
];

export default function SkillForm({ skill, onSubmit, onCancel }) {
  const navigate = useNavigate();
  const [name, setName] = useState(skill?.name ?? '');
  const [category, setCategory] = useState(skill?.category ?? 'Programming Languages');
  const [customCategory, setCustomCategory] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (skill && !CATEGORY_OPTIONS.includes(skill.category)) {
      setCategory('Other');
      setCustomCategory(skill.category);
    }
  }, [skill]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    const finalCategory = category === 'Other' ? (customCategory.trim() || 'Other') : category;
    if (!name.trim() || !finalCategory.trim()) {
      alert('Please provide a skill name and category.');
      setIsSubmitting(false);
      return;
    }
    onSubmit({ id: skill?.id, name: name.trim(), category: finalCategory });
    setIsSubmitting(false);
    if (onCancel) navigate('/dashboard/skills');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Skill Name</label>
        <input
          type="text"
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="React, JavaScript, etc."
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700">Skill Category</label>
        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="mt-1 block w-full rounded-md border-gray-200 shadow-sm"
        >
          {CATEGORY_OPTIONS.map(opt => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {category === 'Other' && (
        <div>
          <label className="block text-sm font-medium text-gray-700">Custom Category</label>
          <input
            type="text"
            value={customCategory}
            onChange={e => setCustomCategory(e.target.value)}
            placeholder="Enter custom category name"
            className="mt-1 block w-full rounded-md border-gray-200 shadow-sm"
          />
        </div>
      )}

      <div className="flex space-x-2">
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Saving...' : 'Save'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={() => {
            if (onCancel) onCancel();
            navigate('/dashboard/skills');
          }}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
}

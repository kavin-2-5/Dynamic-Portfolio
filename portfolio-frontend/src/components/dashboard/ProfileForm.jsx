import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input, TextArea } from '../common/Input';
import Button from '../common/Button';

export default function ProfileForm({ profile, onSubmit, onCancel }) {
  const navigate = useNavigate();
  const [formState, setFormState] = useState(profile);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      // Handle nested properties (social links)
      const [parent, child] = name.split('.');
      setFormState((prev) => {
        const updatedParent = { 
          ...prev[parent]
        };
        updatedParent[child] = value;
        
        return {
          ...prev,
          [parent]: updatedParent
        };
      });
    } else {
      setFormState(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      onSubmit(formState);
      setIsSubmitting(false);
      
      // Redirect to dashboard after submission
      navigate('/dashboard');
    }, 800);
  };
  
  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          type="text"
          name="name"
          label="Full Name"
          placeholder="John Doe"
          value={formState.name}
          onChange={handleChange}
          required
          fullWidth
        />
        
        <Input
          type="text"
          name="title"
          label="Professional Title"
          placeholder="Full Stack Developer"
          value={formState.title}
          onChange={handleChange}
          required
          fullWidth
        />
      </div>
      
      <TextArea
        name="bio"
        label="Professional Bio"
        placeholder="Tell something about yourself, your expertise, and experience..."
        value={formState.bio}
        onChange={handleChange}
        required
        fullWidth
        rows={4}
      />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          type="email"
          name="email"
          label="Email Address"
          placeholder="john@example.com"
          value={formState.email}
          onChange={handleChange}
          required
          fullWidth
        />
        
        <Input
          type="tel"
          name="phone"
          label="Phone Number (optional)"
          placeholder="+1 (123) 456-7890"
          value={formState.phone || ''}
          onChange={handleChange}
          fullWidth
        />
      </div>
      
      <Input
        type="text"
        name="location"
        label="Location (optional)"
        placeholder="San Francisco, CA"
        value={formState.location || ''}
        onChange={handleChange}
        fullWidth
      />
      
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-3">Social Links</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            type="url"
            name="socialLinks.github"
            label="GitHub URL"
            placeholder="https://github.com/username"
            value={formState.socialLinks.github || ''}
            onChange={handleChange}
            fullWidth
          />
          
          <Input
            type="url"
            name="socialLinks.linkedin"
            label="LinkedIn URL"
            placeholder="https://linkedin.com/in/username"
            value={formState.socialLinks.linkedin || ''}
            onChange={handleChange}
            fullWidth
          />
          
          <Input
            type="url"
            name="socialLinks.twitter"
            label="Twitter URL"
            placeholder="https://twitter.com/username"
            value={formState.socialLinks.twitter || ''}
            onChange={handleChange}
            fullWidth
          />
          
          <Input
            type="url"
            name="socialLinks.website"
            label="Personal Website"
            placeholder="https://yourwebsite.com"
            value={formState.socialLinks.website || ''}
            onChange={handleChange}
            fullWidth
          />
        </div>
      </div>
      
      <Input
        type="url"
        name="resume"
        label="Resume URL (optional)"
        placeholder="https://example.com/resume.pdf"
        value={formState.resume || ''}
        onChange={handleChange}
        fullWidth
      />
      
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
            'Save Profile'
          )}
        </Button>
      </div>
    </form>
  );
}

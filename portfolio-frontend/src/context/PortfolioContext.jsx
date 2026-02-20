import { createContext, useContext, useState, useEffect } from 'react';
// Note: Types are now in ../types/index.js as JSDoc comments
import useLocalStorage from '../hooks/useLocalStorage';
import { initialProjects, initialSkills, initialProfile } from '../data/initialData';
import { 
  getProjects, 
  getSkills, 
  getProfile,
  createProject,
  updateProject as apiUpdateProject,
  deleteProject as apiDeleteProject,
  createSkill,
  updateSkill as apiUpdateSkill,
  deleteSkill as apiDeleteSkill,
  updateProfile as apiUpdateProfile
} from '../services/api';

const PortfolioContext = createContext(undefined);

export function PortfolioProvider({ children }) {
  const [projects, setProjects] = useLocalStorage('projects', () => initialProjects);
  const [skills, setSkills] = useLocalStorage('skills', () => initialSkills);
  const [profile, setProfile] = useLocalStorage('profile', () => initialProfile);
  const [loading, setLoading] = useState(true);

  // Fetch data on component mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch projects
        try {
          const projectsResponse = await getProjects();
          if (projectsResponse.data) {
            setProjects(projectsResponse.data);
          }
        } catch (error) {
          console.error('Error fetching projects:', error);
          // Keep using initialProjects as fallback
        }

        // Fetch skills
        try {
          const skillsResponse = await getSkills();
          if (skillsResponse.data) {
            setSkills(skillsResponse.data);
          }
        } catch (error) {
          console.error('Error fetching skills:', error);
          // Keep using initialSkills as fallback
        }

        // Fetch profile
        try {
          const profileResponse = await getProfile();
          if (profileResponse.data) {
            setProfile(profileResponse.data);
          }
        } catch (error) {
          console.error('Error fetching profile:', error);
          // Keep using initialProfile as fallback
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Add project with API
  const addProject = async (project) => {
    try {
      const response = await createProject(project);
      setProjects([...projects, response.data]);
    } catch (error) {
      console.error('Error adding project:', error);
    }
  };

  // Update project with API
  const updateProject = async (updatedProject) => {
    try {
      const response = await apiUpdateProject(updatedProject.id, updatedProject);
      setProjects(projects.map(project => 
        project.id === updatedProject.id ? response.data : project
      ));
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  // Delete project with API
  const deleteProject = async (id) => {
    try {
      await apiDeleteProject(id);
      setProjects(projects.filter(project => project.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  // Add skill with API
  const addSkill = async (skill) => {
    try {
      const response = await createSkill(skill);
      setSkills([...skills, response.data]);
    } catch (error) {
      console.error('Error adding skill:', error);
    }
  };

  // Update skill with API
  const updateSkill = async (updatedSkill) => {
    try {
      const response = await apiUpdateSkill(updatedSkill.id, updatedSkill);
      setSkills(skills.map(skill => 
        skill.id === updatedSkill.id ? response.data : skill
      ));
    } catch (error) {
      console.error('Error updating skill:', error);
    }
  };

  // Delete skill with API
  const deleteSkill = async (id) => {
    try {
      await apiDeleteSkill(id);
      setSkills(skills.filter(skill => skill.id !== id));
    } catch (error) {
      console.error('Error deleting skill:', error);
    }
  };

  // Update profile with API
  const updateProfile = async (updatedProfile) => {
    try {
      const response = await apiUpdateProfile(updatedProfile);
      setProfile(response.data);
    } catch (error) {
      console.error('Error updating profile:', error);
    }
  };

  return (
    <PortfolioContext.Provider
      value={{
        projects,
        skills,
        profile,
        loading,
        addProject,
        updateProject,
        deleteProject,
        addSkill,
        updateSkill,
        deleteSkill,
        updateProfile,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (context === undefined) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
}

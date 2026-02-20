import axios from 'axios';
// Note: Types are now in ../types/index.js as JSDoc comments

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  withCredentials: true
});

// Add request interceptor for auth token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers = config.headers || {};
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Utility to normalize MongoDB _id to id for frontend
export const normalizeId = (item) => {
  const { _id, ...rest } = item;
  return {
    ...rest,
    id: _id || '',
    _id,
  };
};

// Project endpoints
export const getProjects = async () => {
  const response = await api.get('/projects');
  return {
    ...response,
    data: response.data.map(normalizeId)
  };
};

export const getProject = async (id) => {
  const response = await api.get(`/projects/${id}`);
  return {
    ...response,
    data: normalizeId(response.data)
  };
};

export const createProject = (project) => api.post('/projects', project);
export const updateProject = (id, project) => api.put(`/projects/${id}`, project);
export const deleteProject = (id) => api.delete(`/projects/${id}`);

// Skill endpoints
export const getSkills = async () => {
  const response = await api.get('/skills');
  return {
    ...response,
    data: response.data.map(normalizeId)
  };
};

export const getSkill = async (id) => {
  const response = await api.get(`/skills/${id}`);
  return {
    ...response,
    data: normalizeId(response.data)
  };
};

export const createSkill = (skill) => api.post('/skills', skill);
export const updateSkill = (id, skill) => api.put(`/skills/${id}`, skill);
export const deleteSkill = (id) => api.delete(`/skills/${id}`);

// Profile endpoints
export const getProfile = async () => {
  const response = await api.get('/profile');
  return {
    ...response,
    data: normalizeId(response.data)
  };
};

export const updateProfile = (profile) => api.put('/profile', profile);

export default api;

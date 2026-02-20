import api from './api';

export const login = (data) => {
  return api.post('/auth/login', data);
};

export const register = (data) => {
  return api.post('/auth/register', data);
};

export const getCurrentAdmin = () => {
  return api.get('/auth/me');
};

export const updateProfile = (data) => {
  return api.put('/auth/profile', data);
};

export const changePassword = (data) => {
  return api.put('/auth/change-password', data);
};

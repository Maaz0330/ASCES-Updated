import { userModuleApi } from './api';

export const authService = {
  login: async (credentials) => {
    const response = await userModuleApi.post('/auth/login', credentials);
    return response.data;
  },
  
  register: async (userData) => {
    const response = await userModuleApi.post('/users/register', userData);
    return response.data;
  },

  getAllUsers: async () => {
    const response = await userModuleApi.get('/users');
    return response.data;
  }
};

import { userModuleApi } from './api';

export const moduleService = {
  getAllModules: async () => {
    const response = await userModuleApi.get('/modules');
    return response.data;
  },
  
  getModuleById: async (id) => {
    const response = await userModuleApi.get(`/modules/${id}`);
    return response.data;
  },

  getModulesByCategory: async (category) => {
    const response = await userModuleApi.get(`/modules/category/${category}`);
    return response.data;
  }
};

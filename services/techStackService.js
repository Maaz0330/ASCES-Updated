import { userModuleApi } from './api';

export const techStackService = {
  getAllTechStacks: async () => {
    const response = await userModuleApi.get('/tech-stack');
    return response.data;
  },
  
  getTechStackById: async (id) => {
    const response = await userModuleApi.get(`/tech-stack/${id}`);
    return response.data;
  },

  getTechStacksByType: async (type) => {
    const response = await userModuleApi.get(`/tech-stack/type/${type}`);
    return response.data;
  }
};

import { estimationApi } from './api';

export const estimateService = {
  createEstimate: async (estimateData) => {
    const response = await estimationApi.post('/estimate', estimateData);
    return response.data;
  },
  
  getEstimateById: async (id) => {
    const response = await estimationApi.get(`/estimate/${id}`);
    return response.data;
  },

  getEstimatesByUserId: async (userId) => {
    const response = await estimationApi.get(`/estimate/user/${userId}`);
    return response.data;
  }
};

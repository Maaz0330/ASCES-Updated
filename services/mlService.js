import { mlApi } from './api';

export const mlService = {
  predict: async (data) => {
    const response = await mlApi.post('/predict', data);
    return response.data;
  },
  
  getMetrics: async () => {
    const response = await mlApi.get('/model/metrics');
    return response.data;
  }
};

import axios from 'axios';

// Base URLs
const USER_MODULE_URL = 'http://localhost:8081/api';
const ESTIMATION_URL = 'http://localhost:8082/api';
const ML_URL = 'http://localhost:5000';

// Axios instance for User & Module Service
export const userModuleApi = axios.create({
  baseURL: USER_MODULE_URL,
});

// Axios instance for Estimation Service
export const estimationApi = axios.create({
  baseURL: ESTIMATION_URL,
});

// Axios instance for ML Prediction Service
export const mlApi = axios.create({
  baseURL: ML_URL,
});

// Request Interceptor to add JWT token
const authInterceptor = (config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

userModuleApi.interceptors.request.use(authInterceptor, (error) => Promise.reject(error));
estimationApi.interceptors.request.use(authInterceptor, (error) => Promise.reject(error));

// Error Interceptor
const errorInterceptor = (error) => {
  if (error.response && error.response.status === 401) {
    // Optionally handle token expiration (e.g., logout user)
    // localStorage.removeItem('token');
    // window.location.href = '/login';
  }
  return Promise.reject(error);
};

userModuleApi.interceptors.response.use((res) => res, errorInterceptor);
estimationApi.interceptors.response.use((res) => res, errorInterceptor);

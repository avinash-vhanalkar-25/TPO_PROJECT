import axios from 'axios';
import { env } from '../config/env';

// Authenticated API instance (attaches JWT for protected routes)
const api = axios.create({
  baseURL: env.API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor (Attach JWT)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

// Response interceptor (Global error handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    return Promise.reject(error);
  }
);

export const publicApi = axios.create({
  baseURL: env.API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const getModelData = async (modelName: string, payload: any = {}) => {
  try {
    const response = await api.post(`/api/v1/get/${modelName}`, payload);
    return response.data;
  } catch (error) {
    console.error(`Error fetching ${modelName}:`, error);
    throw error;
  }
};

export const postModelData = async (modelName: string, payload: any = {}) => {
  try {
    const response = await api.post(`/api/v1/post/${modelName}`, payload);
    return response.data;
  } catch (error) {
    console.error(`Error posting ${modelName}:`, error);
    throw error;
  }
};

export default api;

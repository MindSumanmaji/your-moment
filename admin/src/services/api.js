import axios from 'axios';
import { auth } from '../config/firebase';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
});

api.interceptors.request.use(async (config) => {
  const user = auth.currentUser;
  if (user) {
    const token = await user.getIdToken();
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;

export const getAdminConfig = () => api.get('/admin/config');
export const updateAdminSettings = (settings) => api.put('/admin/settings', { settings });
export const updateAdminPacks = (packs) => api.put('/admin/packs', { packs });
export const updateAdminTemplates = (templates) => api.put('/admin/templates', { templates });

import axios from 'axios';

export const api = axios.create({ baseURL: import.meta.env.VITE_API_URL });

api.interceptors.request.use((c) => {
  const t = localStorage.getItem('token');
  if (t) c.headers.Authorization = `Bearer ${t}`;
  return c;
});

api.interceptors.response.use((r) => r, (e) => {
  if (e.response?.status === 401 && !e.config.url.includes('/auth/')) {
    localStorage.removeItem('token');
    location.href = '/login';
  }
  return Promise.reject(e);
});

export const errMsg = (e: any): string => e.response?.data?.message ?? 'Error de conexión';
export const errCode = (e: any): string => e.response?.data?.code;

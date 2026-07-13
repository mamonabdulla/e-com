import axios from 'axios';

const apiUrl =
  process.env.NEXT_PUBLIC_API_URL ??
  'http://localhost:5000';

const api = axios.create({
  baseURL: apiUrl.replace(/\/+$/, ''),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('token');

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }

    return config;
  },
  (error: unknown) => Promise.reject(error),
);

export default api;
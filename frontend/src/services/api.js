import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ===== Auth =====
export const authAPI = {
  googleLogin: (token) => api.post('/auth/google', { token }),
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  adminLogin: (password) => api.post('/auth/admin/login', { password }),
};

// ===== Chat =====
export const chatAPI = {
  sendMessage: (message) => api.post('/chat/message', { message }),
  getHistory: () => api.get('/chat/history'),
};

// ===== Profile =====
export const profileAPI = {
  get: () => api.get('/profile'),
};

// ===== Roadmap =====
export const roadmapAPI = {
  generate: () => api.post('/roadmap/generate'),
  get: () => api.get('/roadmap'),
  updateProgress: (data) => api.patch('/roadmap/progress', data),
};

// ===== Jobs =====
export const jobsAPI = {
  get: (role, country) => {
    const params = {};
    if (role) params.role = role;
    if (country) params.country = country;
    return api.get('/jobs', { params });
  },
  getCountries: () => api.get('/jobs/countries'),
};

// ===== Resume Scoring =====
export const resumeAPI = {
  score: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/resume/score', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getHistory: () => api.get('/resume/history'),
};

// ===== Admin =====
export const adminAPI = {
  getUsers: () => api.get('/admin/users'),
  getUserDetail: (id) => api.get(`/admin/users/${id}`),
};

export default api;

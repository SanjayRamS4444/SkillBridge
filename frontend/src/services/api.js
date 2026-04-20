import axios from 'axios';

const api = axios.create({ baseURL: 'http://localhost:5000/api' });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(err);
  }
);

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data) => api.put('/auth/profile', data),
};

export const internshipAPI = {
  getAll: (params) => api.get('/internships', { params }),
  getOne: (id) => api.get(`/internships/${id}`),
  getRecommended: () => api.get('/internships/recommended'),
  getMy: () => api.get('/internships/my'),
  create: (data) => api.post('/internships', data),
  update: (id, data) => api.put(`/internships/${id}`, data),
  remove: (id) => api.delete(`/internships/${id}`),
};

export const applicationAPI = {
  apply: (id, data) => api.post(`/applications/${id}/apply`, data),
  getMy: () => api.get('/applications/my'),
  getForInternship: (id) => api.get(`/applications/internship/${id}`),
  updateStatus: (id, data) => api.put(`/applications/${id}/status`, data),
};

export const assessmentAPI = {
  getAll: () => api.get('/assessments'),
  getOne: (id) => api.get(`/assessments/${id}`),
  submit: (id, data) => api.post(`/assessments/${id}/submit`, data),
  getMyResults: () => api.get('/assessments/results'),
  create: (data) => api.post('/assessments', data),
};

export const messageAPI = {
  getContacts: () => api.get('/messages/contacts'),
  getConversation: (userId) => api.get(`/messages/${userId}`),
  send: (userId, data) => api.post(`/messages/${userId}`, data),
};

export const adminAPI = {
  getStats: () => api.get('/admin/stats'),
  getUsers: (role) => api.get('/admin/users', { params: { role } }),
  approveUser: (id) => api.put(`/admin/users/${id}/approve`),
  deleteUser: (id) => api.delete(`/admin/users/${id}`),
  getInternships: () => api.get('/admin/internships'),
  toggleInternship: (id) => api.put(`/admin/internships/${id}/toggle`),
};

export default api;

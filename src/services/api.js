import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
apiClient.interceptors.response.use(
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

export const authService = {
  register: (data) => apiClient.post('/auth/register', data),
  login: (data) => apiClient.post('/auth/login', data),
  getMe: () => apiClient.get('/auth/me'),
};

export const userService = {
  getAllUsers: () => apiClient.get('/users'),
  searchUsers: (query) => apiClient.get(`/users/search?query=${query}`),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  getOrCreateConversation: (id) => apiClient.get(`/users/${id}/conversation`),
};

export const conversationService = {
  getConversations: () => apiClient.get('/conversations'),
  getMessages: (id, page = 1, limit = 50) =>
    apiClient.get(`/conversations/${id}/messages?page=${page}&limit=${limit}`),
  createMessage: (id, data) => apiClient.post(`/conversations/${id}/messages`, data),
  markMessageAsSeen: (id) => apiClient.patch(`/messages/${id}/seen`),
  deleteMessage: (id) => apiClient.delete(`/messages/${id}`),
};

export default apiClient;

// API utility functions for the chat application
import axios from 'axios';

const API_BASE_URL = process.env.NODE_ENV === 'production' 
  ? `${window.location.origin}/api`
  : 'http://localhost:5000/api';

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add token to all requests
client.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Handle response errors
client.interceptors.response.use(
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

export const authAPI = {
  register: (username, email, password) =>
    client.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    client.post('/auth/login', { email, password }),
  logout: () => client.post('/auth/logout'),
};

export const usersAPI = {
  getAllUsers: () => client.get('/users'),
};

export const messagesAPI = {
  getMessages: (userId) => client.get(`/chats/${userId}/messages`),
  sendMessage: (userId, message) =>
    client.post(`/chats/${userId}/messages`, { message }),
};

export default client;

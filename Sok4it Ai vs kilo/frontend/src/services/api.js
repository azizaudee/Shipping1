import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Clear token and redirect to login
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  getMe: () => api.get('/auth/me'),
  changePassword: (data) => api.put('/auth/password', data),
  updateProfile: (data) => api.put('/auth/profile', data),
  register: (data) => api.post('/auth/register', data),
};

// Shipping Requests API
export const shippingAPI = {
  create: (data) => api.post('/shipping-requests', data),
  track: (trackingNumber) => api.get(`/shipping-requests/track/${trackingNumber}`),
  getAll: (params) => api.get('/shipping-requests', { params }),
  getById: (id) => api.get(`/shipping-requests/${id}`),
  update: (id, data) => api.put(`/shipping-requests/${id}`, data),
  delete: (id) => api.delete(`/shipping-requests/${id}`),
  getStats: () => api.get('/shipping-requests/stats/overview'),
};

// Cities API
export const citiesAPI = {
  getAll: (params) => api.get('/cities', { params }),
  getById: (id) => api.get(`/cities/${id}`),
  create: (data) => api.post('/cities', data),
  update: (id, data) => api.put(`/cities/${id}`, data),
  delete: (id) => api.delete(`/cities/${id}`),
  bulkCreate: (cities) => api.post('/cities/bulk', { cities }),
};

// Shipping Methods API
export const shippingMethodsAPI = {
  getAll: (params) => api.get('/shipping-methods', { params }),
  getById: (id) => api.get(`/shipping-methods/${id}`),
  create: (data) => api.post('/shipping-methods', data),
  update: (id, data) => api.put(`/shipping-methods/${id}`, data),
  delete: (id) => api.delete(`/shipping-methods/${id}`),
};

// Users API
export const usersAPI = {
  getAll: (params) => api.get('/users', { params }),
  getEmployees: () => api.get('/users/employees'),
  getById: (id) => api.get(`/users/${id}`),
  update: (id, data) => api.put(`/users/${id}`, data),
  resetPassword: (id, newPassword) => api.put(`/users/${id}/password`, { newPassword }),
  delete: (id) => api.delete(`/users/${id}`),
};

// Contact API
export const contactAPI = {
  submit: (data) => api.post('/contact', data),
};

// Payments API
export const paymentsAPI = {
  getConfig: () => api.get('/payments/config'),
  createOrder: (shippingRequestId) => api.post('/payments/create-order', { shippingRequestId }),
  captureOrder: (orderId, shippingRequestId) => api.post('/payments/capture-order', { orderId, shippingRequestId }),
  setCashOnDelivery: (shippingRequestId) => api.post('/payments/cash-on-delivery', { shippingRequestId }),
};

export default api;
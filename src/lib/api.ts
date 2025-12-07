import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Users API
export const usersApi = {
  getAll: () => api.get('/users'),
  getById: (id: string) => api.get(`/users/${id}`),
  getByEmail: (email: string) => api.get(`/users?email=${email}`),
  create: (data: any) => api.post('/users', data),
  update: (id: string, data: any) => api.patch(`/users/${id}`, data),
  delete: (id: string) => api.delete(`/users/${id}`),
};

// Properties API
export const propertiesApi = {
  getAll: (params?: any) => api.get('/properties', { params }),
  getById: (id: string) => api.get(`/properties/${id}`),
  getByOwner: (ownerId: string) => api.get(`/properties?ownerId=${ownerId}`),
  getByCity: (city: string) => api.get(`/properties?city=${city}`),
  getFeatured: () => api.get('/properties?highlight=true'),
  getRecent: (limit = 4) => 
    api.get(`/properties?_sort=datePosted&_order=desc&_limit=${limit}`),
  create: (data: any) => api.post('/properties', data),
  update: (id: string, data: any) => api.patch(`/properties/${id}`, data),
  delete: (id: string) => api.delete(`/properties/${id}`),
};

// Appointments API
export const appointmentsApi = {
  getAll: (params?: any) => api.get('/appointments', { params }),
  getById: (id: string) => api.get(`/appointments/${id}`),
  getByUser: (userId: string) => api.get(`/appointments?userId=${userId}`),
  getByOwner: (ownerId: string) => api.get(`/appointments?ownerId=${ownerId}`),
  getByProperty: (propertyId: string) => 
    api.get(`/appointments?propertyId=${propertyId}`),
  create: (data: any) => api.post('/appointments', data),
  update: (id: string, data: any) => api.patch(`/appointments/${id}`, data),
  delete: (id: string) => api.delete(`/appointments/${id}`),
};

import { api } from './client';

export const usersApi = {
  getProfile: (email) => api.get(`/users/profile?email=${encodeURIComponent(email)}`),
  updateProfile: (payload) => api.put('/users/profile', payload),
  listClients: () => api.get('/users/clients'),
  deleteClient: (id) => api.delete(`/users/clients/${id}`),
};

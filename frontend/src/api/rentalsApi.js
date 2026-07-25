import { api } from './client';

export const rentalsApi = {
  create: (payload) => api.post('/rentals', payload),
  listMine: (userId) => api.get(`/rentals/mine?userId=${userId}`),
  cancel: (id) => api.delete(`/rentals/${id}`),
};

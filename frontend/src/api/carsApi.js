import { api } from './client';

export const carsApi = {
  list: () => api.get('/cars'),
  create: (payload) => api.post('/cars', payload),
  remove: (id) => api.delete(`/cars/${id}`),
};

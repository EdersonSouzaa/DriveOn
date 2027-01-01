import { api } from './client';

export const authApi = {
  login: (email, senha) => api.post('/auth/login', { email, senha }),
  logout: () => api.post('/auth/logout'),
  signup: (payload) => api.post('/auth/signup', payload),
};

import { api } from './client';

export const authApi = {
  login: (email, senha) => api.post('/auth/login', { email, senha }),
  signup: (payload) => api.post('/auth/signup', payload),
};

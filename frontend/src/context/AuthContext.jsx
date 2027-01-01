import { createContext, useContext, useEffect, useState } from 'react';
import { authApi } from '../api/authApi';

const AuthContext = createContext(null);
const STORAGE_KEY = 'driveon_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, [user]);

  useEffect(() => {
    const onExpired = () => setUser(null);
    window.addEventListener('driveon:sessao-encerrada', onExpired);
    return () => window.removeEventListener('driveon:sessao-encerrada', onExpired);
  }, []);

  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
    authApi.logout().catch((error) => console.error('Erro ao encerrar a sessão:', error));
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de um AuthProvider');
  }
  return context;
}

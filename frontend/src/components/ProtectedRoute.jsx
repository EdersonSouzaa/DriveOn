import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function ProtectedRoute({ children, role }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user) {
    // Uma busca feita na página inicial é retomada depois do login.
    const state = location.search ? { from: location.pathname + location.search } : undefined;
    return <Navigate to="/login" replace state={state} />;
  }

  if (role && user.tipoUsuario !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

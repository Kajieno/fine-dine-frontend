import { Navigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext.jsx';

export function ProtectedRoute({ children, allowedRole, loginPath }) {
  const { token, user } = useAuth();

  if (!token || !user) {
    return <Navigate to={loginPath} replace />;
  }
  if (allowedRole && user.role !== allowedRole) {
    return <Navigate to={loginPath} replace />;
  }
  return children;
}

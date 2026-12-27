import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function RoleRoute({ allowedRole, redirectTo, children }) {
  const { user } = useAuth();
  const location = useLocation();

  if (!user || user.role !== allowedRole) {
    return <Navigate to={redirectTo} state={{ from: location.pathname }} replace />;
  }

  return children;
}

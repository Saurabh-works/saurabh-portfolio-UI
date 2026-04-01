import { Navigate } from 'react-router-dom';

function ProtectedRoute({ children }) {
  return localStorage.getItem('portfolio_admin_token') ? children : <Navigate to="/admin" replace />;
}

export default ProtectedRoute;

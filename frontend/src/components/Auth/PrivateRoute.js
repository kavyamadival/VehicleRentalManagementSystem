import { jwtDecode } from 'jwt-decode';
import { Navigate } from 'react-router-dom';
import '../../styles/auth/PrivateRoute.css';
export default function PrivateRoute({ children, allowedRoles }) {
  const token = localStorage.getItem('token');
  
  if (!token) return <Navigate to="/login" />;

  try {
    const { role } = jwtDecode(token);
    return allowedRoles.includes(role) ? children : <Navigate to="/login" />;
  } catch (error) {
    console.error('Invalid token:', error);
    return <Navigate to="/login" />;
  }
}
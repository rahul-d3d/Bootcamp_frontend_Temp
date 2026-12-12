import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
export default function RoleBasedRoute({ allowed }) { const { role } = useAuth(); return allowed.includes(String(role ?? '').toUpperCase()) ? <Outlet /> : <Navigate to="/unauthorized" replace />; }

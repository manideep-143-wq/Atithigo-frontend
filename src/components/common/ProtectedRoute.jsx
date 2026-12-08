import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth, homeForRole } from '../../context/AuthContext'

// Frontend guard only. The Django API must enforce permissions again on every request.
export default function ProtectedRoute({ role }) {
  const { user } = useAuth()
  const loc = useLocation()
  if (!user) return <Navigate to="/login" state={{ from: loc.pathname }} replace />
  if (role && user.role !== role) return <Navigate to={homeForRole(user.role)} replace />
  return <Outlet />
}

import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function RequireRole({ role }) {
  const { session } = useAuth()
  if (!session || session.role !== role) {
    return <Navigate to="/" replace />
  }
  return <Outlet />
}

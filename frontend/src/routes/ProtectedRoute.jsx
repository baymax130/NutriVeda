import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { LoadingScreen } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/utils/constants'

export default function ProtectedRoute({ requireProfile = true }) {
  const { isAuthenticated, isProfileComplete, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />
  }

  if (requireProfile && !isProfileComplete && location.pathname !== ROUTES.PROFILE_SETUP) {
    return <Navigate to={ROUTES.PROFILE_SETUP} replace />
  }

  if (isProfileComplete && location.pathname === ROUTES.PROFILE_SETUP) {
    return <Navigate to={ROUTES.DASHBOARD} replace />
  }

  return <Outlet />
}

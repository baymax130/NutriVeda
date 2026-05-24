import { Navigate, Outlet } from 'react-router-dom'
import { LoadingScreen } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/utils/constants'

/** Requires auth + completed profile setup before dosha quiz */
export default function DoshaQuizRoute() {
  const { isAuthenticated, isProfileComplete, loading } = useAuth()

  if (loading) return <LoadingScreen />

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }

  if (!isProfileComplete) {
    return <Navigate to={ROUTES.PROFILE_SETUP} replace />
  }

  return <Outlet />
}

import { Navigate, Outlet } from 'react-router-dom'
import { LoadingScreen } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/utils/constants'

export default function GuestRoute() {
  const { isAuthenticated, isProfileComplete, loading } = useAuth()

  if (loading) return <LoadingScreen />

  if (isAuthenticated) {
    return (
      <Navigate
        to={isProfileComplete ? ROUTES.DASHBOARD : ROUTES.PROFILE_SETUP}
        replace
      />
    )
  }

  return <Outlet />
}

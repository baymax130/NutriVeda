import { Navigate, Outlet } from 'react-router-dom'
import { LoadingScreen } from '@/components/ui'
import { useAuth } from '@/hooks/useAuth'
import { ROUTES } from '@/utils/constants'

/** Requires completed dosha quiz before meal plan access */
export default function MealPlanRoute() {
  const { isAuthenticated, user, loading } = useAuth()

  if (loading) return <LoadingScreen />

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} replace />
  }

  if (!user?.dosha_quiz_completed && !user?.dosha) {
    return <Navigate to={ROUTES.DOSHA_QUIZ} replace />
  }

  return <Outlet />
}

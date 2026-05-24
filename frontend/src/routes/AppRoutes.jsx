import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from '@/routes/ProtectedRoute'
import GuestRoute from '@/routes/GuestRoute'
import DoshaQuizRoute from '@/routes/DoshaQuizRoute'
import MealPlanRoute from '@/routes/MealPlanRoute'
import MainLayout from '@/layouts/MainLayout'
import AuthLayout from '@/layouts/AuthLayout'
import DashboardLayout from '@/layouts/DashboardLayout'
import Home from '@/pages/Home'
import Login from '@/pages/Login'
import Signup from '@/pages/Signup'
import ProfileSetup from '@/pages/ProfileSetup'
import Dashboard from '@/pages/Dashboard'
import Profile from '@/pages/Profile'
import DoshaQuiz from '@/pages/DoshaQuiz'
import MealPlan from '@/pages/MealPlan'
import MealLogger from '@/pages/MealLogger'
import FoodSearch from '@/pages/FoodSearch'
import Chatbot from '@/pages/Chatbot'
import { ROUTES } from '@/utils/constants'

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={ROUTES.HOME} element={<Home />} />
      </Route>

      <Route element={<GuestRoute />}>
        <Route element={<AuthLayout />}>
          <Route path={ROUTES.LOGIN} element={<Login />} />
          <Route path={ROUTES.SIGNUP} element={<Signup />} />
        </Route>
      </Route>

      <Route element={<ProtectedRoute requireProfile={false} />}>
        <Route path={ROUTES.PROFILE_SETUP} element={<ProfileSetup />} />
      </Route>

      <Route path="/onboarding" element={<Navigate to={ROUTES.PROFILE_SETUP} replace />} />

      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route element={<DoshaQuizRoute />}>
            <Route path={ROUTES.DOSHA_QUIZ} element={<DoshaQuiz />} />
          </Route>
          <Route path={ROUTES.DASHBOARD} element={<Dashboard />} />
          <Route path={ROUTES.PROFILE} element={<Profile />} />
          <Route element={<MealPlanRoute />}>
            <Route path={ROUTES.MEAL_PLAN} element={<MealPlan />} />
            <Route path={ROUTES.MEAL_LOGGER} element={<MealLogger />} />
          </Route>
          <Route path={ROUTES.FOOD_SEARCH} element={<FoodSearch />} />
          <Route path={ROUTES.CHATBOT} element={<Chatbot />} />
        </Route>
      </Route>

      <Route path="*" element={<Navigate to={ROUTES.HOME} replace />} />
    </Routes>
  )
}

import { ROUTES } from '@/utils/constants'

export const publicNavLinks = [
  { label: 'Home', path: ROUTES.HOME },
  { label: 'Login', path: ROUTES.LOGIN },
  { label: 'Sign up', path: ROUTES.SIGNUP },
]

export const sidebarNavLinks = [
  { label: 'Dashboard', path: ROUTES.DASHBOARD, icon: '◉' },
  { label: 'Dosha Quiz', path: ROUTES.DOSHA_QUIZ, icon: '☯' },
  { label: 'Meal Plan', path: ROUTES.MEAL_PLAN, icon: '🍃' },
  { label: 'Meal Logger', path: ROUTES.MEAL_LOGGER, icon: '📝' },
  { label: 'Food Search', path: ROUTES.FOOD_SEARCH, icon: '🔍' },
  { label: 'AYUR AI', path: ROUTES.CHATBOT, icon: '✦' },
  { label: 'Profile', path: ROUTES.PROFILE, icon: '👤' },
]

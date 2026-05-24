export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  SIGNUP: '/signup',
  PROFILE_SETUP: '/profile-setup',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  DOSHA_QUIZ: '/dosha-quiz',
  MEAL_PLAN: '/meal-plan',
  MEAL_LOGGER: '/meal-logger',
  FOOD_SEARCH: '/food-search',
  CHATBOT: '/chatbot',
}

/** @deprecated use PROFILE_SETUP */
export const ROUTES_LEGACY_ONBOARDING = '/onboarding'

export const HOME_SECTIONS = {
  HERO: 'hero',
  FEATURES: 'features',
  DOSHAS: 'doshas',
  ABOUT: 'about',
  STATS: 'stats',
  TESTIMONIALS: 'testimonials',
  CTA: 'cta',
}

export const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

export const STORAGE_KEYS = {
  TOKEN: 'nutriveda_token',
  USER: 'nutriveda_user',
  REMEMBER_ME: 'nutriveda_remember_me',
  SESSION_TOKEN: 'nutriveda_session_token',
  SESSION_USER: 'nutriveda_session_user',
}

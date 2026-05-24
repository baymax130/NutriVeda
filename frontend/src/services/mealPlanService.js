import api from '@/services/api'

export const mealPlanService = {
  getLatest: () => api.get('/meal-plan/latest'),
  generate: () => api.post('/meal-plan/generate'),
}

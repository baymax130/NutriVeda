import api from '@/services/api'

export const mealLogService = {
  log: (payload) => api.post('/meals/log', payload),
  history: (params) => api.get('/meals/history', { params }),
}

import api from '@/services/api'

export const wellnessService = {
  getStats: () => api.get('/wellness/stats'),
  getWeekly: () => api.get('/wellness/weekly'),
  getHydration: () => api.get('/wellness/hydration'),
  getTrends: () => api.get('/wellness/trends'),
}

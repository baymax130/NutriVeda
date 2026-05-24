import api from '@/services/api'

export const foodService = {
  search: (q, config) => api.get('/foods/search', { params: { q }, ...config }),
  list: () => api.get('/foods'),
}

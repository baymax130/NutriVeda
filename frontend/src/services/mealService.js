import api from '@/services/api'

export const mealService = {
  getRecommended: (mealType) =>
    api.get('/meals/recommended', { params: mealType ? { meal_type: mealType } : {} }),
}

import { DoshaResult } from '../models/DoshaResult.js'
import { Profile } from '../models/Profile.js'
import { getRecommendedMeals } from './recommendationEngine.js'
import { AppError } from '../utils/AppError.js'

export const mealRecommendationService = {
  async getRecommendedForUser(userId, mealType) {
    const dosha = await DoshaResult.findLatestByUserId(userId)
    if (!dosha) throw new AppError('Complete the dosha quiz first.', 403)

    const profile = await Profile.findByUserId(userId)
    const validTypes = ['breakfast', 'lunch', 'dinner', 'snack', 'beverage']
    if (mealType && !validTypes.includes(mealType)) {
      throw new AppError(`Invalid meal_type. Use: ${validTypes.join(', ')}`, 400)
    }

    const meals = await getRecommendedMeals({ dosha, profile, mealType })
    return { dosha_type: `${dosha.dominant_dosha}-${dosha.secondary_dosha}`, meals }
  },
}

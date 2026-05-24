import { MealPlan } from '../models/MealPlan.js'
import { Profile } from '../models/Profile.js'
import { DoshaResult } from '../models/DoshaResult.js'
import { buildPersonalizedPlan } from './recommendationEngine.js'
import { AppError } from '../utils/AppError.js'

export const mealPlanService = {
  async getLatest(userId) {
    const plan = await MealPlan.findLatestByUserId(userId)
    if (!plan) throw new AppError('No meal plan found. Generate your personalized plan first.', 404)
    return plan
  },

  async generate(userId) {
    const dosha = await DoshaResult.findLatestByUserId(userId)
    if (!dosha) throw new AppError('Dosha quiz result required before generating a meal plan.', 403)

    const profile = await Profile.findByUserId(userId)
    if (!profile) throw new AppError('Complete profile setup before generating a meal plan.', 403)

    const planData = await buildPersonalizedPlan({ dosha, profile })

    await MealPlan.deleteByUserId(userId)
    const saved = await MealPlan.create(userId, planData)

    return saved
  },
}

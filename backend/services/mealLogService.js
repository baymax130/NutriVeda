import { MealLog } from '../models/MealLog.js'
import { DoshaResult } from '../models/DoshaResult.js'
import { Profile } from '../models/Profile.js'
import { analyzeMealLog } from './mealAnalysisService.js'
import { applyPointsForLog } from './wellnessPointService.js'
import { assertWellnessFields } from '../data/wellnessFields.js'
import { AppError } from '../utils/AppError.js'

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack']

export function validateMealLogBody(body) {
  const errors = []
  if (!body.foods?.trim()) errors.push('foods is required')
  if (!MEAL_TYPES.includes(body.meal_type)) errors.push('invalid meal_type')
  errors.push(...assertWellnessFields(body))
  if (!body.meal_time) errors.push('meal_time is required')
  if (errors.length) throw new AppError(errors.join('; '), 400)
}

export const mealLogService = {
  async logMeal(userId, body) {
    validateMealLogBody(body)

    const dosha = await DoshaResult.findLatestByUserId(userId)
    if (!dosha) throw new AppError('Complete the dosha quiz before logging meals.', 403)

    const profile = await Profile.findByUserId(userId)

    const analysis = await analyzeMealLog({
      foods: body.foods.trim(),
      mealType: body.meal_type,
      mealTime: new Date(body.meal_time),
      mood: body.mood_after_meal,
      digestion: body.digestion_after_meal,
      waterIntake: body.water_intake,
      quantity: body.quantity,
      energyLevel: body.energy_level,
      stressLevel: body.stress_level,
      dosha,
      profile,
    })

    const log = await MealLog.create({
      user_id: userId,
      meal_type: body.meal_type,
      foods: body.foods.trim(),
      quantity: body.quantity,
      meal_time: new Date(body.meal_time),
      mood_after_meal: body.mood_after_meal,
      digestion_after_meal: body.digestion_after_meal,
      water_intake: body.water_intake,
      energy_level: body.energy_level,
      stress_level: body.stress_level,
      points_earned: analysis.points,
      analysis_summary: analysis.summary,
      analysis_detail: analysis.detail,
    })

    const wellness = await applyPointsForLog(userId, analysis.points)

    return { log, analysis, wellness }
  },

  async getHistory(userId, limit = 20, offset = 0) {
    const logs = await MealLog.findByUserId(userId, limit, offset)
    const total = await MealLog.countByUserId(userId)
    return { logs, total }
  },
}

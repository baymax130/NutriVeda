import { mealRecommendationService } from '../services/mealRecommendationService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getRecommended = asyncHandler(async (req, res) => {
  const { meal_type: mealType } = req.query
  const data = await mealRecommendationService.getRecommendedForUser(req.user.id, mealType)
  res.json({ success: true, ...data })
})

import { mealPlanService } from '../services/mealPlanService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getLatest = asyncHandler(async (req, res) => {
  const plan = await mealPlanService.getLatest(req.user.id)
  res.json({ success: true, plan })
})

export const generatePlan = asyncHandler(async (req, res) => {
  const plan = await mealPlanService.generate(req.user.id)
  res.status(201).json({
    success: true,
    plan,
    message: 'Personalized meal plan generated',
  })
})

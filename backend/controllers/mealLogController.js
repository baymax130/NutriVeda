import { mealLogService } from '../services/mealLogService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const logMeal = asyncHandler(async (req, res) => {
  const result = await mealLogService.logMeal(req.user.id, req.body)
  res.status(201).json({
    success: true,
    message: 'Meal logged successfully',
    log: result.log,
    analysis: {
      points: result.analysis.points,
      compatibility: result.analysis.compatibility,
      summary: result.analysis.summary,
      ...result.analysis.detail,
    },
    wellness: result.wellness,
  })
})

export const getMealHistory = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 20, 50)
  const offset = Number(req.query.offset) || 0
  const data = await mealLogService.getHistory(req.user.id, limit, offset)
  res.json({ success: true, ...data })
})

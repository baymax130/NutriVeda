import {
  getFullWellnessStats,
  getWeeklyPoints,
  getHydrationTrends,
  getPointTrends,
} from '../services/wellnessAnalyticsService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getStats = asyncHandler(async (req, res) => {
  const stats = await getFullWellnessStats(req.user.id)
  res.json({ success: true, ...stats })
})

export const getWeekly = asyncHandler(async (req, res) => {
  const weekly = await getWeeklyPoints(req.user.id)
  res.json({ success: true, weekly })
})

export const getHydration = asyncHandler(async (req, res) => {
  const hydration = await getHydrationTrends(req.user.id)
  res.json({ success: true, hydration })
})

export const getTrends = asyncHandler(async (req, res) => {
  const [point_trend, weekly] = await Promise.all([
    getPointTrends(req.user.id),
    getWeeklyPoints(req.user.id),
  ])
  res.json({ success: true, point_trend, weekly })
})

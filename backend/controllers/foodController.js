import { foodService } from '../services/foodService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const searchFoods = asyncHandler(async (req, res) => {
  const q = req.query.q || req.query.query || ''
  const foods = await foodService.search(q)
  res.json({ success: true, count: foods.length, foods })
})

export const listFoods = asyncHandler(async (req, res) => {
  const foods = await foodService.listPopular(30)
  res.json({ success: true, count: foods.length, foods })
})

import { chatbotService } from '../services/chatbotService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getInit = asyncHandler(async (req, res) => {
  const data = await chatbotService.getInit(req.user.id)
  res.json({ success: true, ...data })
})

export const sendMessage = asyncHandler(async (req, res) => {
  const { message } = req.body
  const data = await chatbotService.sendMessage(req.user.id, message)
  res.json({ success: true, ...data })
})

export const getHistory = asyncHandler(async (req, res) => {
  const limit = Math.min(Number(req.query.limit) || 40, 100)
  const history = await chatbotService.getHistory(req.user.id, limit)
  res.json({ success: true, history })
})

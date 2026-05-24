import { User } from '../models/User.js'
import { doshaService } from '../services/doshaService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getQuestions = asyncHandler(async (_req, res) => {
  res.json({ success: true, questions: doshaService.getQuestions() })
})

export const getMyResult = asyncHandler(async (req, res) => {
  const result = await doshaService.getResult(req.user.id)
  res.json({ success: true, result })
})

export const getLatest = asyncHandler(async (req, res) => {
  const latest = await doshaService.getLatest(req.user.id)
  res.json({ success: true, ...latest })
})

export const submitQuiz = asyncHandler(async (req, res) => {
  const result = await doshaService.submitQuiz(req.user.id, req.body.answers)
  const user = await User.findById(req.user.id)
  res.status(201).json({
    success: true,
    result,
    user,
    message: 'Dosha analysis completed',
  })
})

export const retakeQuiz = asyncHandler(async (req, res) => {
  const data = await doshaService.retakeQuiz(req.user.id)
  res.json({ success: true, ...data })
})

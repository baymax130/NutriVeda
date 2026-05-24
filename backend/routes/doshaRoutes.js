import { Router } from 'express'
import {
  getQuestions,
  getMyResult,
  getLatest,
  submitQuiz,
  retakeQuiz,
} from '../controllers/doshaController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.get('/questions', authenticate, getQuestions)
router.get('/result', authenticate, getMyResult)
router.get('/latest', authenticate, getLatest)
router.post('/submit', authenticate, submitQuiz)
router.delete('/result', authenticate, retakeQuiz)

export default router

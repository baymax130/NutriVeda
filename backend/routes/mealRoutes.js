import { Router } from 'express'
import { getRecommended } from '../controllers/mealController.js'
import { logMeal, getMealHistory } from '../controllers/mealLogController.js'
import { authenticate } from '../middleware/auth.js'
import { requireDoshaQuiz } from '../middleware/requireDoshaQuiz.js'

const router = Router()

router.use(authenticate, requireDoshaQuiz)

router.post('/log', logMeal)
router.get('/history', getMealHistory)
router.get('/recommended', getRecommended)

export default router

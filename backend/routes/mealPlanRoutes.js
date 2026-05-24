import { Router } from 'express'
import { getLatest, generatePlan } from '../controllers/mealPlanController.js'
import { authenticate } from '../middleware/auth.js'
import { requireDoshaQuiz } from '../middleware/requireDoshaQuiz.js'

const router = Router()

router.use(authenticate, requireDoshaQuiz)

router.get('/latest', getLatest)
router.post('/generate', generatePlan)

export default router

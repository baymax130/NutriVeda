import { Router } from 'express'
import authRoutes from './authRoutes.js'
import userRoutes from './userRoutes.js'
import profileRoutes from './profileRoutes.js'
import doshaRoutes from './doshaRoutes.js'
import mealPlanRoutes from './mealPlanRoutes.js'
import mealRoutes from './mealRoutes.js'
import foodRoutes from './foodRoutes.js'
import wellnessRoutes from './wellnessRoutes.js'
import chatbotRoutes from './chatbotRoutes.js'

const router = Router()

router.use('/auth', authRoutes)
router.use('/users', userRoutes)
router.use('/profiles', profileRoutes)
router.use('/dosha', doshaRoutes)
router.use('/meal-plan', mealPlanRoutes)
router.use('/meals', mealRoutes)
router.use('/foods', foodRoutes)
router.use('/wellness', wellnessRoutes)
router.use('/chatbot', chatbotRoutes)

export default router

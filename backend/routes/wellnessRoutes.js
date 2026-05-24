import { Router } from 'express'
import { getStats, getWeekly, getHydration, getTrends } from '../controllers/wellnessController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate)

router.get('/stats', getStats)
router.get('/weekly', getWeekly)
router.get('/hydration', getHydration)
router.get('/trends', getTrends)

export default router

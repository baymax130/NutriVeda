import { Router } from 'express'
import { getMyProfile, completeSetup, updateMyProfile } from '../controllers/profileController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate)

router.get('/me', getMyProfile)
router.post('/setup', completeSetup)
router.put('/me', updateMyProfile)

export default router

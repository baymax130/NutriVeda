import { Router } from 'express'
import { getInit, sendMessage, getHistory } from '../controllers/chatbotController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate)

router.get('/init', getInit)
router.get('/history', getHistory)
router.post('/message', sendMessage)

export default router

import { Router } from 'express'
import { register, login, logout } from '../controllers/authController.js'
import { validateBody } from '../middleware/validate.js'

const router = Router()

router.post('/register', validateBody(['name', 'email', 'password']), register)
router.post('/login', validateBody(['email', 'password']), login)
router.post('/logout', logout)

export default router

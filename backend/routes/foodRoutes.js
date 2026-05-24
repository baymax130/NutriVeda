import { Router } from 'express'
import { searchFoods, listFoods } from '../controllers/foodController.js'
import { authenticate } from '../middleware/auth.js'

const router = Router()

router.use(authenticate)

router.get('/search', searchFoods)
router.get('/', listFoods)

export default router

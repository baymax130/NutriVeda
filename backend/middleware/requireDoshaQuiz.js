import { DoshaResult } from '../models/DoshaResult.js'
import { User } from '../models/User.js'
import { AppError } from '../utils/AppError.js'

export async function requireDoshaQuiz(req, _res, next) {
  try {
    const user = await User.findById(req.user.id)
    const dosha = await DoshaResult.findLatestByUserId(req.user.id)

    if (!user?.dosha_quiz_completed || !dosha) {
      return next(
        new AppError('Complete the dosha quiz before accessing meal plan features.', 403),
      )
    }
    next()
  } catch (err) {
    next(err)
  }
}

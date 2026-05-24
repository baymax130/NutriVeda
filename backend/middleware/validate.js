import { AppError } from '../utils/AppError.js'

export function validateBody(requiredFields = []) {
  return (req, _res, next) => {
    const missing = requiredFields.filter((field) => !req.body[field]?.toString().trim())

    if (missing.length > 0) {
      return next(new AppError(`Missing required fields: ${missing.join(', ')}`, 400))
    }

    next()
  }
}

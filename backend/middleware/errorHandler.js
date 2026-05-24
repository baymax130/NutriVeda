import { AppError } from '../utils/AppError.js'

export function errorHandler(err, _req, res, _next) {
  const statusCode = err.statusCode || 500
  const message = err instanceof AppError ? err.message : 'Internal server error'

  if (process.env.NODE_ENV !== 'production') {
    console.error(err)
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV !== 'production' && err.stack && { stack: err.stack }),
  })
}

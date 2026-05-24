import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { User } from '../models/User.js'
import { env } from '../config/env.js'
import { AppError } from '../utils/AppError.js'

const SALT_ROUNDS = 12

function sanitizeUser(user) {
  const { password, ...safe } = user
  if ('profile_completed' in safe) safe.profile_completed = Boolean(safe.profile_completed)
  return safe
}

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  })
}

export const authService = {
  async register({ name, email, password }) {
    const existing = await User.findByEmail(email)
    if (existing) throw new AppError('Email already registered', 409)

    const passwordHash = await bcrypt.hash(password, SALT_ROUNDS)
    const user = await User.create({ name, email, passwordHash })

    return {
      user: sanitizeUser(user),
      token: signToken(user),
    }
  },

  async login({ email, password }) {
    const user = await User.findByEmail(email)
    if (!user) throw new AppError('Invalid email or password', 401)

    const valid = await bcrypt.compare(password, user.password)
    if (!valid) throw new AppError('Invalid email or password', 401)

    const profile = await User.findById(user.id)
    return {
      user: sanitizeUser(profile),
      token: signToken(user),
    }
  },
}

import { Profile } from '../models/Profile.js'
import { User } from '../models/User.js'
import { AppError } from '../utils/AppError.js'
import { normalizeProfileBody, validateProfileSetup } from '../utils/profileValidation.js'

export const profileService = {
  async getByUserId(userId) {
    const user = await User.findById(userId)
    if (!user) throw new AppError('User not found', 404)

    const profile = await Profile.findByUserId(userId)
    return { user, profile }
  },

  async saveSetup(userId, body) {
    const normalized = normalizeProfileBody(body)
    validateProfileSetup(normalized)

    const profile = await Profile.upsert(userId, normalized)
    const user = await User.setProfileCompleted(userId, true)

    return { user, profile }
  },

  async update(userId, body) {
    const normalized = normalizeProfileBody(body)
    const profile = await Profile.upsert(userId, normalized)
    const user = await User.findById(userId)
    return { user, profile }
  },
}

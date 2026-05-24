import { User } from '../models/User.js'
import { Profile } from '../models/Profile.js'
import { AppError } from '../utils/AppError.js'

export const userService = {
  async getProfile(userId) {
    const user = await User.findById(userId)
    if (!user) throw new AppError('User not found', 404)

    const profile = await Profile.findByUserId(userId)
    return { ...user, profile }
  },
}

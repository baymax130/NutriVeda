import { profileService } from '../services/profileService.js'
import { asyncHandler } from '../utils/asyncHandler.js'

export const getMyProfile = asyncHandler(async (req, res) => {
  const data = await profileService.getByUserId(req.user.id)
  res.json({ success: true, ...data })
})

export const completeSetup = asyncHandler(async (req, res) => {
  const data = await profileService.saveSetup(req.user.id, req.body)
  res.status(201).json({
    success: true,
    user: data.user,
    profile: data.profile,
    message: 'Profile setup completed successfully',
  })
})

export const updateMyProfile = asyncHandler(async (req, res) => {
  const data = await profileService.update(req.user.id, req.body)
  res.json({ success: true, user: data.user, profile: data.profile })
})

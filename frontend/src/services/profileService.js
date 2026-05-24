import api from '@/services/api'

export const profileService = {
  getMyProfile: () => api.get('/profiles/me'),
  completeSetup: (payload) => api.post('/profiles/setup', payload),
  updateProfile: (payload) => api.put('/profiles/me', payload),
}

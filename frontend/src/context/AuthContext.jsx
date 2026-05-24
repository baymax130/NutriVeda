import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { authService } from '@/services/authService'
import { profileService } from '@/services/profileService'
import { clearAuthStorage, getStoredToken, getStoredUser, persistAuth } from '@/utils/storage'

export const AuthContext = createContext(null)

function mergeUserResponse(data) {
  const user = data.user || data
  const profile = data.profile ?? user.profile ?? null
  return { ...user, profile }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => getStoredUser())
  const [loading, setLoading] = useState(true)

  const persistSession = useCallback((token, userData, rememberMe = true) => {
    persistAuth({ token, user: userData, rememberMe })
    setUser(userData)
  }, [])

  const clearSession = useCallback(() => {
    clearAuthStorage()
    setUser(null)
  }, [])

  const updateUser = useCallback((userData) => {
    const rememberMe = localStorage.getItem('nutriveda_remember_me') === 'true'
    const token = getStoredToken()
    if (token) persistAuth({ token, user: userData, rememberMe })
    setUser(userData)
  }, [])

  const refreshUser = useCallback(async () => {
    const { data } = await authService.getProfile()
    const merged = mergeUserResponse(data)
    updateUser(merged)
    return merged
  }, [updateUser])

  const login = useCallback(
    async (credentials, rememberMe = true) => {
      const { data } = await authService.login(credentials)
      const merged = mergeUserResponse(data)
      persistSession(data.token, merged, rememberMe)
      return { ...data, user: merged }
    },
    [persistSession],
  )

  const register = useCallback(
    async (userData, rememberMe = true) => {
      const { data } = await authService.register(userData)
      const merged = mergeUserResponse({ user: data.user, profile: null })
      persistSession(data.token, merged, rememberMe)
      return { ...data, user: merged }
    },
    [persistSession],
  )

  const completeProfileSetup = useCallback(
    async (payload) => {
      const { data } = await profileService.completeSetup(payload)
      const merged = mergeUserResponse(data)
      updateUser(merged)
      return data
    },
    [updateUser],
  )

  const logout = useCallback(() => {
    authService.logout().catch(() => {})
    clearSession()
  }, [clearSession])

  useEffect(() => {
    const token = getStoredToken()
    if (!token) {
      setLoading(false)
      return
    }

    authService
      .getProfile()
      .then(({ data }) => updateUser(mergeUserResponse(data)))
      .catch(() => clearSession())
      .finally(() => setLoading(false))
  }, [clearSession, updateUser])

  const isProfileComplete = Boolean(user?.profile_completed)

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: Boolean(user),
      isProfileComplete,
      login,
      register,
      logout,
      updateUser,
      refreshUser,
      completeProfileSetup,
    }),
    [
      user,
      loading,
      isProfileComplete,
      login,
      register,
      logout,
      updateUser,
      refreshUser,
      completeProfileSetup,
    ],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

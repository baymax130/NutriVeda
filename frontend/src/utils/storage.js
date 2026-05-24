import { STORAGE_KEYS } from '@/utils/constants'

export function getRememberMe() {
  return localStorage.getItem(STORAGE_KEYS.REMEMBER_ME) === 'true'
}

export function getStoredToken() {
  if (getRememberMe()) return localStorage.getItem(STORAGE_KEYS.TOKEN)
  return sessionStorage.getItem(STORAGE_KEYS.SESSION_TOKEN)
}

export function getStoredUser() {
  const raw = getRememberMe()
    ? localStorage.getItem(STORAGE_KEYS.USER)
    : sessionStorage.getItem(STORAGE_KEYS.SESSION_USER)
  return raw ? JSON.parse(raw) : null
}

export function persistAuth({ token, user, rememberMe }) {
  localStorage.setItem(STORAGE_KEYS.REMEMBER_ME, String(rememberMe))

  const clearSession = () => {
    sessionStorage.removeItem(STORAGE_KEYS.SESSION_TOKEN)
    sessionStorage.removeItem(STORAGE_KEYS.SESSION_USER)
  }
  const clearLocal = () => {
    localStorage.removeItem(STORAGE_KEYS.TOKEN)
    localStorage.removeItem(STORAGE_KEYS.USER)
  }

  if (rememberMe) {
    localStorage.setItem(STORAGE_KEYS.TOKEN, token)
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))
    clearSession()
  } else {
    sessionStorage.setItem(STORAGE_KEYS.SESSION_TOKEN, token)
    sessionStorage.setItem(STORAGE_KEYS.SESSION_USER, JSON.stringify(user))
    clearLocal()
  }
}

export function clearAuthStorage() {
  localStorage.removeItem(STORAGE_KEYS.TOKEN)
  localStorage.removeItem(STORAGE_KEYS.USER)
  localStorage.removeItem(STORAGE_KEYS.REMEMBER_ME)
  sessionStorage.removeItem(STORAGE_KEYS.SESSION_TOKEN)
  sessionStorage.removeItem(STORAGE_KEYS.SESSION_USER)
}

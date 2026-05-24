const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateEmail(email) {
  if (!email?.trim()) return 'Email is required'
  if (!EMAIL_RE.test(email.trim())) return 'Enter a valid email address'
  return ''
}

export function validatePassword(password, { minLength = 8 } = {}) {
  if (!password) return 'Password is required'
  if (password.length < minLength) return `Password must be at least ${minLength} characters`
  return ''
}

export function getPasswordStrength(password = '') {
  let score = 0
  if (password.length >= 8) score++
  if (password.length >= 12) score++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++
  if (/\d/.test(password)) score++
  if (/[^a-zA-Z0-9]/.test(password)) score++

  if (!password) return { score: 0, label: '', color: 'bg-charcoal-700' }
  if (score <= 2) return { score: 1, label: 'Weak', color: 'bg-red-500' }
  if (score <= 3) return { score: 2, label: 'Fair', color: 'bg-saffron-500' }
  if (score <= 4) return { score: 3, label: 'Good', color: 'bg-teal-500' }
  return { score: 4, label: 'Strong', color: 'bg-emerald-500' }
}

export function validateLoginForm({ email, password }) {
  const errors = {}
  const emailErr = validateEmail(email)
  const passErr = validatePassword(password)
  if (emailErr) errors.email = emailErr
  if (passErr) errors.password = passErr
  return errors
}

export function validateSignupForm({ name, email, password, confirmPassword }) {
  const errors = {}
  if (!name?.trim()) errors.name = 'Full name is required'
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters'

  const emailErr = validateEmail(email)
  if (emailErr) errors.email = emailErr

  const passErr = validatePassword(password)
  if (passErr) errors.password = passErr

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'

  return errors
}

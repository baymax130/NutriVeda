import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/context/ToastContext'
import { Button, Input, Spinner } from '@/components/ui'
import { PasswordField, PasswordStrength } from '@/components/auth'
import { ROUTES } from '@/utils/constants'
import { validateSignupForm } from '@/utils/validation'

export default function SignupForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validateSignupForm(form)
    if (Object.keys(validation).length) {
      setErrors(validation)
      return
    }

    setSubmitting(true)
    try {
      await register(
        { name: form.name.trim(), email: form.email.trim(), password: form.password },
        true,
      )
      toast.success('Account created! Let’s complete your profile.')
      navigate(ROUTES.PROFILE_SETUP, { replace: true })
    } catch (err) {
      const status = err.response?.status
      const msg = err.response?.data?.message || 'Registration failed. Please try again.'

      if (status === 409) {
        setErrors({ email: 'This email is already registered' })
        toast.error('Email already in use — try logging in instead')
      } else {
        toast.error(msg)
        setErrors({ form: msg })
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <Input
        label="Full name"
        name="name"
        autoComplete="name"
        value={form.name}
        onChange={handleChange}
        error={errors.name}
        placeholder="Your name"
      />
      <Input
        label="Email"
        name="email"
        type="email"
        autoComplete="email"
        value={form.email}
        onChange={handleChange}
        error={errors.email}
        placeholder="you@example.com"
      />
      <PasswordField
        label="Password"
        name="password"
        value={form.password}
        onChange={handleChange}
        error={errors.password}
        showStrength
        strengthSlot={<PasswordStrength password={form.password} />}
      />
      <PasswordField
        label="Confirm password"
        name="confirmPassword"
        value={form.confirmPassword}
        onChange={handleChange}
        error={errors.confirmPassword}
      />

      {errors.form && <p className="text-sm text-red-400">{errors.form}</p>}

      <Button type="submit" className="w-full" size="lg" variant="gradient" glow disabled={submitting}>
        {submitting ? (
          <span className="flex items-center justify-center gap-2">
            <Spinner size="sm" /> Creating account…
          </span>
        ) : (
          'Create account →'
        )}
      </Button>

      <p className="text-center text-xs text-cream-300/60">
        By signing up you agree to our Terms & Privacy Policy
      </p>
    </form>
  )
}

import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import { useToast } from '@/context/ToastContext'
import { Button, Input, Spinner } from '@/components/ui'
import { ForgotPasswordModal, PasswordField } from '@/components/auth'
import { ROUTES } from '@/utils/constants'
import { validateLoginForm } from '@/utils/validation'

export default function LoginForm() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [rememberMe, setRememberMe] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [forgotOpen, setForgotOpen] = useState(false)
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validation = validateLoginForm(form)
    if (Object.keys(validation).length) {
      setErrors(validation)
      return
    }

    setSubmitting(true)
    try {
      const { user } = await login(form, rememberMe)
      toast.success(`Welcome back, ${user.name?.split(' ')[0] || 'there'}!`)
      navigate(user.profile_completed ? ROUTES.DASHBOARD : ROUTES.PROFILE_SETUP, { replace: true })
    } catch (err) {
      const msg = err.response?.data?.message || 'Login failed. Check your credentials.'
      toast.error(msg)
      setErrors({ form: msg })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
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
        />

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-cream-300">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="h-4 w-4 rounded border-white/20 bg-charcoal-800 text-emerald-500 focus:ring-emerald-500/30"
            />
            Remember me
          </label>
          <button
            type="button"
            onClick={() => setForgotOpen(true)}
            className="font-medium text-emerald-400 transition-colors hover:text-emerald-300"
          >
            Forgot password?
          </button>
        </div>

        {errors.form && <p className="text-sm text-red-400">{errors.form}</p>}

        <Button type="submit" className="relative w-full" size="lg" glow disabled={submitting}>
          {submitting ? (
            <span className="flex items-center justify-center gap-2">
              <Spinner size="sm" /> Signing in…
            </span>
          ) : (
            'Sign in'
          )}
        </Button>
      </form>

      <ForgotPasswordModal isOpen={forgotOpen} onClose={() => setForgotOpen(false)} />
    </>
  )
}

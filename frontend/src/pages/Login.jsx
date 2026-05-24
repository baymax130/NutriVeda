import { Link } from 'react-router-dom'
import { AuthPanel, AuthTabs } from '@/components/auth'
import { LoginForm } from '@/components/forms'
import { ROUTES } from '@/utils/constants'

export default function Login() {
  return (
    <AuthPanel
      title="Welcome back"
      subtitle="Pick up your wellness journey where you left off."
    >
      <AuthTabs />
      <LoginForm />
      <p className="mt-6 text-center text-sm text-cream-300">
        New here?{' '}
        <Link to={ROUTES.SIGNUP} className="font-semibold text-emerald-400 hover:underline">
          Create an account
        </Link>
      </p>
    </AuthPanel>
  )
}

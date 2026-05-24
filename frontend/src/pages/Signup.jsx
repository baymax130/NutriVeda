import { Link } from 'react-router-dom'
import { AuthPanel, AuthTabs } from '@/components/auth'
import { SignupForm } from '@/components/forms'
import { ROUTES } from '@/utils/constants'

export default function Signup() {
  return (
    <AuthPanel
      title="Join Nutriveda"
      subtitle="Your personalized Ayurvedic wellness hub starts here."
    >
      <AuthTabs />
      <SignupForm />
      <p className="mt-6 text-center text-sm text-cream-300">
        Already have an account?{' '}
        <Link to={ROUTES.LOGIN} className="font-semibold text-emerald-400 hover:underline">
          Log in
        </Link>
      </p>
    </AuthPanel>
  )
}

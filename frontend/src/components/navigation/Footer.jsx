import { Link } from 'react-router-dom'
import { ROUTES } from '@/utils/constants'

export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-charcoal-950/50 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <p className="text-center text-sm text-cream-300/70 sm:text-left">
          © {new Date().getFullYear()} Nutriveda — Ancient roots, future vibes.
        </p>
        <div className="flex gap-6 text-sm">
          <Link
            to={ROUTES.HOME}
            className="text-cream-300 transition-colors duration-300 hover:text-emerald-400"
          >
            Home
          </Link>
          <Link
            to={ROUTES.LOGIN}
            className="text-cream-300 transition-colors duration-300 hover:text-emerald-400"
          >
            Login
          </Link>
        </div>
      </div>
    </footer>
  )
}

import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ROUTES } from '@/utils/constants'

const tabs = [
  { label: 'Log in', path: ROUTES.LOGIN },
  { label: 'Sign up', path: ROUTES.SIGNUP },
]

export default function AuthTabs() {
  const { pathname } = useLocation()

  return (
    <div className="relative mb-6 flex rounded-2xl border border-white/[0.08] bg-charcoal-900/60 p-1 backdrop-blur-sm">
      {tabs.map((tab) => {
        const active = pathname === tab.path
        return (
          <Link
            key={tab.path}
            to={tab.path}
            className={`relative z-10 flex-1 rounded-xl py-2.5 text-center text-sm font-semibold transition-colors duration-300 ${
              active ? 'text-charcoal-950' : 'text-cream-300 hover:text-cream-50'
            }`}
          >
            {active && (
              <motion.div
                layoutId="auth-tab-pill"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 shadow-lg shadow-emerald-500/25"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </Link>
        )
      })}
    </div>
  )
}

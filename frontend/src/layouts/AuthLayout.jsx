import { Outlet, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'
import { useLocation } from 'react-router-dom'
import { AppShell, FloatingOrbs } from '@/components/ui'
import { pageTransition } from '@/animations/pageVariants'
import NutriVedaLogo from '@/components/brand/NutriVedaLogo'
import { ROUTES } from '@/utils/constants'

const perks = [
  { icon: '☯', text: 'Dosha-aware meal plans' },
  { icon: '✦', text: 'Wellness points & streaks' },
  { icon: '✦', text: '24/7 AYUR AI wellness chat' },
]

export default function AuthLayout() {
  const location = useLocation()

  return (
    <AppShell gradient="animated">
      <FloatingOrbs />
      <div className="relative flex min-h-screen">
        <div className="relative hidden w-1/2 flex-col justify-between overflow-hidden p-10 lg:flex lg:p-14">
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/15 via-transparent to-saffron-500/10" />
          <motion.div
            className="absolute -right-20 top-20 h-64 w-64 rounded-full bg-teal-500/20 blur-[100px]"
            animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
            transition={{ duration: 6, repeat: Infinity }}
          />

          <Link to={ROUTES.HOME} className="relative z-10">
            <NutriVedaLogo markClassName="h-10 w-10" textClassName="text-2xl" />
          </Link>

          <motion.div
            className="relative z-10"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, ...pageTransition }}
          >
            <p className="label-caps mb-4">Premium onboarding</p>
            <h2 className="heading-lg max-w-md">
              Join the wellness
              <span className="text-gradient"> generation</span>
            </h2>
            <p className="body-muted mt-5 max-w-md">
              Secure JWT auth, persistent sessions, and a profile built around your unique dosha.
            </p>
            <ul className="mt-8 space-y-4">
              {perks.map((perk, i) => (
                <motion.li
                  key={perk.text}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="flex items-center gap-3 text-cream-200"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5 text-lg ring-1 ring-white/10">
                    {perk.icon}
                  </span>
                  {perk.text}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <p className="relative z-10 text-sm text-cream-300/50">
            © {new Date().getFullYear()} Nutriveda
          </p>
        </div>

        <div className="flex w-full flex-col items-center justify-center px-4 py-10 sm:px-8 lg:w-1/2 lg:py-14">
          <Link to={ROUTES.HOME} className="relative z-10 mb-6 lg:hidden">
            <NutriVedaLogo markClassName="h-8 w-8" textClassName="text-xl" />
          </Link>

          <div className="w-full max-w-md">
            <AnimatePresence mode="wait">
              <motion.div
                key={location.pathname}
                initial={{ opacity: 0, x: location.pathname === ROUTES.SIGNUP ? 24 : -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: location.pathname === ROUTES.SIGNUP ? -24 : 24 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <Outlet />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </AppShell>
  )
}

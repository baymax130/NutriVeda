import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import { useScrollTo } from '@/hooks/useScrollTo'
import { Button } from '@/components/ui'
import NutriVedaLogo from '@/components/brand/NutriVedaLogo'
import { ROUTES, HOME_SECTIONS } from '@/utils/constants'

const homeNavItems = [
  { label: 'Home', section: HOME_SECTIONS.HERO },
  { label: 'Features', section: HOME_SECTIONS.FEATURES },
  { label: 'Doshas', section: HOME_SECTIONS.DOSHAS },
  { label: 'About', section: HOME_SECTIONS.ABOUT },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isAuthenticated, logout } = useAuth()
  const scrollTo = useScrollTo()
  const location = useLocation()
  const isHome = location.pathname === ROUTES.HOME

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  const handleNavClick = (section) => {
    setMobileOpen(false)
    if (section) scrollTo(section)
  }

  const navLinkClass = (isActive) =>
    `rounded-xl px-3 py-2 text-sm font-medium transition-all duration-300 ${
      isActive
        ? 'bg-emerald-500/15 text-emerald-400'
        : 'text-cream-300 hover:bg-white/5 hover:text-cream-50'
    }`

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav shadow-lg shadow-black/20' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <Link to={ROUTES.HOME} onClick={() => handleNavClick(HOME_SECTIONS.HERO)}>
          <NutriVedaLogo markClassName="h-8 w-8" textClassName="text-lg sm:text-xl" />
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 lg:flex">
          {homeNavItems.map((item) => (
            <button
              key={item.section}
              type="button"
              onClick={() => handleNavClick(item.section)}
              className={navLinkClass(false)}
            >
              {item.label}
            </button>
          ))}

          {isAuthenticated ? (
            <>
              <NavLink to={ROUTES.DASHBOARD} className={({ isActive }) => navLinkClass(isActive)}>
                Dashboard
              </NavLink>
              <Button variant="ghost" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <NavLink to={ROUTES.LOGIN} className={({ isActive }) => navLinkClass(isActive)}>
                Login
              </NavLink>
              <Link to={ROUTES.SIGNUP}>
                <Button size="sm" glow>
                  Signup
                </Button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-charcoal-800/60 text-cream-50 lg:hidden"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span className="text-xl">{mobileOpen ? '✕' : '☰'}</span>
        </button>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass-nav overflow-hidden border-t border-white/[0.06] lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-4">
              {homeNavItems.map((item) => (
                <button
                  key={item.section}
                  type="button"
                  onClick={() => handleNavClick(item.section)}
                  className="rounded-xl px-4 py-3 text-left text-sm font-medium text-cream-200 hover:bg-white/5"
                >
                  {item.label}
                </button>
              ))}
              <hr className="my-2 border-white/[0.06]" />
              {isAuthenticated ? (
                <>
                  <NavLink
                    to={ROUTES.DASHBOARD}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-cream-200 hover:bg-white/5"
                  >
                    Dashboard
                  </NavLink>
                  <button
                    type="button"
                    onClick={logout}
                    className="rounded-xl px-4 py-3 text-left text-sm font-medium text-cream-200 hover:bg-white/5"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <NavLink
                    to={ROUTES.LOGIN}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-cream-200 hover:bg-white/5"
                  >
                    Login
                  </NavLink>
                  <Link to={ROUTES.SIGNUP} className="mt-2 block">
                    <Button className="w-full" glow>
                      Signup
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

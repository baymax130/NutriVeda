import { NavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useAuth } from '@/hooks/useAuth'
import { Button } from '@/components/ui'
import NutriVedaLogo from '@/components/brand/NutriVedaLogo'
import { sidebarNavLinks } from '@/data/navigation'
import { ROUTES } from '@/utils/constants'

export default function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="glass-nav fixed inset-y-0 left-0 z-30 hidden w-72 flex-col border-r border-white/[0.06] lg:flex">
      <div className="border-b border-white/[0.06] p-6">
        <NavLink to={ROUTES.DASHBOARD}>
          <NutriVedaLogo markClassName="h-9 w-9" textClassName="text-lg" />
        </NavLink>
        {user && (
          <p className="mt-3 truncate rounded-xl bg-white/5 px-3 py-2 text-sm text-cream-300">
            {user.name || user.email}
          </p>
        )}
      </div>

      <nav className="flex-1 space-y-1.5 p-4">
        {sidebarNavLinks.map((link) => (
          <NavLink key={link.path} to={link.path} className="block">
            {({ isActive }) => (
              <motion.span
                className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-500/20 to-teal-500/10 text-emerald-400 shadow-inner'
                    : 'text-cream-300 hover:bg-white/5 hover:text-cream-50'
                }`}
                whileHover={{ x: 4 }}
                transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              >
                <span className="text-lg opacity-90">{link.icon}</span>
                {link.label}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/[0.06] p-4">
        <Button variant="ghost" className="w-full justify-start" onClick={logout}>
          Sign out
        </Button>
      </div>
    </aside>
  )
}

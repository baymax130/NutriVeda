import { Outlet, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import { AppShell, PageTransition } from '@/components/ui'
import Sidebar from '@/components/navigation/Sidebar'

export default function DashboardLayout() {
  const location = useLocation()
  const rawTitle = location.pathname.split('/').filter(Boolean).pop()?.replace(/-/g, ' ') || 'dashboard'
  const pageTitle = rawTitle === 'chatbot' ? 'AYUR AI' : rawTitle

  return (
    <AppShell gradient="animated">
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col lg:pl-72">
          <header className="glass-nav sticky top-0 z-20 px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="label-caps">Wellness hub</p>
                <h1 className="font-display text-lg font-semibold capitalize text-cream-50 sm:text-xl">
                  {pageTitle}
                </h1>
              </div>
              <div className="hidden h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)] sm:block" />
            </div>
          </header>
          <main className="flex-1 p-4 sm:p-6 lg:p-8">
            <AnimatePresence mode="wait">
              <PageTransition key={location.pathname}>
                <Outlet />
              </PageTransition>
            </AnimatePresence>
          </main>
        </div>
      </div>
    </AppShell>
  )
}

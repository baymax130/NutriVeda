import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'
import { getDoshaMeta } from '@/data/doshaInsights'
import { ROUTES } from '@/utils/constants'

export default function DoshaHeroSection({ dosha, name }) {
  const meta = dosha ? getDoshaMeta(dosha.dominant_dosha) : null
  const firstName = name?.split(' ')[0] || 'Seeker'

  if (!dosha) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-panel relative overflow-hidden p-8 text-center sm:p-10"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-saffron-500/10" />
        <div className="relative z-10">
          <p className="label-caps">Dosha assessment</p>
          <h2 className="heading-lg mt-2">Discover your constitution</h2>
          <p className="body-muted mx-auto mt-3 max-w-md">
            Complete the 15-question quiz to unlock personalized insights on your dashboard.
          </p>
          <Link to={ROUTES.DOSHA_QUIZ} className="mt-6 inline-block">
            <Button size="lg" variant="gradient" glow>
              Take dosha quiz →
            </Button>
          </Link>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel relative overflow-hidden p-6 sm:p-10"
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${meta.color} opacity-10`} />
      <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-500/20 blur-3xl" />

      <div className="relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
        <div>
          <p className="label-caps">Welcome back, {firstName}</p>
          <p className="mt-4 text-sm text-cream-300">Your dominant constitution</p>
          <h2 className="mt-1 font-display text-4xl font-bold tracking-tight text-cream-50 sm:text-5xl lg:text-6xl">
            <span className="text-gradient">{dosha.dominant_dosha}</span>
          </h2>
          <p className="mt-3 text-lg text-saffron-400">
            with <span className="font-medium">{dosha.secondary_dosha}</span> influence
          </p>
          <p className="body-muted mt-4 max-w-xl">{meta.summary}</p>
        </div>

        <div className="flex flex-col items-center justify-center">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 280 }}
            className="flex h-28 w-28 items-center justify-center rounded-3xl bg-charcoal-900/80 text-6xl ring-2 ring-white/10 sm:h-32 sm:w-32"
          >
            {meta.emoji}
          </motion.div>
          <p className="mt-3 text-center text-sm text-cream-300">{meta.element}</p>
        </div>
      </div>
    </motion.div>
  )
}

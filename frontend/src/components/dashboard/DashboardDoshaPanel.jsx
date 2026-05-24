import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card } from '@/components/ui'
import { DoshaDistributionChart, DoshaScoreBars } from '@/components/dosha-quiz'
import { getDoshaMeta } from '@/data/doshaInsights'
import { ROUTES } from '@/utils/constants'

export default function DashboardDoshaPanel({ dosha }) {
  if (!dosha) return null

  const meta = getDoshaMeta(dosha.dominant_dosha)

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card title="Constitution balance" subtitle="Live from your latest quiz" glow>
          <DoshaDistributionChart distribution={dosha.percentage_distribution} />
          <div className="mt-6">
            <DoshaScoreBars distribution={dosha.percentage_distribution} scores={dosha} />
          </div>
          <Link
            to={ROUTES.DOSHA_QUIZ}
            className="mt-4 inline-block text-sm font-medium text-emerald-400 hover:underline"
          >
            Retake dosha quiz →
          </Link>
        </Card>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
      >
        <Card title="Wellness recommendations" subtitle={`Tailored for ${dosha.dominant_dosha}`}>
          <ul className="space-y-3">
            {meta.wellnessTips.slice(0, 5).map((tip) => (
              <li key={tip} className="flex gap-3 text-sm text-cream-300">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                {tip}
              </li>
            ))}
          </ul>
          <div className="mt-6 rounded-2xl border border-white/[0.06] bg-charcoal-900/50 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-saffron-400">
              Top foods for you
            </p>
            <ul className="mt-2 space-y-1 text-sm text-cream-300">
              {meta.foodSuggestions.slice(0, 3).map((f) => (
                <li key={f}>• {f}</li>
              ))}
            </ul>
          </div>
        </Card>
      </motion.div>
    </div>
  )
}

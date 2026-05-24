import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button, Card } from '@/components/ui'
import { getDoshaMeta } from '@/data/doshaInsights'
import DoshaDistributionChart from './DoshaDistributionChart'
import DoshaScoreBars from './DoshaScoreBars'
import DoshaInsightCards from './DoshaInsightCards'
import { ROUTES } from '@/utils/constants'

export default function DoshaResultScreen({
  result,
  onRetake,
  retaking,
  showContinue = true,
}) {
  const dominant = getDoshaMeta(result.dominant_dosha)
  const secondary = getDoshaMeta(result.secondary_dosha)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-8"
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 22 }}
          className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-500/20 to-teal-500/10 text-4xl ring-1 ring-white/10"
        >
          {dominant.emoji}
        </motion.div>
        <p className="label-caps">Your constitution</p>
        <h2 className="heading-lg mt-2">
          Primary: <span className="text-gradient">{result.dominant_dosha}</span>
        </h2>
        <p className="mt-2 text-cream-300">
          Secondary influence: <span className="font-medium text-saffron-400">{result.secondary_dosha}</span>
        </p>
        <p className="body-muted mx-auto mt-4 max-w-lg">{dominant.summary}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card title="Dosha distribution" subtitle="Weighted score breakdown" glow>
          <DoshaDistributionChart distribution={result.percentage_distribution} />
          <div className="mt-6">
            <DoshaScoreBars
              distribution={result.percentage_distribution}
              scores={result}
            />
          </div>
        </Card>

        <Card title="Personalized summary" subtitle={`${dominant.name} + ${secondary.name} blend`}>
          <div className={`mb-4 h-1 rounded-full bg-gradient-to-r ${dominant.color}`} />
          <p className="text-sm leading-relaxed text-cream-300">{dominant.summary}</p>
          <p className="mt-4 text-sm text-cream-300/80">
            Your meal plans and wellness dashboard will prioritize {dominant.name.toLowerCase()}-pacifying
            foods while honoring your {secondary.name.toLowerCase()} secondary pattern.
          </p>
        </Card>
      </div>

      <DoshaInsightCards meta={dominant} />

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
        {showContinue && (
          <Link to={ROUTES.MEAL_PLAN}>
            <Button size="lg" variant="gradient" glow className="w-full sm:min-w-[220px]">
              View meal plan →
            </Button>
          </Link>
        )}
        <Button
          size="lg"
          variant="secondary"
          onClick={onRetake}
          disabled={retaking}
          className="w-full sm:min-w-[180px]"
        >
          {retaking ? 'Resetting…' : 'Retake quiz'}
        </Button>
      </div>
    </motion.div>
  )
}

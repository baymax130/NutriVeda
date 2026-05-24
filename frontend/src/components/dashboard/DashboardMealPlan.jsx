import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui'
import { getDoshaColors } from '@/utils/doshaColors'
import { ROUTES } from '@/utils/constants'

export default function DashboardMealPlan({ mealPlan, dosha }) {
  const colors = getDoshaColors(mealPlan?.dosha_type || dosha?.dominant_dosha)

  if (!mealPlan) {
    return (
      <div className="glass-panel p-6 sm:p-8">
        <h3 className="font-display font-semibold text-cream-50">Meal plan</h3>
        <p className="mt-2 text-sm text-cream-400">
          Generate your personalized Ayurvedic meal plan from the master meals library.
        </p>
        <Link to={ROUTES.MEAL_PLAN} className="mt-4 inline-block">
          <Button variant="gradient" size="sm" glow>
            Create meal plan
          </Button>
        </Link>
      </div>
    )
  }

  const slots = [
    { key: 'breakfast', label: 'Breakfast' },
    { key: 'lunch', label: 'Lunch' },
    { key: 'dinner', label: 'Dinner' },
    { key: 'snacks', label: 'Snacks' },
  ]

  return (
    <motion.div
      className={`glass-panel border ${colors.border} overflow-hidden`}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <div className={`bg-gradient-to-r p-5 sm:p-6 ${colors.gradient}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-cream-400">Latest meal plan</p>
            <h3 className="font-display text-xl font-semibold text-cream-50">
              {mealPlan.dosha_type}
            </h3>
          </div>
          <Link to={ROUTES.MEAL_PLAN}>
            <Button variant="outline" size="sm">
              View full plan
            </Button>
          </Link>
        </div>
      </div>

      <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4 sm:p-6">
        {slots.map(({ key, label }) => (
          <div key={key} className="rounded-xl border border-white/5 bg-charcoal-900/40 p-4">
            <p className="text-xs font-medium uppercase text-cream-500">{label}</p>
            <p className="mt-1 font-medium text-cream-100">{mealPlan[key]?.title || '—'}</p>
            {mealPlan[key]?.calories && (
              <p className="mt-1 text-xs text-cream-500">{mealPlan[key].calories} kcal</p>
            )}
          </div>
        ))}
      </div>

      <div className="grid gap-0 border-t border-white/5 md:grid-cols-2">
        <div className="border-b border-white/5 p-5 md:border-b-0 md:border-r sm:p-6">
          <p className="text-xs font-medium uppercase text-emerald-400/80">Foods to prefer</p>
          <p className="mt-2 text-sm leading-relaxed text-cream-300 line-clamp-4">
            {mealPlan.foods_to_prefer}
          </p>
        </div>
        <div className="p-5 sm:p-6">
          <p className="text-xs font-medium uppercase text-red-300/80">Foods to avoid</p>
          <p className="mt-2 text-sm leading-relaxed text-cream-300 line-clamp-4">
            {mealPlan.foods_to_avoid}
          </p>
        </div>
      </div>

      <div className="border-t border-white/5 px-5 py-4 sm:px-6">
        <p className="text-xs font-medium uppercase text-cream-500">Hydration goal</p>
        <p className="mt-1 text-sm text-cream-300 line-clamp-2">{mealPlan.hydration}</p>
      </div>
      <div className="border-t border-white/5 px-5 py-4 sm:px-6">
        <p className="text-xs font-medium uppercase text-cream-500">Wellness tip</p>
        <p className="mt-1 text-sm text-cream-300 line-clamp-3">{mealPlan.wellness_tip}</p>
      </div>
    </motion.div>
  )
}

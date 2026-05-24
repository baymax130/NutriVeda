import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useToast } from '@/context/ToastContext'
import { useMealPlan } from '@/hooks/useMealPlan'
import { ROUTES } from '@/utils/constants'
import MealPlanHero from './MealPlanHero'
import MealPlanActions from './MealPlanActions'
import MealPlanLoading from './MealPlanLoading'
import MealPlanSkeleton from './MealPlanSkeleton'
import MealTimeline from './MealTimeline'
import WellnessBanner from './WellnessBanner'
import FoodsPanel from './FoodsPanel'

export default function MealPlanFlow() {
  const navigate = useNavigate()
  const toast = useToast()
  const { plan, loading, generating, error, loadLatest, generate } = useMealPlan()

  useEffect(() => {
    loadLatest().catch(() => {})
  }, [loadLatest])

  const handleGenerate = async ({ redirectAfter = false } = {}) => {
    const wasEmpty = !plan
    try {
      await generate()
      toast.success('Your meal plan is ready!')
      if (redirectAfter || wasEmpty) {
        setTimeout(() => navigate(ROUTES.DASHBOARD, { replace: true }), 1800)
      }
    } catch {
      /* error set in hook */
    }
  }

  const handleSaveToDashboard = () => {
    toast.success('Plan saved! Opening dashboard…')
    navigate(ROUTES.DASHBOARD, { replace: true })
  }

  if (loading && !plan) {
    return <MealPlanSkeleton />
  }

  if (generating) {
    return <MealPlanLoading />
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-cream-50 sm:text-3xl">Meal Plan</h1>
          <p className="mt-1 text-sm text-cream-400">
            Ayurvedic recommendations tuned to your dosha and profile
          </p>
        </div>
        <MealPlanActions
          hasPlan={Boolean(plan)}
          generating={generating}
          onGenerate={handleGenerate}
          onRegenerate={handleGenerate}
          onSave={plan ? handleSaveToDashboard : undefined}
        />
      </div>

      {error && (
        <motion.p className="text-sm text-red-400" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          {error}
        </motion.p>
      )}

      {!plan && !loading && (
        <motion.div
          className="glass-panel border border-dashed border-white/15 p-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <p className="text-4xl">🥗</p>
          <p className="mt-4 font-display text-lg text-cream-50">No plan yet</p>
          <p className="mt-2 text-sm text-cream-400">
            Tap Generate Plan to build breakfast, lunch, dinner, snacks, and wellness guidance.
          </p>
        </motion.div>
      )}

      {plan && (
        <motion.div className="space-y-8" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <MealPlanHero doshaType={plan.dosha_type} reasoning={plan.ayurvedic_reasoning} />
          <MealTimeline plan={plan} />

          <WellnessBanner title="Hydration guidance" icon="💧" variant="cool">
            {plan.hydration}
          </WellnessBanner>

          <FoodsPanel prefer={plan.foods_to_prefer} avoid={plan.foods_to_avoid} />

          <WellnessBanner title="Wellness tip" icon="🪷" variant="primary">
            {plan.wellness_tip}
          </WellnessBanner>

          <WellnessBanner title="Yoga & lifestyle" icon="🧘" variant="warm">
            {plan.lifestyle_suggestions}
          </WellnessBanner>

          <div className="flex justify-center pt-2">
            <MealPlanActions
              hasPlan
              generating={generating}
              onRegenerate={handleGenerate}
              onSave={handleSaveToDashboard}
            />
          </div>
        </motion.div>
      )}
    </div>
  )
}

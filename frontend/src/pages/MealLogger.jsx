import { useCallback, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { MealLogForm, MealLogResult, MealLogHistory } from '@/components/meal-logger'
import { AnimatedCounter, ProgressRing, Spinner } from '@/components/ui'
import { useToast } from '@/context/ToastContext'
import { mealLogService } from '@/services/mealLogService'
import { wellnessService } from '@/services/wellnessService'
import { notifyWellnessUpdated } from '@/utils/wellnessEvents'

export default function MealLogger() {
  const toast = useToast()
  const [submitting, setSubmitting] = useState(false)
  const [lastAnalysis, setLastAnalysis] = useState(null)
  const [history, setHistory] = useState([])
  const [wellness, setWellness] = useState(null)
  const [loading, setLoading] = useState(true)

  const load = useCallback(async () => {
    setLoading(true)
    try {
      const [histRes, statsRes] = await Promise.all([
        mealLogService.history({ limit: 8 }),
        wellnessService.getStats(),
      ])
      setHistory(histRes.data.logs || [])
      setWellness(statsRes.data.wellness)
    } catch {
      /* optional */
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  const handleSubmit = async (payload) => {
    setSubmitting(true)
    try {
      const { data } = await mealLogService.log(payload)
      setLastAnalysis(data.analysis)
      toast.success(`+${data.analysis.points} wellness points!`)
      notifyWellnessUpdated({ points: data.analysis.points })
      await load()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to log meal')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <Spinner size="lg" />
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }}>
        <p className="label-caps">Wellness tracking</p>
        <h2 className="heading-lg mt-1">Meal Logger</h2>
        <p className="body-muted mt-2">
          Log meals for Ayurvedic analysis — earn points for dosha-aligned choices.
        </p>
      </motion.div>

      {wellness && (
        <motion.div
          className="glass-panel flex flex-wrap items-center gap-8 p-6 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <ProgressRing progress={wellness.progress || 0} label="Level progress" />
          <div>
            <p className="text-xs uppercase text-cream-500">Total wellness points</p>
            <p className="font-display text-4xl font-bold text-gradient">
              <AnimatedCounter value={wellness.total_points} />
            </p>
            <p className="mt-1 text-sm text-cream-300">
              Level: <span className="text-emerald-300">{wellness.wellness_level}</span> · 🔥{' '}
              {wellness.streak_days} day streak
            </p>
          </div>
        </motion.div>
      )}

      {lastAnalysis ? (
        <MealLogResult analysis={lastAnalysis} onDismiss={() => setLastAnalysis(null)} />
      ) : (
        <MealLogForm onSubmit={handleSubmit} submitting={submitting} />
      )}

      <section>
        <h3 className="mb-4 font-display text-lg font-semibold text-cream-50">Recent logs</h3>
        <MealLogHistory logs={history} />
      </section>
    </div>
  )
}

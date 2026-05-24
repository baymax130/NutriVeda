import { useCallback, useState } from 'react'
import { mealPlanService } from '@/services/mealPlanService'

export function useMealPlan() {
  const [plan, setPlan] = useState(null)
  const [loading, setLoading] = useState(false)
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState(null)

  const loadLatest = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await mealPlanService.getLatest()
      setPlan(data.plan)
      return data.plan
    } catch (err) {
      if (err.response?.status === 404) {
        setPlan(null)
        return null
      }
      setError(err.response?.data?.message || 'Failed to load meal plan')
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  const generate = useCallback(async () => {
    setGenerating(true)
    setError(null)
    try {
      const { data } = await mealPlanService.generate()
      setPlan(data.plan)
      return data.plan
    } catch (err) {
      const msg = err.response?.data?.message || 'Failed to generate meal plan'
      setError(msg)
      throw err
    } finally {
      setGenerating(false)
    }
  }, [])

  return {
    plan,
    setPlan,
    loading,
    generating,
    error,
    loadLatest,
    generate,
  }
}

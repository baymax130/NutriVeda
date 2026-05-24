import { useCallback, useEffect, useState } from 'react'
import { wellnessService } from '@/services/wellnessService'
import { WELLNESS_UPDATED } from '@/utils/wellnessEvents'

export function useWellnessStats() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await wellnessService.getStats()
      setStats(data)
    } catch (err) {
      if (err.response?.status === 403) {
        setStats(null)
      } else {
        setError(err.response?.data?.message || 'Failed to load wellness stats')
      }
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    load()
  }, [load])

  useEffect(() => {
    const handler = () => load()
    window.addEventListener(WELLNESS_UPDATED, handler)
    return () => window.removeEventListener(WELLNESS_UPDATED, handler)
  }, [load])

  return { stats, loading, error, reload: load }
}

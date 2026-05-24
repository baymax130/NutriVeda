import { useCallback, useEffect, useState } from 'react'
import { doshaService } from '@/services/doshaService'
import { profileService } from '@/services/profileService'
import { mealPlanService } from '@/services/mealPlanService'
import { useAuth } from '@/hooks/useAuth'

export function useDashboardData() {
  const { user, updateUser } = useAuth()
  const [dosha, setDosha] = useState(null)
  const [profile, setProfile] = useState(user?.profile || null)
  const [mealPlan, setMealPlan] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const load = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [doshaRes, profileRes, mealRes] = await Promise.all([
        doshaService.getLatest().catch((e) => {
          if (e.response?.status === 404) return null
          throw e
        }),
        profileService.getMyProfile().catch(() => null),
        mealPlanService.getLatest().catch((e) => {
          if (e.response?.status === 404 || e.response?.status === 403) return null
          throw e
        }),
      ])

      if (doshaRes?.data) {
        const {
          dominant_dosha,
          secondary_dosha,
          vata_score,
          pitta_score,
          kapha_score,
          percentage_distribution,
          created_at,
        } = doshaRes.data
        setDosha({
          dominant_dosha,
          secondary_dosha,
          vata_score,
          pitta_score,
          kapha_score,
          percentage_distribution,
          created_at,
        })
      } else {
        setDosha(null)
      }

      if (profileRes?.data?.profile) {
        setProfile(profileRes.data.profile)
        if (profileRes.data.user) {
          updateUser({ ...profileRes.data.user, profile: profileRes.data.profile })
        }
      }

      setMealPlan(mealRes?.data?.plan ?? null)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load dashboard')
    } finally {
      setLoading(false)
    }
  }, [updateUser])

  useEffect(() => {
    load()
  }, [load])

  return {
    dosha,
    profile,
    mealPlan,
    loading,
    error,
    reload: load,
    hasDosha: Boolean(dosha),
    hasMealPlan: Boolean(mealPlan),
  }
}

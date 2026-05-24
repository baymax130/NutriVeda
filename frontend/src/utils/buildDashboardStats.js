import { truncate } from '@/utils/formatters'

export function buildDashboardStats({ dosha, profile, mealPlan, wellness }) {
  const dist = dosha?.percentage_distribution || {}
  const dominantKey = dosha?.dominant_dosha?.toLowerCase()
  const dominantPct = dominantKey ? dist[dominantKey] : null

  return [
    {
      label: 'Wellness points',
      value: wellness?.total_points != null ? `${wellness.total_points}` : '—',
      trend: wellness?.streak_days ? `${wellness.streak_days} day streak` : 'Log meals',
      badgeVariant: 'primary',
    },
    {
      label: 'Dominant dosha',
      value: dosha ? `${dosha.dominant_dosha}` : '—',
      trend: dosha ? `+ ${dosha.secondary_dosha}` : 'Take quiz',
      badgeVariant: 'accent',
    },
    {
      label: 'Constitution',
      value: dominantPct != null ? `${dominantPct}%` : '—',
      trend: dosha ? 'Primary influence' : 'Pending',
      badgeVariant: 'default',
    },
    {
      label: 'Hydration goal',
      value: mealPlan?.hydration
        ? 'Personalized'
        : profile?.water_intake_liters
          ? `${profile.water_intake_liters}L`
          : '—',
      trend: mealPlan ? 'From meal plan' : profile?.water_intake_liters ? 'Daily target' : 'Set in profile',
      badgeVariant: 'success',
    },
    {
      label: 'Health focus',
      value: profile?.health_goals ? truncate(profile.health_goals, 22) : '—',
      trend: profile?.activity_level
        ? profile.activity_level.replace(/_/g, ' ')
        : 'From your profile',
      badgeVariant: 'default',
    },
  ]
}

export function buildWellnessChartData(distribution = {}) {
  return [
    { day: 'Vata', score: distribution.vata ?? 0 },
    { day: 'Pitta', score: distribution.pitta ?? 0 },
    { day: 'Kapha', score: distribution.kapha ?? 0 },
  ]
}

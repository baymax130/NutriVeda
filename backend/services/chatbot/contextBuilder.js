import { User } from '../../models/User.js'
import { Profile } from '../../models/Profile.js'
import { DoshaResult } from '../../models/DoshaResult.js'
import { MealPlan } from '../../models/MealPlan.js'
import { MealLog } from '../../models/MealLog.js'
import { WellnessPoints } from '../../models/WellnessPoints.js'

function analyzeMealLogPatterns(logs = []) {
  if (!logs.length) {
    return {
      has_logs: false,
      sluggish_count: 0,
      bloated_count: 0,
      discomfort_count: 0,
      low_hydration_count: 0,
      avg_points: 0,
    }
  }

  let sluggish = 0
  let bloated = 0
  let discomfort = 0
  let lowHydration = 0
  let points = 0

  logs.forEach((log) => {
    if (log.mood_after_meal === 'sluggish' || log.mood_after_meal === 'sleepy') sluggish++
    if (log.digestion_after_meal === 'bloated') bloated++
    if (log.digestion_after_meal === 'stomach_discomfort') discomfort++
    if (log.water_intake === 'low_hydration') lowHydration++
    points += log.points_earned || 0
  })

  return {
    has_logs: true,
    sluggish_count: sluggish,
    bloated_count: bloated,
    discomfort_count: discomfort,
    low_hydration_count: lowHydration,
    avg_points: Math.round(points / logs.length),
    recent_foods: logs.slice(0, 3).map((l) => l.foods).join('; '),
  }
}

export async function buildUserWellnessContext(userId) {
  const [user, profile, dosha, mealPlan, recentLogs, wellness] = await Promise.all([
    User.findById(userId),
    Profile.findByUserId(userId),
    DoshaResult.findLatestByUserId(userId),
    MealPlan.findLatestByUserId(userId).catch(() => null),
    MealLog.findByUserId(userId, 8),
    WellnessPoints.findByUserId(userId),
  ])

  const logPatterns = analyzeMealLogPatterns(recentLogs)

  return {
    user: user ? { name: user.name, dosha: user.dosha } : null,
    profile,
    dosha,
    mealPlan,
    recentLogs,
    wellness: wellness || { total_points: 0, streak_days: 0, wellness_level: 'Seedling' },
    logPatterns,
    hasDosha: Boolean(dosha),
    hasProfile: Boolean(profile),
  }
}

export function getTimeGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

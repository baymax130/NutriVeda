import { MealLog } from '../models/MealLog.js'
import { WellnessPoints } from '../models/WellnessPoints.js'

const LEVELS = [
  { name: 'Seedling', min: 0 },
  { name: 'Balanced', min: 100 },
  { name: 'Harmonized', min: 300 },
  { name: 'Radiant', min: 600 },
  { name: 'Sattvic Master', min: 1000 },
]

export function getWellnessLevel(totalPoints) {
  let level = LEVELS[0].name
  for (const tier of LEVELS) {
    if (totalPoints >= tier.min) level = tier.name
  }
  return level
}

export function getLevelProgress(totalPoints) {
  const currentIdx = LEVELS.findIndex((l, i) => {
    const next = LEVELS[i + 1]
    return !next || totalPoints < next.min
  })
  const current = LEVELS[currentIdx]
  const next = LEVELS[currentIdx + 1]
  if (!next) return { level: current.name, progress: 100, nextLevel: null, pointsToNext: 0 }
  const range = next.min - current.min
  const progress = Math.min(100, Math.round(((totalPoints - current.min) / range) * 100))
  return {
    level: current.name,
    progress,
    nextLevel: next.name,
    pointsToNext: next.min - totalPoints,
  }
}

function toDateStr(d = new Date()) {
  return d.toISOString().slice(0, 10)
}

function yesterdayStr() {
  const d = new Date()
  d.setDate(d.getDate() - 1)
  return toDateStr(d)
}

export async function applyPointsForLog(userId, pointsEarned) {
  await WellnessPoints.ensureExists(userId)
  const row = await WellnessPoints.findByUserId(userId)
  const today = toDateStr()
  const yesterday = yesterdayStr()

  let streakDays = row.streak_days || 0
  const lastLog = row.last_log_date ? String(row.last_log_date).slice(0, 10) : null

  if (lastLog === today) {
    // same day — streak unchanged
  } else if (lastLog === yesterday) {
    streakDays += 1
  } else {
    streakDays = 1
  }

  const newTotal = Math.max(0, (row.total_points || 0) + pointsEarned)
  const wellnessLevel = getWellnessLevel(newTotal)

  return WellnessPoints.upsert(userId, {
    pointsDelta: pointsEarned,
    streakDays,
    lastLogDate: today,
    wellnessLevel,
  })
}

export function computeBadges({ wellness, logs, weeklyScores }) {
  const badges = []
  const streak = wellness?.streak_days || 0
  const total = wellness?.total_points || 0

  if (streak >= 7) {
    badges.push({
      id: 'streak_7',
      name: '7 Day Wellness Streak',
      icon: '🔥',
      description: 'Logged meals 7 days in a row',
      earned: true,
    })
  } else {
    badges.push({
      id: 'streak_7',
      name: '7 Day Wellness Streak',
      icon: '🔥',
      description: `${7 - streak} more days to unlock`,
      earned: false,
      progress: Math.min(100, Math.round((streak / 7) * 100)),
    })
  }

  const hydrationLogs = logs.filter((l) =>
    ['optimal_hydration', 'high_hydration'].includes(l.water_intake),
  )
  if (hydrationLogs.length >= 5) {
    badges.push({
      id: 'hydration',
      name: 'Healthy Hydration',
      icon: '💧',
      description: 'Excellent hydration in 5+ recent logs',
      earned: true,
    })
  } else {
    badges.push({
      id: 'hydration',
      name: 'Healthy Hydration',
      icon: '💧',
      description: `${Math.max(0, 5 - hydrationLogs.length)} more hydrated logs needed`,
      earned: false,
      progress: Math.min(100, Math.round((hydrationLogs.length / 5) * 100)),
    })
  }

  const positiveLogs = logs.filter((l) => l.points_earned > 8).length
  if (positiveLogs >= 3) {
    badges.push({
      id: 'balanced_eater',
      name: 'Balanced Eater',
      icon: '🥗',
      description: '3+ highly compatible meals logged',
      earned: true,
    })
  } else {
    badges.push({
      id: 'balanced_eater',
      name: 'Balanced Eater',
      icon: '🥗',
      description: 'Log 3 dosha-aligned meals',
      earned: false,
      progress: Math.min(100, Math.round((positiveLogs / 3) * 100)),
    })
  }

  if (total >= 300) {
    badges.push({
      id: 'harmonized',
      name: 'Harmonized Soul',
      icon: '✨',
      description: 'Reached 300+ wellness points',
      earned: true,
    })
  }

  return badges
}

// Chart aggregation lives in wellnessAnalyticsService.js

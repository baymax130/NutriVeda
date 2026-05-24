import pool from '../config/database.js'
import { MealLog } from '../models/MealLog.js'
import { WellnessPoints } from '../models/WellnessPoints.js'
import { getLevelProgress, computeBadges } from './wellnessPointService.js'

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const MOOD_SCORES = {
  energetic: 5,
  satisfied: 4,
  sleepy: 2,
  sluggish: 1,
  irritated: 0,
}

const DIGESTION_SCORES = {
  very_comfortable: 5,
  comfortable: 4,
  bloated: 2,
  stomach_discomfort: 1,
}

/** Normalize MySQL DATE/DATETIME to YYYY-MM-DD */
export function toDateKey(value) {
  if (!value) return null
  if (value instanceof Date) {
    const y = value.getFullYear()
    const m = String(value.getMonth() + 1).padStart(2, '0')
    const d = String(value.getDate()).padStart(2, '0')
    return `${y}-${m}-${d}`
  }
  const str = String(value)
  if (str.includes('T')) return str.slice(0, 10)
  return str.slice(0, 10)
}

function lastNDays(n = 7) {
  const days = []
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date()
    d.setHours(0, 0, 0, 0)
    d.setDate(d.getDate() - i)
    days.push({
      date: toDateKey(d),
      day: DAY_LABELS[d.getDay()],
    })
  }
  return days
}

function mapRowsByDate(rows, dateField = 'log_date') {
  const map = new Map()
  rows.forEach((row) => {
    map.set(toDateKey(row[dateField]), row)
  })
  return map
}

export async function getWeeklyPoints(userId) {
  const [rows] = await pool.execute(
    `SELECT DATE(meal_time) AS log_date,
            COALESCE(SUM(points_earned), 0) AS points,
            COUNT(*) AS meals
     FROM meal_logs
     WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE(meal_time)
     ORDER BY log_date ASC`,
    [userId],
  )

  const byDate = mapRowsByDate(rows)
  return lastNDays(7).map(({ date, day }) => {
    const row = byDate.get(date)
    return {
      day,
      date,
      score: row ? Number(row.points) : 0,
      points: row ? Number(row.points) : 0,
      meals: row ? Number(row.meals) : 0,
    }
  })
}

export async function getHydrationTrends(userId) {
  const [rows] = await pool.execute(
    `SELECT DATE(meal_time) AS log_date,
            AVG(CASE water_intake
              WHEN 'low_hydration' THEN 1
              WHEN 'moderate_hydration' THEN 2
              WHEN 'optimal_hydration' THEN 3
              WHEN 'high_hydration' THEN 4
              ELSE 2
            END) AS avg_level,
            COUNT(*) AS logs
     FROM meal_logs
     WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE(meal_time)
     ORDER BY log_date ASC`,
    [userId],
  )

  const byDate = mapRowsByDate(rows)
  return lastNDays(7).map(({ date, day }) => {
    const row = byDate.get(date)
    const avgLevel = row ? Number(row.avg_level) : 0
    return {
      day,
      date,
      hydration: avgLevel ? Math.round((avgLevel / 4) * 100) : 0,
      avg_level: avgLevel,
      logs: row ? Number(row.logs) : 0,
    }
  })
}

export async function getPointTrends(userId) {
  const weekly = await getWeeklyPoints(userId)
  let cumulative = 0
  return weekly.map((d) => {
    cumulative += d.points
    return {
      day: d.day,
      date: d.date,
      points: d.points,
      cumulative,
    }
  })
}

export async function getMealConsistency(userId) {
  const weekly = await getWeeklyPoints(userId)
  return weekly.map((d) => ({
    day: d.day,
    date: d.date,
    meals: d.meals,
    logged: d.meals > 0 ? 1 : 0,
  }))
}

export async function getMoodTrends(userId) {
  const [rows] = await pool.execute(
    `SELECT DATE(meal_time) AS log_date, mood_after_meal, COUNT(*) AS cnt
     FROM meal_logs
     WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
     GROUP BY DATE(meal_time), mood_after_meal`,
    [userId],
  )

  const dayMoods = new Map()
  rows.forEach((row) => {
    const key = toDateKey(row.log_date)
    if (!dayMoods.has(key)) dayMoods.set(key, [])
    dayMoods.get(key).push({
      mood: row.mood_after_meal,
      score: MOOD_SCORES[row.mood_after_meal] ?? 3,
      count: Number(row.cnt),
    })
  })

  return lastNDays(7).map(({ date, day }) => {
    const moods = dayMoods.get(date) || []
    if (!moods.length) {
      return { day, date, mood_score: 0, dominant_mood: null }
    }
    const weighted = moods.reduce((s, m) => s + m.score * m.count, 0)
    const total = moods.reduce((s, m) => s + m.count, 0)
    const dominant = moods.sort((a, b) => b.count - a.count)[0]?.mood
    return {
      day,
      date,
      mood_score: total ? Math.round((weighted / total) * 20) : 0,
      dominant_mood: dominant,
    }
  })
}

export async function getDigestionAnalytics(userId) {
  const [rows] = await pool.execute(
    `SELECT digestion_after_meal, COUNT(*) AS cnt
     FROM meal_logs
     WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 30 DAY)
     GROUP BY digestion_after_meal`,
    [userId],
  )

  let total = 0
  let weighted = 0
  const breakdown = rows.map((row) => {
    const score = DIGESTION_SCORES[row.digestion_after_meal] ?? 3
    const count = Number(row.cnt)
    total += count
    weighted += score * count
    return {
      digestion: row.digestion_after_meal,
      count,
      score,
    }
  })

  const average_score = total ? Math.round((weighted / total) * 20) : 0

  return { average_score, total_logs: total, breakdown }
}

export async function getStreakHistory(userId) {
  const [rows] = await pool.execute(
    `SELECT DISTINCT DATE(meal_time) AS log_date
     FROM meal_logs
     WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 13 DAY)
     ORDER BY log_date ASC`,
    [userId],
  )

  const loggedDates = new Set(rows.map((r) => toDateKey(r.log_date)))

  return lastNDays(14).map(({ date, day }) => ({
    day,
    date,
    logged: loggedDates.has(date) ? 1 : 0,
  }))
}

export async function getDailyPointsToday(userId) {
  const [rows] = await pool.execute(
    `SELECT COALESCE(SUM(points_earned), 0) AS daily_points
     FROM meal_logs WHERE user_id = ? AND DATE(meal_time) = CURDATE()`,
    [userId],
  )
  return Number(rows[0]?.daily_points || 0)
}

export async function getFullWellnessStats(userId) {
  await WellnessPoints.ensureExists(userId)
  const wellness = await WellnessPoints.findByUserId(userId)

  const [
    recent_logs,
    weekly_score,
    hydration,
    point_trend,
    meal_consistency,
    mood_trends,
    digestion,
    streak_history,
    daily_score,
    total_logs,
  ] = await Promise.all([
    MealLog.findByUserId(userId, 10),
    getWeeklyPoints(userId),
    getHydrationTrends(userId),
    getPointTrends(userId),
    getMealConsistency(userId),
    getMoodTrends(userId),
    getDigestionAnalytics(userId),
    getStreakHistory(userId),
    getDailyPointsToday(userId),
    MealLog.countByUserId(userId),
  ])

  const levelInfo = getLevelProgress(wellness?.total_points || 0)
  const badges = computeBadges({ wellness, logs: recent_logs, weeklyScores: weekly_score })

  const has_chart_data = weekly_score.some((d) => d.points !== 0 || d.meals > 0)

  return {
    wellness: {
      total_points: wellness?.total_points || 0,
      streak_days: wellness?.streak_days || 0,
      wellness_level: wellness?.wellness_level || levelInfo.level || 'Seedling',
      last_log_date: wellness?.last_log_date,
      progress: levelInfo.progress,
      nextLevel: levelInfo.nextLevel,
      pointsToNext: levelInfo.pointsToNext,
    },
    daily_score,
    total_logs,
    recent_logs,
    badges,
    digestion,
    has_chart_data,
    charts: {
      weekly_score,
      hydration,
      point_trend,
      meal_consistency,
      mood_trends,
      streak_history,
    },
  }
}

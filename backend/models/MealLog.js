import pool from '../config/database.js'

const FIELDS = `id, user_id, meal_type, foods, quantity, meal_time, mood_after_meal,
  digestion_after_meal, water_intake, energy_level, stress_level, points_earned,
  analysis_summary, analysis_detail, created_at`

function parseRow(row) {
  if (!row) return null
  if (typeof row.analysis_detail === 'string') {
    row.analysis_detail = JSON.parse(row.analysis_detail)
  }
  return row
}

export const MealLog = {
  async create(data) {
    const [result] = await pool.execute(
      `INSERT INTO meal_logs (
        user_id, meal_type, foods, quantity, meal_time, mood_after_meal,
        digestion_after_meal, water_intake, energy_level, stress_level,
        points_earned, analysis_summary, analysis_detail
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.user_id,
        data.meal_type,
        data.foods,
        data.quantity,
        data.meal_time,
        data.mood_after_meal,
        data.digestion_after_meal,
        data.water_intake,
        data.energy_level,
        data.stress_level,
        data.points_earned,
        data.analysis_summary,
        JSON.stringify(data.analysis_detail || {}),
      ],
    )
    return this.findById(result.insertId)
  },

  async findById(id) {
    const [rows] = await pool.execute(`SELECT ${FIELDS} FROM meal_logs WHERE id = ?`, [id])
    return parseRow(rows[0])
  },

  async findByUserId(userId, limit = 20, offset = 0) {
    const safeLimit = Number(limit) || 20
    const safeOffset = Number(offset) || 0
    const [rows] = await pool.execute(
      `SELECT ${FIELDS} FROM meal_logs WHERE user_id = ?
       ORDER BY meal_time DESC LIMIT ${safeLimit} OFFSET ${safeOffset}`,
      [userId],
    )
    return rows.map(parseRow)
  },

  async countByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT COUNT(*) AS total FROM meal_logs WHERE user_id = ?',
      [userId],
    )
    return rows[0]?.total || 0
  },

  async getDailyPoints(userId, dateStr) {
    const [rows] = await pool.execute(
      `SELECT COALESCE(SUM(points_earned), 0) AS daily_points
       FROM meal_logs WHERE user_id = ? AND DATE(meal_time) = ?`,
      [userId, dateStr],
    )
    return rows[0]?.daily_points || 0
  },

  async getWeeklyScores(userId) {
    const [rows] = await pool.execute(
      `SELECT DATE(meal_time) AS log_date, SUM(points_earned) AS score, COUNT(*) AS meals
       FROM meal_logs
       WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
       GROUP BY DATE(meal_time)
       ORDER BY log_date ASC`,
      [userId],
    )
    return rows
  },

  async getHydrationByDay(userId) {
    const [rows] = await pool.execute(
      `SELECT DATE(meal_time) AS log_date,
        AVG(CASE water_intake
          WHEN 'low_hydration' THEN 1
          WHEN 'moderate_hydration' THEN 2
          WHEN 'optimal_hydration' THEN 3
          WHEN 'high_hydration' THEN 4
        END) AS hydration_score
       FROM meal_logs
       WHERE user_id = ? AND meal_time >= DATE_SUB(CURDATE(), INTERVAL 6 DAY)
       GROUP BY DATE(meal_time)
       ORDER BY log_date ASC`,
      [userId],
    )
    return rows
  },

  async hasLogOnDate(userId, dateStr) {
    const [rows] = await pool.execute(
      'SELECT 1 FROM meal_logs WHERE user_id = ? AND DATE(meal_time) = ? LIMIT 1',
      [userId, dateStr],
    )
    return rows.length > 0
  },

  async getLastLogDate(userId) {
    const [rows] = await pool.execute(
      'SELECT DATE(meal_time) AS d FROM meal_logs WHERE user_id = ? ORDER BY meal_time DESC LIMIT 1',
      [userId],
    )
    return rows[0]?.d || null
  },
}

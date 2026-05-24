import pool from '../config/database.js'

export const WellnessPoints = {
  async findByUserId(userId) {
    const [rows] = await pool.execute(
      'SELECT user_id, total_points, streak_days, last_log_date, wellness_level, updated_at FROM wellness_points WHERE user_id = ?',
      [userId],
    )
    return rows[0] || null
  },

  async upsert(userId, { pointsDelta, streakDays, lastLogDate, wellnessLevel }) {
    const existing = await this.findByUserId(userId)
    if (!existing) {
      await pool.execute(
        `INSERT INTO wellness_points (user_id, total_points, streak_days, last_log_date, wellness_level)
         VALUES (?, ?, ?, ?, ?)`,
        [userId, Math.max(0, pointsDelta), streakDays, lastLogDate, wellnessLevel],
      )
    } else {
      await pool.execute(
        `UPDATE wellness_points SET
          total_points = GREATEST(0, total_points + ?),
          streak_days = ?,
          last_log_date = ?,
          wellness_level = ?
         WHERE user_id = ?`,
        [pointsDelta, streakDays, lastLogDate, wellnessLevel, userId],
      )
    }
    return this.findByUserId(userId)
  },

  async ensureExists(userId) {
    const row = await this.findByUserId(userId)
    if (row) return row
    await pool.execute(
      `INSERT INTO wellness_points (user_id, total_points, streak_days, wellness_level)
       VALUES (?, 0, 0, 'Seedling')`,
      [userId],
    )
    return this.findByUserId(userId)
  },
}

import pool from '../config/database.js'

export const DoshaResult = {
  async findLatestByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT id, user_id, vata_score, pitta_score, kapha_score,
        dominant_dosha, secondary_dosha, percentage_distribution, created_at
      FROM dosha_results WHERE user_id = ? ORDER BY created_at DESC LIMIT 1`,
      [userId],
    )
    const row = rows[0]
    if (!row) return null
    row.percentage_distribution =
      typeof row.percentage_distribution === 'string'
        ? JSON.parse(row.percentage_distribution)
        : row.percentage_distribution
    return row
  },

  async deleteByUserId(userId) {
    await pool.execute('DELETE FROM dosha_results WHERE user_id = ?', [userId])
  },

  async create(userId, result) {
    await pool.execute(
      `INSERT INTO dosha_results (
        user_id, vata_score, pitta_score, kapha_score,
        dominant_dosha, secondary_dosha, percentage_distribution
      ) VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        result.vata_score,
        result.pitta_score,
        result.kapha_score,
        result.dominant_dosha,
        result.secondary_dosha,
        JSON.stringify(result.percentage_distribution),
      ],
    )
    return this.findLatestByUserId(userId)
  },
}

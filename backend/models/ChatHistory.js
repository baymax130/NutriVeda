import pool from '../config/database.js'

export const ChatHistory = {
  async create(userId, { user_message, bot_response, intent, context_snapshot }) {
    const [result] = await pool.execute(
      `INSERT INTO chatbot_history (user_id, user_message, bot_response, intent, context_snapshot)
       VALUES (?, ?, ?, ?, ?)`,
      [
        userId,
        user_message,
        bot_response,
        intent || null,
        context_snapshot ? JSON.stringify(context_snapshot) : null,
      ],
    )
    return this.findById(result.insertId)
  },

  async findById(id) {
    const [rows] = await pool.execute(
      'SELECT id, user_id, user_message, bot_response, intent, created_at FROM chatbot_history WHERE id = ?',
      [id],
    )
    return rows[0]
  },

  async findByUserId(userId, limit = 40) {
    const safeLimit = Number(limit) || 40
    const [rows] = await pool.execute(
      `SELECT id, user_message, bot_response, intent, created_at
       FROM chatbot_history WHERE user_id = ?
       ORDER BY created_at ASC LIMIT ${safeLimit}`,
      [userId],
    )
    return rows
  },

  async getRecent(userId, limit = 40) {
    const safeLimit = Number(limit) || 40
    const [rows] = await pool.execute(
      `SELECT id, user_message, bot_response, intent, created_at
       FROM chatbot_history WHERE user_id = ?
       ORDER BY created_at DESC LIMIT ${safeLimit}`,
      [userId],
    )
    return rows.reverse()
  },
}

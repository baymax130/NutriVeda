import pool from '../config/database.js'

const USER_FIELDS =
  'id, name, email, dosha, profile_completed, dosha_quiz_completed, created_at, updated_at'

export const User = {
  async findByEmail(email) {
    const [rows] = await pool.execute('SELECT * FROM users WHERE email = ? LIMIT 1', [email])
    return rows[0] || null
  },

  async findById(id) {
    const [rows] = await pool.execute(`SELECT ${USER_FIELDS} FROM users WHERE id = ? LIMIT 1`, [id])
    const user = rows[0] || null
    if (user) {
      user.profile_completed = Boolean(user.profile_completed)
      user.dosha_quiz_completed = Boolean(user.dosha_quiz_completed)
    }
    return user
  },

  async create({ name, email, passwordHash }) {
    const [result] = await pool.execute(
      'INSERT INTO users (name, email, password, profile_completed) VALUES (?, ?, ?, 0)',
      [name, email, passwordHash],
    )
    return this.findById(result.insertId)
  },

  async setProfileCompleted(id, completed = true) {
    await pool.execute('UPDATE users SET profile_completed = ? WHERE id = ?', [completed ? 1 : 0, id])
    return this.findById(id)
  },

  async updateDosha(id, dosha) {
    await pool.execute('UPDATE users SET dosha = ? WHERE id = ?', [dosha, id])
    return this.findById(id)
  },

  async setDoshaQuizCompleted(id, completed = true) {
    await pool.execute('UPDATE users SET dosha_quiz_completed = ? WHERE id = ?', [
      completed ? 1 : 0,
      id,
    ])
    return this.findById(id)
  },
}

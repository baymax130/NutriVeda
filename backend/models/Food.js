import pool from '../config/database.js'

const SELECT_FIELDS = `id, food_name, suitable_for, avoid_for, benefits, ayurvedic_nature,
  digestion_effect, calories, category, created_at`

export const Food = {
  async findAll(limit = 100) {
    const safeLimit = Number(limit) || 100

    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS}
       FROM food_database
       ORDER BY food_name
       LIMIT ${safeLimit}`
    )

    return rows
  },

  async search(query, limit = 30) {
    const safeLimit = Number(limit) || 30
    const term = `%${query.trim()}%`

    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS}
       FROM food_database
       WHERE food_name LIKE ?
          OR benefits LIKE ?
          OR category LIKE ?
          OR ayurvedic_nature LIKE ?
       ORDER BY food_name
       LIMIT ${safeLimit}`,
      [term, term, term, term]
    )

    return rows
  },

  async findSuitableForDosha(dosha, limit = 12) {
    const safeLimit = Number(limit) || 12

    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS}
       FROM food_database
       WHERE FIND_IN_SET(?, suitable_for) > 0
       ORDER BY food_name
       LIMIT ${safeLimit}`,
      [dosha]
    )

    return rows
  },

  async findAvoidForDosha(dosha, limit = 12) {
    const safeLimit = Number(limit) || 12

    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS}
       FROM food_database
       WHERE FIND_IN_SET(?, avoid_for) > 0
       ORDER BY food_name
       LIMIT ${safeLimit}`,
      [dosha]
    )

    return rows
  },

  async findBeveragesForDosha(dosha, limit = 5) {
    const safeLimit = Number(limit) || 5

    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS}
       FROM food_database
       WHERE category = 'beverage'
       AND FIND_IN_SET(?, suitable_for) > 0
       ORDER BY food_name
       LIMIT ${safeLimit}`,
      [dosha]
    )

    return rows
  },
}
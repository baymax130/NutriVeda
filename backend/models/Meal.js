import pool from '../config/database.js'

const SELECT_FIELDS = `id, meal_name, meal_type, suitable_for, avoid_for, ingredients,
  calories, ayurvedic_nature, benefits, preparation_type, season_recommended,
  is_vegetarian, is_vegan, created_at`

export const Meal = {
  async findAll() {
    const [rows] = await pool.execute(`SELECT ${SELECT_FIELDS} FROM meals ORDER BY meal_type, id`)
    return rows
  },

  async findByType(mealType) {
    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS} FROM meals WHERE meal_type = ? ORDER BY id`,
      [mealType],
    )
    return rows
  },

  async findById(id) {
    const [rows] = await pool.execute(`SELECT ${SELECT_FIELDS} FROM meals WHERE id = ?`, [id])
    return rows[0] || null
  },

  async searchByDosha(doshaList = []) {
    if (!doshaList.length) return this.findAll()
    const conditions = doshaList.map(() => `FIND_IN_SET(?, suitable_for) > 0`).join(' OR ')
    const [rows] = await pool.execute(
      `SELECT ${SELECT_FIELDS} FROM meals WHERE ${conditions} ORDER BY meal_type, id`,
      doshaList,
    )
    return rows
  },
}

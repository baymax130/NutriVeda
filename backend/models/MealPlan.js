import pool from '../config/database.js'

const FIELDS = `id, user_id, dosha_type, breakfast, lunch, dinner, snacks,
  hydration, foods_to_avoid, foods_to_prefer, wellness_tip, lifestyle_suggestions,
  ayurvedic_reasoning, created_at`

function parseRow(row) {
  if (!row) return null
  const jsonFields = ['breakfast', 'lunch', 'dinner', 'snacks']
  jsonFields.forEach((f) => {
    if (typeof row[f] === 'string') row[f] = JSON.parse(row[f])
  })
  return row
}

export const MealPlan = {
  async findLatestByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT ${FIELDS} FROM meal_plans WHERE user_id = ? ORDER BY created_at DESC LIMIT 1`,
      [userId],
    )
    return parseRow(rows[0])
  },

  async deleteByUserId(userId) {
    await pool.execute('DELETE FROM meal_plans WHERE user_id = ?', [userId])
  },

  async create(userId, plan) {
    await pool.execute(
      `INSERT INTO meal_plans (
        user_id, dosha_type, breakfast, lunch, dinner, snacks,
        hydration, foods_to_avoid, foods_to_prefer, wellness_tip,
        lifestyle_suggestions, ayurvedic_reasoning
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        userId,
        plan.dosha_type,
        JSON.stringify(plan.breakfast),
        JSON.stringify(plan.lunch),
        JSON.stringify(plan.dinner),
        JSON.stringify(plan.snacks),
        plan.hydration,
        plan.foods_to_avoid,
        plan.foods_to_prefer,
        plan.wellness_tip,
        plan.lifestyle_suggestions,
        plan.ayurvedic_reasoning || null,
      ],
    )
    return this.findLatestByUserId(userId)
  },
}

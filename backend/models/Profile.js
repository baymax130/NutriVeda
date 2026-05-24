import pool from '../config/database.js'

const PROFILE_FIELDS = `
  id, user_id, age, gender, height_cm, weight_kg,
  activity_level, work_lifestyle, sleep_hours, water_intake_liters,
  food_preference, allergies, favorite_foods, disliked_foods,
  digestion_quality, stress_level, energy_level, health_goals,
  created_at, updated_at
`

export const Profile = {
  async findByUserId(userId) {
    const [rows] = await pool.execute(
      `SELECT ${PROFILE_FIELDS} FROM profiles WHERE user_id = ? LIMIT 1`,
      [userId],
    )
    return rows[0] || null
  },

  async upsert(userId, data) {
    const existing = await this.findByUserId(userId)

    const fields = [
      'age',
      'gender',
      'height_cm',
      'weight_kg',
      'activity_level',
      'work_lifestyle',
      'sleep_hours',
      'water_intake_liters',
      'food_preference',
      'allergies',
      'favorite_foods',
      'disliked_foods',
      'digestion_quality',
      'stress_level',
      'energy_level',
      'health_goals',
    ]

    const values = fields.map((f) => (data[f] !== undefined ? data[f] : null))

    if (existing) {
      await pool.execute(
        `UPDATE profiles SET
          age = ?, gender = ?, height_cm = ?, weight_kg = ?,
          activity_level = ?, work_lifestyle = ?, sleep_hours = ?, water_intake_liters = ?,
          food_preference = ?, allergies = ?, favorite_foods = ?, disliked_foods = ?,
          digestion_quality = ?, stress_level = ?, energy_level = ?, health_goals = ?
        WHERE user_id = ?`,
        [...values, userId],
      )
    } else {
      await pool.execute(
        `INSERT INTO profiles (
          user_id, age, gender, height_cm, weight_kg,
          activity_level, work_lifestyle, sleep_hours, water_intake_liters,
          food_preference, allergies, favorite_foods, disliked_foods,
          digestion_quality, stress_level, energy_level, health_goals
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [userId, ...values],
      )
    }

    return this.findByUserId(userId)
  },
}

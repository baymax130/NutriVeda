import { AppError } from './AppError.js'

const REQUIRED_SETUP_FIELDS = [
  'age',
  'gender',
  'height_cm',
  'weight_kg',
  'activity_level',
  'work_lifestyle',
  'sleep_hours',
  'water_intake_liters',
  'food_preference',
  'digestion_quality',
  'stress_level',
  'energy_level',
  'health_goals',
]

export function normalizeProfileBody(body) {
  const num = (v) => (v === '' || v === null || v === undefined ? null : Number(v))
  const str = (v) => (v === '' || v === null || v === undefined ? null : String(v).trim())

  return {
    age: num(body.age),
    gender: str(body.gender),
    height_cm: num(body.height_cm),
    weight_kg: num(body.weight_kg),
    activity_level: str(body.activity_level),
    work_lifestyle: str(body.work_lifestyle),
    sleep_hours: num(body.sleep_hours),
    water_intake_liters: num(body.water_intake_liters),
    food_preference: str(body.food_preference),
    allergies: str(body.allergies),
    favorite_foods: str(body.favorite_foods),
    disliked_foods: str(body.disliked_foods),
    digestion_quality: str(body.digestion_quality),
    stress_level: str(body.stress_level),
    energy_level: str(body.energy_level),
    health_goals: str(body.health_goals),
  }
}

export function validateProfileSetup(data) {
  const missing = REQUIRED_SETUP_FIELDS.filter((field) => {
    const val = data[field]
    return val === null || val === undefined || val === ''
  })

  if (missing.length > 0) {
    throw new AppError(`Missing required fields: ${missing.join(', ')}`, 400)
  }

  if (data.age < 13 || data.age > 120) throw new AppError('Age must be between 13 and 120', 400)
  if (data.height_cm < 50 || data.height_cm > 280) throw new AppError('Invalid height', 400)
  if (data.weight_kg < 20 || data.weight_kg > 300) throw new AppError('Invalid weight', 400)
  if (data.sleep_hours < 0 || data.sleep_hours > 24) throw new AppError('Invalid sleep hours', 400)
  if (data.water_intake_liters < 0 || data.water_intake_liters > 10) {
    throw new AppError('Invalid water intake', 400)
  }

  return data
}

/** Canonical meal-log wellness ENUM values (must match MySQL + frontend) */

export const WELLNESS_FIELDS = {
  water_intake: ['low_hydration', 'moderate_hydration', 'optimal_hydration', 'high_hydration'],
  quantity: ['small_portion', 'medium_portion', 'large_portion', 'overeating'],
  digestion_after_meal: ['very_comfortable', 'comfortable', 'bloated', 'stomach_discomfort'],
  mood_after_meal: ['energetic', 'satisfied', 'sleepy', 'sluggish', 'irritated'],
  energy_level: ['very_low', 'low', 'balanced', 'high', 'very_high'],
  stress_level: ['low', 'moderate', 'high', 'very_high'],
}

export const WELLNESS_LABELS = {
  low_hydration: 'Low Hydration',
  moderate_hydration: 'Moderate Hydration',
  optimal_hydration: 'Optimal Hydration',
  high_hydration: 'High Hydration',
  small_portion: 'Small Portion',
  medium_portion: 'Medium Portion',
  large_portion: 'Large Portion',
  overeating: 'Overeating',
  very_comfortable: 'Very Comfortable',
  comfortable: 'Comfortable',
  bloated: 'Bloated',
  stomach_discomfort: 'Heavy / Stomach Discomfort',
  energetic: 'Energetic',
  satisfied: 'Satisfied',
  sleepy: 'Sleepy',
  sluggish: 'Sluggish',
  irritated: 'Irritated',
  very_low: 'Very Low',
  low: 'Low',
  balanced: 'Balanced',
  high: 'High',
  very_high: 'Very High',
  moderate: 'Moderate',
}

export function assertWellnessFields(body) {
  const errors = []
  for (const [field, allowed] of Object.entries(WELLNESS_FIELDS)) {
    if (!allowed.includes(body[field])) {
      errors.push(`invalid ${field}: must be one of ${allowed.join(', ')}`)
    }
  }
  return errors
}

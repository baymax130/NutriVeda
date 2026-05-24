/**
 * Meal-log wellness ENUMs — must match backend/data/wellnessFields.js + MySQL schema
 */

export const WATER_INTAKE_OPTIONS = [
  { value: 'low_hydration', label: 'Low Hydration', icon: '💧', tone: 'caution' },
  { value: 'moderate_hydration', label: 'Moderate Hydration', icon: '🥤', tone: 'neutral' },
  { value: 'optimal_hydration', label: 'Optimal Hydration', icon: '✨', tone: 'positive' },
  { value: 'high_hydration', label: 'High Hydration', icon: '🌊', tone: 'positive' },
]

export const QUANTITY_OPTIONS = [
  { value: 'small_portion', label: 'Small Portion', icon: '🥄', tone: 'neutral' },
  { value: 'medium_portion', label: 'Medium Portion', icon: '🍽️', tone: 'positive' },
  { value: 'large_portion', label: 'Large Portion', icon: '🍲', tone: 'neutral' },
  { value: 'overeating', label: 'Overeating', icon: '⚠️', tone: 'caution' },
]

export const DIGESTION_OPTIONS = [
  { value: 'very_comfortable', label: 'Very Comfortable', icon: '😌', tone: 'positive' },
  { value: 'comfortable', label: 'Comfortable', icon: '🙂', tone: 'positive' },
  { value: 'bloated', label: 'Bloated', icon: '🎈', tone: 'caution' },
  { value: 'stomach_discomfort', label: 'Heavy / Stomach Discomfort', icon: '😣', tone: 'caution' },
]

export const MOOD_OPTIONS = [
  { value: 'energetic', label: 'Energetic', icon: '⚡', tone: 'positive' },
  { value: 'satisfied', label: 'Satisfied', icon: '😊', tone: 'positive' },
  { value: 'sleepy', label: 'Sleepy', icon: '😴', tone: 'neutral' },
  { value: 'sluggish', label: 'Sluggish', icon: '🐢', tone: 'caution' },
  { value: 'irritated', label: 'Irritated', icon: '😤', tone: 'caution' },
]

export const ENERGY_OPTIONS = [
  { value: 'very_low', label: 'Very Low', icon: '🔋', tone: 'caution' },
  { value: 'low', label: 'Low', icon: '🪫', tone: 'caution' },
  { value: 'balanced', label: 'Balanced', icon: '⚖️', tone: 'positive' },
  { value: 'high', label: 'High', icon: '🔆', tone: 'positive' },
  { value: 'very_high', label: 'Very High', icon: '🌟', tone: 'neutral' },
]

export const STRESS_OPTIONS = [
  { value: 'low', label: 'Low', icon: '🕊️', tone: 'positive' },
  { value: 'moderate', label: 'Moderate', icon: '🌤️', tone: 'neutral' },
  { value: 'high', label: 'High', icon: '🌩️', tone: 'caution' },
  { value: 'very_high', label: 'Very High', icon: '⛈️', tone: 'caution' },
]

/** Canonical allowed values per field (for client validation) */
export const WELLNESS_VALID_VALUES = {
  water_intake: WATER_INTAKE_OPTIONS.map((o) => o.value),
  quantity: QUANTITY_OPTIONS.map((o) => o.value),
  digestion_after_meal: DIGESTION_OPTIONS.map((o) => o.value),
  mood_after_meal: MOOD_OPTIONS.map((o) => o.value),
  energy_level: ENERGY_OPTIONS.map((o) => o.value),
  stress_level: STRESS_OPTIONS.map((o) => o.value),
}

const LABEL_MAP = Object.fromEntries(
  [
    ...WATER_INTAKE_OPTIONS,
    ...QUANTITY_OPTIONS,
    ...DIGESTION_OPTIONS,
    ...MOOD_OPTIONS,
    ...ENERGY_OPTIONS,
    ...STRESS_OPTIONS,
  ].map((o) => [o.value, o.label]),
)

export function getWellnessLabel(value) {
  return LABEL_MAP[value] || '—'
}

export function validateMealLogWellnessFields(form) {
  const errors = {}
  for (const [field, allowed] of Object.entries(WELLNESS_VALID_VALUES)) {
    if (!allowed.includes(form[field])) {
      errors[field] = 'Please select a valid option'
    }
  }
  return errors
}

export const WELLNESS_FORM_DEFAULTS = {
  meal_type: 'lunch',
  foods: '',
  quantity: 'medium_portion',
  meal_time: null,
  mood_after_meal: 'satisfied',
  digestion_after_meal: 'comfortable',
  water_intake: 'moderate_hydration',
  energy_level: 'balanced',
  stress_level: 'moderate',
}

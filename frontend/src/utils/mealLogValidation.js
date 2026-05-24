import { WELLNESS_VALID_VALUES } from '@/data/wellnessFields'

const MEAL_TYPES = ['breakfast', 'lunch', 'dinner', 'snack']

export function validateMealLogForm(form) {
  const errors = {}

  if (!form.foods?.trim()) errors.foods = 'List the foods you consumed'
  if (!MEAL_TYPES.includes(form.meal_type)) errors.meal_type = 'Select a meal type'
  if (!form.meal_time) errors.meal_time = 'Meal time is required'

  for (const [field, allowed] of Object.entries(WELLNESS_VALID_VALUES)) {
    if (!allowed.includes(form[field])) {
      errors[field] = 'Please select an option'
    }
  }

  return errors
}

export function isMealLogFormValid(form) {
  return Object.keys(validateMealLogForm(form)).length === 0
}

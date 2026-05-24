export const INITIAL_PROFILE_FORM = {
  age: '',
  gender: '',
  height_cm: '',
  weight_kg: '',
  activity_level: '',
  work_lifestyle: '',
  sleep_hours: '',
  water_intake_liters: '',
  food_preference: '',
  allergies: '',
  favorite_foods: '',
  disliked_foods: '',
  digestion_quality: '',
  stress_level: '',
  energy_level: '',
  health_goals: '',
}

export function validateProfileStep(step, form) {
  const errors = {}

  if (step === 1) {
    if (!form.age) errors.age = 'Age is required'
    else if (Number(form.age) < 13 || Number(form.age) > 120) errors.age = 'Enter age 13–120'
    if (!form.gender) errors.gender = 'Select your gender'
    if (!form.height_cm) errors.height_cm = 'Height is required'
    else if (Number(form.height_cm) < 50 || Number(form.height_cm) > 280) errors.height_cm = 'Enter valid height (cm)'
    if (!form.weight_kg) errors.weight_kg = 'Weight is required'
    else if (Number(form.weight_kg) < 20 || Number(form.weight_kg) > 300) errors.weight_kg = 'Enter valid weight (kg)'
  }

  if (step === 2) {
    if (!form.activity_level) errors.activity_level = 'Select activity level'
    if (!form.work_lifestyle) errors.work_lifestyle = 'Select work lifestyle'
    if (!form.sleep_hours) errors.sleep_hours = 'Sleep hours required'
    else if (Number(form.sleep_hours) < 0 || Number(form.sleep_hours) > 24) errors.sleep_hours = 'Enter 0–24 hours'
    if (!form.water_intake_liters) errors.water_intake_liters = 'Water intake required'
    else if (Number(form.water_intake_liters) < 0 || Number(form.water_intake_liters) > 10) {
      errors.water_intake_liters = 'Enter 0–10 liters'
    }
  }

  if (step === 3) {
    if (!form.food_preference) errors.food_preference = 'Select food preference'
  }

  if (step === 4) {
    if (!form.digestion_quality) errors.digestion_quality = 'Select digestion quality'
    if (!form.stress_level) errors.stress_level = 'Select stress level'
    if (!form.energy_level) errors.energy_level = 'Select energy level'
    if (!form.health_goals?.trim()) errors.health_goals = 'Health goals are required'
  }

  return errors
}

export function profileToForm(profile = {}) {
  return {
    age: profile.age ?? '',
    gender: profile.gender ?? '',
    height_cm: profile.height_cm ?? '',
    weight_kg: profile.weight_kg ?? '',
    activity_level: profile.activity_level ?? '',
    work_lifestyle: profile.work_lifestyle ?? '',
    sleep_hours: profile.sleep_hours ?? '',
    water_intake_liters: profile.water_intake_liters ?? '',
    food_preference: profile.food_preference ?? '',
    allergies: profile.allergies ?? '',
    favorite_foods: profile.favorite_foods ?? '',
    disliked_foods: profile.disliked_foods ?? '',
    digestion_quality: profile.digestion_quality ?? '',
    stress_level: profile.stress_level ?? '',
    energy_level: profile.energy_level ?? '',
    health_goals: profile.health_goals ?? '',
  }
}

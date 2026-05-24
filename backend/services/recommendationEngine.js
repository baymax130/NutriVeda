import { Meal } from '../models/Meal.js'
import { Food } from '../models/Food.js'

const MEAL_SLOTS = ['breakfast', 'lunch', 'dinner', 'snack']
const SLOT_TYPE_MAP = { snacks: 'snack' }

function parseDoshaList(csv = '') {
  return csv
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}

function matchesDiet(meal, profile) {
  const pref = profile?.food_preference
  if (!pref) return true
  if (pref === 'vegan' && !meal.is_vegan && !meal.is_vegetarian) return false
  if (pref === 'vegan' && meal.is_vegetarian && !meal.is_vegan) {
    const dairy = /milk|ghee|yogurt|honey|cheese/i
    if (dairy.test(meal.ingredients) || dairy.test(meal.meal_name)) return false
  }
  if ((pref === 'vegetarian' || pref === 'vegan' || pref === 'eggetarian') && !meal.is_vegetarian) {
    const meat = /fish|chicken|meat|shrimp|prawn/i
    if (meat.test(meal.ingredients) || meat.test(meal.meal_name)) return false
  }
  return true
}

function hasAllergen(meal, allergies) {
  if (!allergies?.trim()) return false
  const terms = allergies.toLowerCase().split(/[,;]/).map((t) => t.trim()).filter(Boolean)
  const hay = `${meal.meal_name} ${meal.ingredients}`.toLowerCase()
  return terms.some((t) => hay.includes(t))
}

function scoreMeal(meal, { dominant, secondary, profile }) {
  let score = 0
  const suitable = parseDoshaList(meal.suitable_for)
  const avoid = parseDoshaList(meal.avoid_for || '')

  if (suitable.includes(dominant)) score += 12
  if (suitable.includes(secondary)) score += 6
  if (avoid.includes(dominant)) score -= 25
  if (avoid.includes(secondary)) score -= 8

  if (!matchesDiet(meal, profile)) score -= 40
  if (hasAllergen(meal, profile?.allergies)) score -= 50

  const digestion = profile?.digestion_quality
  if ((digestion === 'poor' || digestion === 'fair') && meal.preparation_type === 'raw') score -= 10
  if ((digestion === 'poor' || digestion === 'fair') && meal.preparation_type === 'cooked') score += 4

  const activity = profile?.activity_level
  if ((activity === 'active' || activity === 'athlete') && meal.calories && meal.calories >= 400) {
    score += 3
  }
  if (activity === 'sedentary' && meal.calories && meal.calories > 450) score -= 4

  if (profile?.health_goals) {
    const goals = profile.health_goals.toLowerCase()
    if (goals.includes('weight') && meal.calories && meal.calories < 350) score += 3
    if (goals.includes('digest') && meal.benefits.toLowerCase().includes('digest')) score += 4
    if (goals.includes('stress') && meal.benefits.toLowerCase().includes('calm')) score += 4
  }

  return score
}

function mealToSlot(meal, extraNote = '') {
  const items = meal.ingredients.split(/,|;/).map((s) => s.trim()).filter(Boolean)
  return {
    meal_id: meal.id,
    title: meal.meal_name,
    items,
    calories: meal.calories,
    ayurvedic_nature: meal.ayurvedic_nature,
    ayurvedic_note: extraNote ? `${meal.benefits} ${extraNote}` : meal.benefits,
    preparation_type: meal.preparation_type,
  }
}

function pickBestMeal(candidates, seed = 0) {
  if (!candidates.length) return null
  const sorted = [...candidates].sort((a, b) => b._score - a._score)
  const topCandidates = sorted.slice(0, Math.min(5, sorted.length))

if (!topCandidates.length) return null

const randomIndex = Math.floor(Math.random() * topCandidates.length)

return topCandidates[randomIndex]
}

function filterAndScore(meals, context) {
  return meals
    .map((m) => ({ ...m, _score: scoreMeal(m, context) }))
    .filter((m) => m._score > -15)
}

export async function buildPersonalizedPlan({ dosha, profile }) {
  const dominant = dosha.dominant_dosha
  const secondary = dosha.secondary_dosha
  const context = { dominant, secondary, profile }

  const allMeals = await Meal.findAll()
  const scored = filterAndScore(allMeals, context)

  const seed = (dominant.charCodeAt(0) + (profile?.age || 0)) % 7
  const digestionNote =
    profile?.digestion_quality === 'poor' || profile?.digestion_quality === 'fair'
      ? 'Favor smaller portions and well-cooked foods for easier agni.'
      : ''

  const pickSlot = (type, offset) => {
    const dbType = SLOT_TYPE_MAP[type] || type
    const pool = scored.filter((m) => m.meal_type === dbType)
    const picked = pickBestMeal(pool, seed + offset)
    if (!picked) return null
    return mealToSlot(picked, digestionNote)
  }

  const breakfast = pickSlot('breakfast', 0)
  const lunch = pickSlot('lunch', 1)
  const dinner = pickSlot('dinner', 2)
  const snacks = pickSlot('snack', 3)

  const [preferFoods, avoidFoods, beverages, mealBeverages] = await Promise.all([
    Food.findSuitableForDosha(dominant, 10),
    Food.findAvoidForDosha(dominant, 10),
    Food.findBeveragesForDosha(dominant, 4),
    Meal.findByType('beverage'),
  ])

  const scoredBeverages = filterAndScore(
    mealBeverages.filter((m) => parseDoshaList(m.suitable_for).includes(dominant)),
    context,
  )
  const topBeverage = pickBestMeal(scoredBeverages, seed)

  let hydration = buildHydrationAdvice({ dominant, profile, beverages, topBeverage })
  hydration = adjustHydrationForActivity(hydration, profile?.activity_level)

  const foods_to_prefer = buildPreferList(preferFoods, profile)
  const foods_to_avoid = buildAvoidList(avoidFoods, profile, secondary)

  let wellness_tip = buildWellnessTip({ dominant, profile, breakfast, lunch, dinner })
  const lifestyle_suggestions = buildLifestyleSuggestions({ dominant, secondary, profile })

  const pct = dosha.percentage_distribution?.[dominant.toLowerCase()]
  const ayurvedic_reasoning = buildReasoning({
    dominant,
    secondary,
    pct,
    profile,
    breakfast,
    lunch,
  })

  return {
    dosha_type: `${dominant}-${secondary}`,
    breakfast: breakfast || emptySlot('breakfast'),
    lunch: lunch || emptySlot('lunch'),
    dinner: dinner || emptySlot('dinner'),
    snacks: snacks || emptySlot('snack'),
    hydration,
    foods_to_avoid,
    foods_to_prefer,
    wellness_tip,
    lifestyle_suggestions,
    ayurvedic_reasoning,
  }
}

function emptySlot(type) {
  return {
    title: `Balanced ${type}`,
    items: ['Consult your practitioner for seasonal adjustments'],
    ayurvedic_note: 'Add meals to the master library to improve recommendations.',
  }
}

function buildHydrationAdvice({ dominant, profile, beverages, topBeverage }) {
  const parts = []
  if (topBeverage) {
    parts.push(`Recommended beverage: ${topBeverage.meal_name} — ${topBeverage.benefits}`)
  }
  beverages.slice(0, 2).forEach((b) => {
    parts.push(`${b.food_name}: ${b.benefits}`)
  })
  if (dominant === 'Vata') {
    parts.push('Favor warm or room-temperature water; avoid ice-cold drinks.')
  } else if (dominant === 'Pitta') {
    parts.push('Sip room-temperature water; coconut water is excellent post-activity.')
  } else {
    parts.push('Warm ginger-lemon water on waking supports Kapha metabolism.')
  }
  if (profile?.water_intake_liters) {
    parts.push(`Target ~${profile.water_intake_liters}L daily based on your profile.`)
  }
  return parts.join(' ')
}

function adjustHydrationForActivity(text, activity) {
  if (activity === 'active' || activity === 'athlete') {
    return `${text} Increase fluids on training days; consider natural electrolytes.`
  }
  if (activity === 'sedentary') {
    return `${text} Sip steadily; avoid large volumes during meals.`
  }
  return text
}

function buildPreferList(foods, profile) {
  const names = new Set(foods.map((f) => f.food_name))
  if (profile?.favorite_foods) {
    profile.favorite_foods.split(/[,;]/).forEach((f) => names.add(f.trim()))
  }
  return [...names].filter(Boolean).join(', ')
}

function buildAvoidList(foods, profile, secondary) {
  const names = new Set(foods.map((f) => f.food_name))
  if (profile?.disliked_foods) {
    profile.disliked_foods.split(/[,;]/).forEach((f) => names.add(f.trim()))
  }
  if (profile?.allergies) {
    profile.allergies.split(/[,;]/).forEach((a) => names.add(a.trim()))
  }
  if (profile?.stress_level === 'high' || profile?.stress_level === 'very_high') {
    names.add('Excess caffeine')
  }
  return [...names].filter(Boolean).join(', ')
}

function buildWellnessTip({ dominant, profile, breakfast, lunch, dinner }) {
  const tips = [breakfast, lunch, dinner]
    .filter(Boolean)
    .map((m) => m.ayurvedic_note?.split('.')[0])
    .filter(Boolean)
    .slice(0, 2)
  let tip = tips.length ? tips.join('. ') + '.' : `Support your ${dominant} constitution with regular meal times.`
  if (profile?.health_goals) tip += ` Focus: ${profile.health_goals}.`
  if (profile?.stress_level === 'high' || profile?.stress_level === 'very_high') {
    tip += ' Prioritize calming meals and breathwork.'
  }
  return tip
}

function buildLifestyleSuggestions({ dominant, secondary, profile }) {
  const map = {
    Vata: 'Gentle yoga, oil massage (abhyanga), consistent sleep schedule, warm environments.',
    Pitta: 'Cooling breathwork (sitali), moon walks, moderation in competition, avoid midday sun.',
    Kapha: 'Vigorous morning movement, dry brushing, light early dinners, seek variety.',
  }
  let text = map[dominant] || ''
  if (secondary && map[secondary]) text += ` Secondary ${secondary}: ${map[secondary]}`
  if (profile?.work_lifestyle === 'desk' || profile?.work_lifestyle === 'sedentary') {
    text += ' Take movement breaks every 90 minutes.'
  }
  return text
}

function buildReasoning({ dominant, secondary, pct, profile, breakfast, lunch }) {
  return `This plan prioritizes ${dominant} (${pct != null ? `${pct}%` : 'dominant'}) with ${secondary} support. Meals "${breakfast?.title}" and "${lunch?.title}" were selected from the master library by weighted dosha fit, digestion (${profile?.digestion_quality || 'general'}), ${profile?.food_preference || 'open'} diet, and allergy filters.`
}

export async function getRecommendedMeals({ dosha, profile, mealType }) {
  const dominant = dosha.dominant_dosha
  const secondary = dosha.secondary_dosha
  const context = { dominant, secondary, profile }

  let meals = mealType ? await Meal.findByType(mealType) : await Meal.findAll()
  const scored = filterAndScore(meals, context)
    .sort((a, b) => b._score - a._score)
    .slice(0, 12)

  return scored.map(({ _score, ...meal }) => ({
    ...meal,
    match_score: _score,
    recommendation_reason: meal.benefits,
  }))
}

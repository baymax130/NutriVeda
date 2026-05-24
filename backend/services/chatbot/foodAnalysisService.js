import { Food } from '../../models/Food.js'
import { Meal } from '../../models/Meal.js'

const FOOD_STOPWORDS = new Set([
  'can', 'should', 'what', 'which', 'how', 'why', 'when', 'the', 'for', 'and', 'eat',
  'good', 'bad', 'best', 'food', 'foods', 'meal', 'meals', 'ayurveda', 'ayurvedic',
  'dosha', 'vata', 'pitta', 'kapha', 'is', 'are', 'my', 'i', 'a', 'an', 'to', 'of',
])

function parseDoshaList(csv = '') {
  return csv.split(',').map((s) => s.trim()).filter(Boolean)
}

function extractSearchTerms(message) {
  const words = message
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 && !FOOD_STOPWORDS.has(w))

  const unique = [...new Set(words)]
  return unique.slice(0, 6)
}

export async function searchFoodsInMessage(message) {
  const terms = extractSearchTerms(message)
  const found = new Map()

  for (const term of terms) {
    const results = await Food.search(term, 5)
    results.forEach((f) => found.set(f.food_name, f))
  }

  if (!found.size && message.length > 3) {
    const broad = await Food.search(message.split(' ').pop(), 5)
    broad.forEach((f) => found.set(f.food_name, f))
  }

  return [...found.values()]
}

export function analyzeFoodForUser(food, dominant, secondary) {
  const suitable = parseDoshaList(food.suitable_for)
  const avoid = parseDoshaList(food.avoid_for || '')

  let verdict = 'neutral'
  let summary = ''

  if (avoid.includes(dominant)) {
    verdict = 'avoid'
    summary = `${food.food_name} is generally not ideal for ${dominant} constitution — it may aggravate imbalance.`
  } else if (suitable.includes(dominant)) {
    verdict = 'suitable'
    summary = `${food.food_name} aligns well with ${dominant} — ${food.benefits}`
  } else if (suitable.includes(secondary)) {
    verdict = 'moderate'
    summary = `${food.food_name} can support your secondary ${secondary} nature in moderation.`
  } else {
    summary = `${food.food_name} is neutral for ${dominant}; observe how your digestion responds.`
  }

  return {
    food_name: food.food_name,
    verdict,
    summary,
    ayurvedic_nature: food.ayurvedic_nature,
    digestion_effect: food.digestion_effect,
    suitable_for: food.suitable_for,
    avoid_for: food.avoid_for,
    benefits: food.benefits,
    calories: food.calories,
  }
}

export async function searchMealsForDosha(dominant, mealType = null) {
  const meals = mealType ? await Meal.findByType(mealType) : await Meal.findAll()
  return meals
    .filter((m) => parseDoshaList(m.suitable_for).includes(dominant))
    .slice(0, 5)
}

export async function analyzeMessageFoods(message, context) {
  const dominant = context.dosha?.dominant_dosha || 'Vata'
  const secondary = context.dosha?.secondary_dosha || 'Pitta'

  const foods = await searchFoodsInMessage(message)
  const analyses = foods.map((f) => analyzeFoodForUser(f, dominant, secondary))

  return { foods: analyses, dominant, secondary }
}

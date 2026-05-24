import { Food } from '../models/Food.js'

const PROCESSED_KEYWORDS = [
  'chips', 'fried', 'fast food', 'soda', 'ice cream', 'candy', 'processed',
  'burger', 'pizza', 'donut', 'pastry', 'instant noodles', 'packaged',
]

const MEAL_TIMING_WINDOWS = {
  breakfast: { start: 6, end: 10 },
  lunch: { start: 11, end: 14 },
  dinner: { start: 17, end: 21 },
  snack: { start: 10, end: 22 },
}

function parseFoodTokens(foodsText) {
  return foodsText
    .split(/[,;+\n]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1)
}

function parseDoshaList(csv = '') {
  return csv.split(',').map((s) => s.trim()).filter(Boolean)
}

async function matchFoodsFromDatabase(foodsText) {
  const tokens = parseFoodTokens(foodsText)
  const matched = []
  const unmatched = []

  for (const token of tokens) {
    const results = await Food.search(token, 3)
    const hit = results.find((f) => f.food_name.toLowerCase().includes(token.toLowerCase()))
      || results[0]
    if (hit) matched.push({ token, food: hit })
    else unmatched.push(token)
  }

  return { matched, unmatched }
}

function classifyFoodForDosha(food, dominant, secondary) {
  const suitable = parseDoshaList(food.suitable_for)
  const avoid = parseDoshaList(food.avoid_for || '')

  if (avoid.includes(dominant)) return { status: 'avoid', score: -12, reason: `Aggravates ${dominant}` }
  if (suitable.includes(dominant)) return { status: 'suitable', score: 10, reason: `Supports ${dominant}` }
  if (suitable.includes(secondary)) return { status: 'secondary', score: 5, reason: `Supports ${secondary}` }
  if (avoid.includes(secondary)) return { status: 'caution', score: -4, reason: `May disturb ${secondary}` }
  return { status: 'neutral', score: 2, reason: 'Generally neutral' }
}

function detectProcessedFoods(foodsText) {
  const lower = foodsText.toLowerCase()
  return PROCESSED_KEYWORDS.filter((k) => lower.includes(k))
}

function scoreMealTiming(mealType, mealTime) {
  const hour = new Date(mealTime).getHours()
  const window = MEAL_TIMING_WINDOWS[mealType]
  if (!window) return { score: 0, note: 'Timing recorded' }
  if (hour >= window.start && hour <= window.end) {
    return { score: 6, note: `Ideal ${mealType} window (${window.start}:00–${window.end}:00)` }
  }
  if (hour < window.start - 2 || hour > window.end + 2) {
    return { score: -4, note: `${mealType} outside Ayurvedic rhythm — may weaken agni` }
  }
  return { score: 2, note: 'Acceptable timing with minor dosha impact' }
}

function scoreMood(mood) {
  const map = {
    energetic: { score: 4, note: 'Active energy — monitor Pitta if overstimulated' },
    satisfied: { score: 6, note: 'Sattvic satisfaction — ideal post-meal state' },
    sleepy: { score: 0, note: 'Natural Kapha wind-down — rest if evening meal' },
    sluggish: { score: -5, note: 'Tamas heaviness — lighten your next meal' },
    irritated: { score: -6, note: 'Rajasic irritation — review spices, portions, and timing' },
  }
  return map[mood] || { score: 0, note: '' }
}

function scoreDigestion(digestion, profileDigestion) {
  const map = {
    very_comfortable: { score: 10, note: 'Excellent agni — meal fully assimilated' },
    comfortable: { score: 6, note: 'Healthy digestive comfort' },
    bloated: { score: -5, note: 'Gas and distension — favor carminative spices (fennel, ginger)' },
    stomach_discomfort: { score: -10, note: 'Heavy agni burden — simplify and eat earlier tomorrow' },
  }
  const base = map[digestion] || { score: 0, note: '' }
  const profilePoor = ['poor', 'fair'].includes(profileDigestion)
  if (profilePoor && (digestion === 'bloated' || digestion === 'stomach_discomfort')) {
    return {
      ...base,
      score: base.score - 3,
      note: `${base.note} Matches your digestion profile — prioritize easy-to-digest meals.`,
    }
  }
  return base
}

function scoreHydration(waterIntake) {
  const map = {
    low_hydration: { score: -6, note: 'Low hydration — sip warm water between meals' },
    moderate_hydration: { score: 3, note: 'Moderate hydration — steady baseline' },
    optimal_hydration: { score: 8, note: 'Optimal hydration — supports agni and Ojas' },
    high_hydration: { score: 6, note: 'High hydration — excellent unless taken excessively with food' },
  }
  return map[waterIntake] || map.moderate_hydration
}

function scoreQuantity(quantity) {
  const map = {
    small_portion: { score: 3, note: 'Small portion — light on digestion' },
    medium_portion: { score: 6, note: 'Medium portion — Ayurvedic ideal (⅓ stomach rule)' },
    large_portion: { score: 0, note: 'Large portion — watch for heaviness' },
    overeating: { score: -10, note: 'Overeating burdens agni — leave ¼ stomach empty' },
  }
  return map[quantity] || map.medium_portion
}

function scoreEnergy(energy) {
  const map = {
    very_low: { score: -4, note: 'Very low energy — nourish with warm, cooked foods' },
    low: { score: -2, note: 'Low vitality — consider protein and healthy fats' },
    balanced: { score: 5, note: 'Balanced energy — harmonious Ojas flow' },
    high: { score: 4, note: 'High energy — channel with grounding practices' },
    very_high: { score: 1, note: 'Very high energy — balance with calming foods if anxious' },
  }
  return map[energy] || map.balanced
}

function scoreStress(stress) {
  const map = {
    low: { score: 5, note: 'Low stress — parasympathetic digestion supported' },
    moderate: { score: 2, note: 'Moderate stress — mindful eating helps assimilation' },
    high: { score: -4, note: 'High stress impairs agni — try breathwork before meals' },
    very_high: { score: -7, note: 'Very high stress — eat in calm environment, avoid rushing' },
  }
  return map[stress] || map.moderate
}

function buildSuggestions({ foodResults, processed, digestion, dominant, profile, stress, energy }) {
  const tips = []
  const avoidFoods = foodResults.filter((f) => f.status === 'avoid')
  const suitFoods = foodResults.filter((f) => f.status === 'suitable')
  if (avoidFoods.length) {
    tips.push(`Replace ${avoidFoods.map((f) => f.name).join(', ')} with ${dominant}-friendly alternatives.`)
  }
  if (suitFoods.length) {
    tips.push(`Continue ${suitFoods.map((f) => f.name).join(', ')} — excellent for your constitution.`)
  }
  if (processed.length) {
    tips.push('Reduce processed foods; choose freshly cooked sattvic meals.')
  }
  if (digestion === 'bloated' || digestion === 'stomach_discomfort') {
    tips.push('Try cumin-coriander-fennel tea 30 minutes after eating.')
  }
  if (stress === 'high' || stress === 'very_high') {
    tips.push('Practice 5 deep belly breaths before your next meal to calm the nervous system.')
  }
  if (energy === 'very_low' || energy === 'low') {
    tips.push('Include warm soups, ghee, and dates to rebuild vitality.')
  }
  if (profile?.health_goals) {
    tips.push(`Personal focus: ${profile.health_goals}`)
  }
  if (!tips.length) tips.push('Maintain regular meal times and mindful eating.')
  return tips
}

export async function analyzeMealLog({
  foods,
  mealType,
  mealTime,
  mood,
  digestion,
  waterIntake,
  quantity,
  energyLevel,
  stressLevel,
  dosha,
  profile,
}) {
  const dominant = dosha.dominant_dosha
  const secondary = dosha.secondary_dosha

  const { matched, unmatched } = await matchFoodsFromDatabase(foods)
  const processed = detectProcessedFoods(foods)

  const foodResults = matched.map(({ token, food }) => {
    const cls = classifyFoodForDosha(food, dominant, secondary)
    return {
      name: food.food_name,
      token,
      status: cls.status,
      points: cls.score,
      reason: cls.reason,
      ayurvedic_nature: food.ayurvedic_nature,
      digestion_effect: food.digestion_effect,
    }
  })

  unmatched.forEach((token) => {
    foodResults.push({
      name: token,
      token,
      status: 'unknown',
      points: 1,
      reason: 'Not in database — logged for awareness',
      ayurvedic_nature: null,
      digestion_effect: null,
    })
  })

  const timing = scoreMealTiming(mealType, mealTime)
  const moodScore = scoreMood(mood)
  const digestionScore = scoreDigestion(digestion, profile?.digestion_quality)
  const hydrationScore = scoreHydration(waterIntake)
  const quantityScore = scoreQuantity(quantity)
  const energyScore = scoreEnergy(energyLevel)
  const stressScore = scoreStress(stressLevel)

  let processedPenalty = 0
  if (processed.length) processedPenalty = -8 * Math.min(processed.length, 3)

  const foodPoints = foodResults.reduce((sum, f) => sum + f.points, 0)
  const totalPoints =
    foodPoints +
    timing.score +
    moodScore.score +
    digestionScore.score +
    hydrationScore.score +
    quantityScore.score +
    energyScore.score +
    stressScore.score +
    processedPenalty

  const clampedPoints = Math.max(-30, Math.min(50, totalPoints))

  const suitableCount = foodResults.filter((f) => f.status === 'suitable').length
  const avoidCount = foodResults.filter((f) => f.status === 'avoid').length

  let compatibility = 'balanced'
  if (suitableCount > avoidCount && clampedPoints > 10) compatibility = 'highly_compatible'
  else if (avoidCount > suitableCount || clampedPoints < 0) compatibility = 'needs_attention'

  const summary =
    compatibility === 'highly_compatible'
      ? `Excellent ${dominant}-aligned meal! +${clampedPoints} wellness points.`
      : compatibility === 'needs_attention'
        ? `This meal may disturb your ${dominant} balance. ${clampedPoints} points — review suggestions.`
        : `Balanced meal with mixed signals. ${clampedPoints >= 0 ? '+' : ''}${clampedPoints} wellness points.`

  const ayurvedic_explanation = `For ${dominant}-${secondary}: ${foodResults
    .slice(0, 4)
    .map((f) => `${f.name} (${f.reason})`)
    .join('; ')}. ${timing.note}`

  const suggestions = buildSuggestions({
    foodResults,
    processed,
    digestion,
    dominant,
    profile,
    stress: stressLevel,
    energy: energyLevel,
  })

  const digestion_guidance = `${digestionScore.note} ${hydrationScore.note}`

  return {
    compatibility,
    points: clampedPoints,
    summary,
    detail: {
      food_results: foodResults,
      processed_detected: processed,
      timing,
      mood: moodScore,
      digestion: digestionScore,
      hydration: hydrationScore,
      quantity: quantityScore,
      energy: energyScore,
      stress: stressScore,
      processed_penalty: processedPenalty,
      ayurvedic_explanation,
      wellness_suggestions: suggestions,
      digestion_guidance,
      wellness_signals: {
        water_intake: waterIntake,
        quantity,
        mood_after_meal: mood,
        digestion_after_meal: digestion,
        energy_level: energyLevel,
        stress_level: stressLevel,
      },
    },
  }
}

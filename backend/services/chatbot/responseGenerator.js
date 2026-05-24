import { analyzeMessageFoods, searchMealsForDosha } from './foodAnalysisService.js'
import { askGemini } from './geminiService.js'

const INTENTS = {
  food: /\b(eat|food|curd|yogurt|banana|ginger|ghee|rice|fruit|vegetable|spice|drink|snack|breakfast|lunch|dinner|good for|bad for|can i|should i|avoid)\b/i,

  digestion:
    /\b(bloat|digest|agni|gas|heavy|stomach|constipation|acid|heartburn|sleepy after|sluggish after)\b/i,

  wellness:
    /\b(stress|anxiety|sleep|hydrat|water|energy|wellness|points|streak|calm|balance)\b/i,

  meal:
    /\b(suggest|recommend|meal plan|what should i eat|light dinner|recipe|kitchari)\b/i,

  lifestyle:
    /\b(yoga|meditat|routine|season|morning|evening|abhyanga|breath|pranayama|lifestyle)\b/i,

  greeting:
    /^(hi|hello|hey|namaste|good morning|good evening|good afternoon)\b/i,
}

const HEALTH_CONDITIONS = {
  blood_pressure: /\b(high blood pressure|bp|hypertension)\b/i,

  diabetes: /\b(diabetes|blood sugar|sugar)\b/i,

  acidity: /\b(acidity|acid reflux|heartburn)\b/i,

  constipation: /\b(constipation)\b/i,

  weight_loss: /\b(weight loss|lose weight)\b/i,

  weight_gain: /\b(weight gain|gain weight)\b/i,
}

function detectIntent(message) {
  for (const [intent, pattern] of Object.entries(INTENTS)) {
    if (pattern.test(message)) return intent
  }

  return 'general'
}

function detectHealthCondition(message) {
  for (const [condition, pattern] of Object.entries(HEALTH_CONDITIONS)) {
    if (pattern.test(message)) return condition
  }

  return null
}

const DOSHA_TIPS = {
  Vata: {
    hydration:
      'Sip warm water through the day; avoid ice-cold drinks.',

    digestion:
      'Favor warm, cooked foods and regular meal timings.',

    stress:
      'Gentle yoga and grounding routines help calm Vata.',

    sleep:
      'Warm milk and calm evenings support better sleep.',

    yoga:
      'Slow stretches and grounding poses are beneficial.',
  },

  Pitta: {
    hydration:
      'Drink cooling fluids like coconut water and room-temperature water.',

    digestion:
      'Avoid overly spicy, oily, and acidic meals.',

    stress:
      'Cooling breathwork and relaxing activities help balance Pitta.',

    sleep:
      'Sleep in a cool room and avoid late-night heavy meals.',

    yoga:
      'Forward folds and cooling yoga flows help.',
  },

  Kapha: {
    hydration:
      'Warm ginger water supports Kapha balance.',

    digestion:
      'Eat lighter, spicy, warm foods and avoid overeating.',

    stress:
      'Exercise and movement help reduce stagnation.',

    sleep:
      'Avoid daytime naps and wake early.',

    yoga:
      'Dynamic yoga and brisk walks are excellent.',
  },
}

function profileNote(context) {
  const { profile } = context

  if (!profile) return ''

  const parts = []

  if (
    profile.digestion_quality === 'poor' ||
    profile.digestion_quality === 'fair'
  ) {
    parts.push(
      'Your digestion profile suggests focusing on lighter cooked meals.'
    )
  }

  if (profile.allergies) {
    parts.push(`Remember your allergies: ${profile.allergies}.`)
  }

  if (
    profile.stress_level === 'high' ||
    profile.stress_level === 'very_high'
  ) {
    parts.push(
      'Stress can negatively affect digestion and wellness balance.'
    )
  }

  return parts.join(' ')
}

function proactiveInsights(context) {
  const insights = []

  const { logPatterns, wellness, dosha } = context

  if (wellness?.streak_days >= 3) {
    insights.push(
      `🔥 You're maintaining a ${wellness.streak_days}-day wellness streak!`
    )
  }

  if (logPatterns?.low_hydration_count >= 2) {
    insights.push(
      '💧 Your hydration appears low recently — warm fluids may help.'
    )
  }

  if (
    logPatterns?.bloated_count >= 2 ||
    logPatterns?.discomfort_count >= 2
  ) {
    insights.push(
      '🌿 Digestive discomfort detected recently — lighter meals may help.'
    )
  }

  if (
    logPatterns?.sluggish_count >= 2 &&
    dosha?.dominant_dosha === 'Kapha'
  ) {
    insights.push(
      '⚡ Kapha sluggishness detected — movement and lighter meals may help.'
    )
  }

  return insights
}

async function buildFoodResponse(message, context) {
  const { foods, dominant, secondary } =
    await analyzeMessageFoods(message, context)

  const note = profileNote(context)

  const condition = detectHealthCondition(message)

  if (condition === 'blood_pressure') {
    return `
For high blood pressure, Ayurveda generally recommends:

✓ Favor:
• Beetroot
• Garlic
• Pomegranate
• Warm cooked vegetables
• Leafy greens
• Low-salt meals

✗ Reduce:
• Excess salt
• Deep fried foods
• Processed snacks
• Excess caffeine
• Heavy oily meals

For your ${dominant}-${secondary} constitution:

${DOSHA_TIPS[dominant]?.digestion}

${note}

This is wellness guidance, not medical treatment advice.
`
  }

  if (condition === 'diabetes') {
    return `
For diabetes support in Ayurveda:

✓ Favor:
• Bitter gourd
• Fenugreek
• Cinnamon
• Whole grains
• Fiber-rich vegetables

✗ Reduce:
• Refined sugar
• Sugary drinks
• Excess sweets
• Heavy processed foods

For your ${dominant}-${secondary} constitution:

${DOSHA_TIPS[dominant]?.digestion}

${note}

This is wellness guidance, not medical treatment advice.
`
  }

  if (foods.length) {
    const lines = foods.map((food) => {
      const icon =
        food.verdict === 'suitable'
          ? '✓'
          : food.verdict === 'avoid'
          ? '✗'
          : '○'

      return `${icon} ${food.food_name}: ${food.summary}`
    })

    return `
For your ${dominant}-${secondary} constitution:

${lines.join('\n')}

${note}

This is wellness guidance, not medical advice.
`
  }

  const tips = DOSHA_TIPS[dominant] || DOSHA_TIPS.Vata

  return `
I couldn't identify a specific food from your question.

For ${dominant}, generally:
${tips.digestion}

${note}
`
}

function buildDigestionResponse(context) {
  const dominant =
    context?.dosha?.dominant_dosha || 'Vata'

  const tips = DOSHA_TIPS[dominant]

  return `
Digestive balance is very important in Ayurveda.

For ${dominant}:
${tips.digestion}

${profileNote(context)}

Persistent digestive issues should be discussed with a healthcare professional.
`
}

function buildWellnessResponse(message, context) {
  const dominant =
    context?.dosha?.dominant_dosha || 'Vata'

  const tips = DOSHA_TIPS[dominant]

  const wellness = context?.wellness

  if (/hydration|water/i.test(message)) {
    return `
Hydration guidance for ${dominant}:

${tips.hydration}
`
  }

  if (/stress|anxiety|calm/i.test(message)) {
    return `
Stress support for ${dominant}:

${tips.stress}
`
  }

  if (/sleep/i.test(message)) {
    return `
Sleep recommendations for ${dominant}:

${tips.sleep}
`
  }

  if (/point|streak|wellness/i.test(message)) {
    return `
You currently have:
• ${wellness?.total_points || 0} wellness points
• ${wellness?.streak_days || 0} day streak
• Level: ${wellness?.wellness_level || 'Seedling'}
`
  }

  return `
General wellness guidance for ${dominant}:

${tips.hydration}

${tips.stress}
`
}

async function buildMealResponse(message, context) {
  const dominant =
    context?.dosha?.dominant_dosha || 'Vata'

  let mealType = null

  if (/breakfast/i.test(message)) mealType = 'breakfast'
  else if (/lunch/i.test(message)) mealType = 'lunch'
  else if (/dinner/i.test(message)) mealType = 'dinner'
  else if (/snack/i.test(message)) mealType = 'snack'

  const meals = await searchMealsForDosha(
    dominant,
    mealType
  )

  if (meals.length) {
    const picks = meals
      .slice(0, 3)
      .map(
        (meal) =>
          `• ${meal.meal_name} — ${meal.benefits}`
      )
      .join('\n')

    return `
Recommended ${mealType || 'meal'} ideas for ${dominant}:

${picks}

${profileNote(context)}
`
  }

  return `
Complete your dosha quiz and generate your meal plan for personalized recommendations.
`
}

function buildLifestyleResponse(context) {
  const dominant =
    context?.dosha?.dominant_dosha || 'Vata'

  const tips = DOSHA_TIPS[dominant]

  return `
Lifestyle guidance for ${dominant}:

Yoga:
${tips.yoga}

Stress:
${tips.stress}

Sleep:
${tips.sleep}
`
}

function buildGreetingResponse(context) {
  const name =
    context?.user?.name?.split(' ')[0] || 'friend'

  const dominant =
    context?.dosha?.dominant_dosha

  let text = `Namaste ${name} 🌿`

  if (dominant) {
    text += ` I’ll guide you according to your ${dominant} constitution.`
  } else {
    text += ` Complete your dosha quiz for personalized wellness guidance.`
  }

  return text
}

function buildGeneralResponse(context) {
  const dominant =
    context?.dosha?.dominant_dosha || 'Ayurvedic'

  return `
I'm your ${dominant}-aware wellness assistant.

You can ask:
• Foods for my dosha
• Digestion support
• Meal recommendations
• Sleep and stress tips
• Hydration guidance

${profileNote(context)}
`
}

export async function generateResponse(message, context) {
  const intent = detectIntent(message.trim())

  let draft

  switch (intent) {
    case 'food':
      draft = await buildFoodResponse(message, context)
      break

    case 'digestion':
      draft = buildDigestionResponse(context)
      break

    case 'wellness':
      draft = buildWellnessResponse(message, context)
      break

    case 'meal':
      draft = await buildMealResponse(message, context)
      break

    case 'lifestyle':
      draft = buildLifestyleResponse(context)
      break

    case 'greeting':
      draft = buildGreetingResponse(context)
      break

    default:
      draft = buildGeneralResponse(context)
  }

  const insights = proactiveInsights(context)

  const aiReply = await askGemini(
    `
  You are Nutriveda AI, an Ayurvedic wellness assistant.
  
  User Dosha:
  ${context?.dosha?.dominant_dosha || 'Unknown'}
  
  User Message:
  ${message}
  
  Draft Ayurvedic Response:
  ${draft}
  
  Improve the response naturally while keeping Ayurvedic guidance accurate, concise, and supportive.
  `
  )
  
  return {
    response: aiReply || draft,
    intent,
    insights,
    suggested_questions: getSuggestedQuestions(context),
  }
}
export function getSuggestedQuestions(context) {
  const dominant =
    context?.dosha?.dominant_dosha || 'Vata'

  const base = [
    `Best breakfast for ${dominant}?`,
    `How can I improve digestion?`,
    `Ayurvedic hydration tips for ${dominant}`,
    `Suggest a light dinner`,
    `Foods to avoid for my dosha?`,
  ]

  if (context?.logPatterns?.bloated_count >= 1) {
    base.unshift(
      'Why do I feel bloated after meals?'
    )
  }

  if (
    context?.logPatterns?.low_hydration_count >= 1
  ) {
    base.unshift(
      'How much water should I drink?'
    )
  }

  return [...new Set(base)].slice(0, 6)
}
const SAFETY_RULES = `
You are Nutriveda's Ayurvedic wellness companion — warm, intelligent, and personalized.
- Never diagnose diseases or prescribe medication.
- Never claim to cure conditions.
- Recommend consulting a qualified practitioner for serious or persistent symptoms.
- Stay within nutrition, lifestyle, digestion, and wellness guidance.
- Reference the user's dosha and profile when available.
- Explain WHY using Ayurvedic principles (qualities, tastes, agni, dosha balance).
- Be concise: 2–4 short paragraphs max unless listing foods.
`

export function buildSystemPrompt(context) {
  const { user, profile, dosha, mealPlan, logPatterns, wellness } = context
  const dominant = dosha?.dominant_dosha || 'unknown'
  const secondary = dosha?.secondary_dosha || 'unknown'
  const dist = dosha?.percentage_distribution || {}

  let profileBlock = 'Profile: not completed.'
  if (profile) {
    profileBlock = `Profile:
- Age ${profile.age || '—'}, ${profile.gender || '—'}, activity: ${profile.activity_level || '—'}
- Food preference: ${profile.food_preference || '—'}, allergies: ${profile.allergies || 'none'}
- Digestion: ${profile.digestion_quality || '—'}, stress: ${profile.stress_level || '—'}, energy: ${profile.energy_level || '—'}
- Sleep: ${profile.sleep_hours || '—'}h, water goal: ${profile.water_intake_liters || '—'}L
- Health goals: ${profile.health_goals || 'general wellness'}`
  }

  let doshaBlock = 'Dosha: quiz not completed.'
  if (dosha) {
    doshaBlock = `Dosha: ${dominant} dominant (${dist[dominant.toLowerCase()] || '—'}%), secondary ${secondary}.
Percentages — Vata ${dist.vata || 0}%, Pitta ${dist.pitta || 0}%, Kapha ${dist.kapha || 0}%`
  }

  let planBlock = ''
  if (mealPlan) {
    planBlock = `Latest meal plan (${mealPlan.dosha_type}):
Prefer: ${mealPlan.foods_to_prefer?.slice(0, 200)}
Avoid: ${mealPlan.foods_to_avoid?.slice(0, 200)}`
  }

  let logsBlock = 'Meal logs: none yet.'
  if (logPatterns.has_logs) {
    logsBlock = `Recent meal log patterns:
- Sluggish/sleepy moods: ${logPatterns.sluggish_count}
- Bloating: ${logPatterns.bloated_count}, stomach discomfort: ${logPatterns.discomfort_count}
- Low hydration logs: ${logPatterns.low_hydration_count}
- Avg wellness points per log: ${logPatterns.avg_points}
- Recent foods: ${logPatterns.recent_foods || '—'}`
  }

  return `${SAFETY_RULES}

User: ${user?.name || 'Guest'}

${doshaBlock}

${profileBlock}

${planBlock}

${logsBlock}

Wellness: ${wellness?.total_points || 0} points, ${wellness?.streak_days || 0}-day streak, level ${wellness?.wellness_level || 'Seedling'}.
`
}

export function buildEnhancementPrompt(context, userMessage, draftResponse) {
  return `${buildSystemPrompt(context)}

Draft answer (improve warmth and clarity, keep facts, do not add medical claims):
"""
${draftResponse}
"""

User question: ${userMessage}

Return only the improved reply text.`
}

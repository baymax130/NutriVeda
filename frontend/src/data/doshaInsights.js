import { doshas } from './doshaInfo'

export const doshaInsights = {
  Vata: {
    summary:
      'You lead with air and space — creative, quick, and adaptable. Balance comes from warmth, routine, and grounding practices.',
    characteristics: [
      'Creative and imaginative',
      'Quick learner, variable energy',
      'Light, dry constitution',
      'Sensitive to cold and wind',
      'Enthusiastic but prone to overwhelm',
    ],
    foodSuggestions: [
      'Warm, cooked meals with healthy fats (ghee, olive oil)',
      'Root vegetables, soups, and stews',
      'Sweet, sour, and salty tastes in moderation',
      'Avoid raw salads, cold drinks, and dry snacks',
      'Regular meal times — don’t skip meals',
    ],
    imbalanceRisks: [
      'Anxiety and racing thoughts',
      'Dry skin, hair, and digestion',
      'Insomnia or light sleep',
      'Joint stiffness and bloating',
      'Scattered focus and burnout',
    ],
    wellnessTips: [
      'Keep a consistent daily routine',
      'Practice gentle yoga and oil massage (abhyanga)',
      'Prioritize warmth — food, clothing, environment',
      'Ground with meditation and slow breathing',
      'Wind down early; limit screen time before bed',
    ],
  },
  Pitta: {
    summary:
      'Fire and water define your nature — sharp, driven, and transformative. Cool down with moderation, calm, and cooling foods.',
    characteristics: [
      'Focused and goal-oriented',
      'Strong digestion and appetite',
      'Warm body temperature',
      'Natural leadership qualities',
      'Passionate and articulate',
    ],
    foodSuggestions: [
      'Cooling foods: cucumber, coconut, leafy greens',
      'Sweet, bitter, and astringent tastes',
      'Moderate portions; avoid overeating',
      'Limit spicy, fried, and acidic foods',
      'Stay hydrated with room-temperature water',
    ],
    imbalanceRisks: [
      'Irritability and impatience',
      'Acidity, heartburn, inflammation',
      'Skin rashes and sensitivity',
      'Perfectionism and burnout',
      'Overheating in summer',
    ],
    wellnessTips: [
      'Schedule downtime and creative play',
      'Practice cooling breathwork (sitali)',
      'Exercise in cooler hours; avoid midday sun',
      'Cultivate patience and compassion',
      'Spend time in nature near water',
    ],
  },
  Kapha: {
    summary:
      'Earth and water ground you — steady, nurturing, and resilient. Lighten up with movement, variety, and stimulating foods.',
    characteristics: [
      'Calm and emotionally steady',
      'Strong endurance and loyalty',
      'Thick hair and smooth skin',
      'Slow, steady metabolism',
      'Natural peacemaker',
    ],
    foodSuggestions: [
      'Light, warm, and spicy foods',
      'Legumes, ginger, turmeric, honey',
      'Bitter greens and astringent vegetables',
      'Avoid heavy dairy, fried food, excess sugar',
      'Largest meal at lunch; light dinner',
    ],
    imbalanceRisks: [
      'Lethargy and weight gain',
      'Congestion and sluggish digestion',
      'Attachment and resistance to change',
      'Low motivation in damp weather',
      'Emotional eating patterns',
    ],
    wellnessTips: [
      'Move daily — brisk walks, dynamic yoga',
      'Wake early; avoid oversleeping',
      'Try new experiences to stay engaged',
      'Dry brushing and invigorating massage',
      'Keep spaces clutter-free and bright',
    ],
  },
}

export function getDoshaMeta(name) {
  const id = name?.toLowerCase()
  const base = doshas.find((d) => d.id === id) || doshas[0]
  const insights = doshaInsights[name] || doshaInsights.Vata
  return { ...base, ...insights }
}

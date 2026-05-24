/** 15-question dosha quiz — weighted scoring (server source of truth) */
export const doshaQuestions = [
  {
    id: 1,
    text: 'How would you describe your body frame?',
    options: [
      { label: 'Thin, light, difficulty gaining weight', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Medium build, muscular when active', weights: { vata: 0, pitta: 3, kapha: 1 } },
      { label: 'Broad, sturdy, gains weight easily', weights: { vata: 0, pitta: 1, kapha: 3 } },
      { label: 'Variable — changes with seasons', weights: { vata: 2, pitta: 1, kapha: 1 } },
    ],
  },
  {
    id: 2,
    text: 'Your skin tends to be:',
    options: [
      { label: 'Dry, cool, or rough', weights: { vata: 3, pitta: 0, kapha: 0 } },
      { label: 'Warm, oily, or sensitive', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Smooth, thick, or moist', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Combination depending on season', weights: { vata: 1, pitta: 2, kapha: 1 } },
    ],
  },
  {
    id: 3,
    text: 'Your typical energy pattern is:',
    options: [
      { label: 'Bursts of energy, then fatigue', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Steady, intense, goal-driven', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Slow to start, long-lasting stamina', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Moderate and fairly consistent', weights: { vata: 1, pitta: 1, kapha: 2 } },
    ],
  },
  {
    id: 4,
    text: 'Your appetite is usually:',
    options: [
      { label: 'Irregular — sometimes forget to eat', weights: { vata: 3, pitta: 0, kapha: 0 } },
      { label: 'Strong — get irritable if meals are late', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Steady — can skip meals without issue', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Depends on stress or schedule', weights: { vata: 2, pitta: 2, kapha: 0 } },
    ],
  },
  {
    id: 5,
    text: 'Under stress, you tend to:',
    options: [
      { label: 'Worry, overthink, or feel anxious', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Become irritable, critical, or impatient', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Withdraw, comfort eat, or shut down', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Push through and stay productive', weights: { vata: 0, pitta: 2, kapha: 1 } },
    ],
  },
  {
    id: 6,
    text: 'Your sleep pattern is best described as:',
    options: [
      { label: 'Light, interrupted, or hard to fall asleep', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Moderate — need 7–8 hours to feel rested', weights: { vata: 1, pitta: 2, kapha: 1 } },
      { label: 'Deep, long, hard to wake up', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Short but refreshing when routine is set', weights: { vata: 1, pitta: 3, kapha: 0 } },
    ],
  },
  {
    id: 7,
    text: 'Your digestion is usually:',
    options: [
      { label: 'Irregular — gas, bloating, variable', weights: { vata: 3, pitta: 0, kapha: 1 } },
      { label: 'Strong — hunger, acidity if delayed', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Slow — heavy feeling after meals', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Sensitive to wrong foods or stress', weights: { vata: 2, pitta: 2, kapha: 0 } },
    ],
  },
  {
    id: 8,
    text: 'Your personality is most often:',
    options: [
      { label: 'Creative, enthusiastic, quick-minded', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Focused, ambitious, persuasive', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Calm, loyal, patient, nurturing', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Adaptable — blend of traits', weights: { vata: 1, pitta: 1, kapha: 2 } },
    ],
  },
  {
    id: 9,
    text: 'Your speech and communication style:',
    options: [
      { label: 'Fast, talkative, many ideas at once', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Sharp, precise, persuasive', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Slow, thoughtful, measured', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Warm and steady', weights: { vata: 1, pitta: 0, kapha: 2 } },
    ],
  },
  {
    id: 10,
    text: 'In climate, you feel most comfortable when:',
    options: [
      { label: 'Warm and humid', weights: { vata: 3, pitta: 0, kapha: 0 } },
      { label: 'Cool and fresh', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Dry and warm', weights: { vata: 1, pitta: 2, kapha: 0 } },
      { label: 'Any stable, moderate climate', weights: { vata: 1, pitta: 1, kapha: 2 } },
    ],
  },
  {
    id: 11,
    text: 'Your memory and learning style:',
    options: [
      { label: 'Quick to learn, quick to forget', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Sharp focus, strong retention when interested', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Slow to learn, excellent long-term memory', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Visual and experiential learner', weights: { vata: 2, pitta: 1, kapha: 1 } },
    ],
  },
  {
    id: 12,
    text: 'Your exercise preference:',
    options: [
      { label: 'Light — yoga, walking, dance', weights: { vata: 2, pitta: 0, kapha: 1 } },
      { label: 'Intense — sports, HIIT, competition', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Steady — swimming, hiking, team sports', weights: { vata: 0, pitta: 1, kapha: 3 } },
      { label: 'Varied — depends on mood', weights: { vata: 3, pitta: 1, kapha: 0 } },
    ],
  },
  {
    id: 13,
    text: 'Your hair is typically:',
    options: [
      { label: 'Dry, thin, or frizzy', weights: { vata: 3, pitta: 0, kapha: 0 } },
      { label: 'Fine, straight, early graying', weights: { vata: 1, pitta: 2, kapha: 0 } },
      { label: 'Thick, oily, wavy, lustrous', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Normal with seasonal changes', weights: { vata: 2, pitta: 1, kapha: 1 } },
    ],
  },
  {
    id: 14,
    text: 'When making decisions, you:',
    options: [
      { label: 'Decide quickly, may change mind', weights: { vata: 3, pitta: 0, kapha: 0 } },
      { label: 'Analyze logically, decide firmly', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Take time, prefer stability', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Seek others’ input first', weights: { vata: 1, pitta: 0, kapha: 2 } },
    ],
  },
  {
    id: 15,
    text: 'Overall, which resonates most with your nature?',
    options: [
      { label: 'Movement, change, creativity', weights: { vata: 3, pitta: 1, kapha: 0 } },
      { label: 'Passion, transformation, leadership', weights: { vata: 0, pitta: 3, kapha: 0 } },
      { label: 'Stability, nourishment, grounding', weights: { vata: 0, pitta: 0, kapha: 3 } },
      { label: 'Balance of all three energies', weights: { vata: 1, pitta: 1, kapha: 1 } },
    ],
  },
]

export function getPublicQuestions() {
  return doshaQuestions.map((q) => ({
    id: q.id,
    text: q.text,
    options: q.options.map((o) => ({ label: o.label })),
  }))
}

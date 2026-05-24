import { doshaQuestions } from '../data/doshaQuestions.js'
import { AppError } from './AppError.js'

const DOSHA_NAMES = ['Vata', 'Pitta', 'Kapha']

export function calculateDoshaFromAnswers(answers) {
  if (!Array.isArray(answers) || answers.length !== doshaQuestions.length) {
    throw new AppError(`Submit exactly ${doshaQuestions.length} answers`, 400)
  }

  let vata = 0
  let pitta = 0
  let kapha = 0

  answers.forEach((answerIndex, qIndex) => {
    const question = doshaQuestions[qIndex]
    const idx = Number(answerIndex)

    if (!Number.isInteger(idx) || idx < 0 || idx >= question.options.length) {
      throw new AppError(`Invalid answer for question ${qIndex + 1}`, 400)
    }

    const weights = question.options[idx].weights
    vata += weights.vata
    pitta += weights.pitta
    kapha += weights.kapha
  })

  const total = vata + pitta + kapha || 1

  const scores = [
    { name: 'Vata', score: vata },
    { name: 'Pitta', score: pitta },
    { name: 'Kapha', score: kapha },
  ].sort((a, b) => b.score - a.score)

  const dominant_dosha = scores[0].name
  const secondary_dosha = scores[1].score > 0 ? scores[1].name : scores[2].name

  const percentage_distribution = {
    vata: Math.round((vata / total) * 100),
    pitta: Math.round((pitta / total) * 100),
    kapha: Math.round((kapha / total) * 100),
  }

  // Normalize percentages to sum 100
  const sum = percentage_distribution.vata + percentage_distribution.pitta + percentage_distribution.kapha
  if (sum !== 100) {
    const diff = 100 - sum
    const key = dominant_dosha.toLowerCase()
    percentage_distribution[key] += diff
  }

  return {
    vata_score: vata,
    pitta_score: pitta,
    kapha_score: kapha,
    dominant_dosha,
    secondary_dosha,
    percentage_distribution,
  }
}

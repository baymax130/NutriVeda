import { DoshaResult } from '../models/DoshaResult.js'
import { User } from '../models/User.js'
import { getPublicQuestions } from '../data/doshaQuestions.js'
import { calculateDoshaFromAnswers } from '../utils/doshaScoring.js'
import { AppError } from '../utils/AppError.js'

function formatLatestPayload(result) {
  return {
    dominant_dosha: result.dominant_dosha,
    secondary_dosha: result.secondary_dosha,
    vata_score: result.vata_score,
    pitta_score: result.pitta_score,
    kapha_score: result.kapha_score,
    percentage_distribution: result.percentage_distribution,
    created_at: result.created_at,
  }
}

export const doshaService = {
  getQuestions() {
    return getPublicQuestions()
  },

  async getResult(userId) {
    const result = await DoshaResult.findLatestByUserId(userId)
    if (!result) throw new AppError('No dosha result found', 404)
    return result
  },

  async getLatest(userId) {
    const result = await DoshaResult.findLatestByUserId(userId)
    if (!result) throw new AppError('No dosha analysis found. Complete the dosha quiz first.', 404)
    return formatLatestPayload(result)
  },

  async submitQuiz(userId, answers) {
    const calculated = calculateDoshaFromAnswers(answers)

    await DoshaResult.deleteByUserId(userId)
    const saved = await DoshaResult.create(userId, calculated)
    await User.updateDosha(userId, calculated.dominant_dosha)
    await User.setDoshaQuizCompleted(userId, true)

    return saved
  },

  async retakeQuiz(userId) {
    await DoshaResult.deleteByUserId(userId)
    await User.updateDosha(userId, null)
    await User.setDoshaQuizCompleted(userId, false)
    return { message: 'Previous result cleared. You can retake the quiz.' }
  },
}

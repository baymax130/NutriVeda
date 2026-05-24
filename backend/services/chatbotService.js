import { ChatHistory } from '../models/ChatHistory.js'
import {buildUserWellnessContext, getTimeGreeting,} from './chatbot/contextBuilder.js'
import { generateResponse, getSuggestedQuestions } from './chatbot/responseGenerator.js'
import { AppError } from '../utils/AppError.js'

export const chatbotService = {
  async getInit(userId) {
    const context = await buildUserWellnessContext(userId)
    const name = context.user?.name?.split(' ')[0] || 'friend'
    const greeting = `${getTimeGreeting()}, ${name} 🌿 I'm your Nutriveda Ayurvedic wellness companion.${
      context.dosha
        ? ` I know your **${context.dosha.dominant_dosha}** constitution and I'm here to guide your nutrition and wellness journey.`
        : ' Complete your dosha quiz so I can personalize every answer.'
    }`

    const history = await ChatHistory.getRecent(userId, 40)
    const messages = history.flatMap((h) => [
      { role: 'user', content: h.user_message, id: `u-${h.id}` },
      { role: 'assistant', content: h.bot_response, id: `b-${h.id}`, intent: h.intent },
    ])

    const insights = []
    if (context.wellness?.streak_days >= 3) {
      insights.push({ type: 'streak', text: `${context.wellness.streak_days}-day wellness streak — keep going! 🔥` })
    }
    if (context.logPatterns?.low_hydration_count >= 2) {
      insights.push({ type: 'hydration', text: 'Hydration looks low in recent logs — warm herbal tea helps 💧' })
    }
    if (context.logPatterns?.bloated_count >= 2) {
      insights.push({ type: 'digestion', text: 'Digestive heaviness noted — lighter cooked meals may help 🌿' })
    }

    return {
      greeting,
      messages,
      suggested_questions: getSuggestedQuestions(context),
      insights,
      has_dosha: context.hasDosha,
    }
  },

  async sendMessage(userId, message) {
    const text = message?.trim()
    if (!text || text.length < 2) throw new AppError('Message is required', 400)
    if (text.length > 2000) throw new AppError('Message too long (max 2000 characters)', 400)

    const context = await buildUserWellnessContext(userId)
    const { response, intent, insights, suggested_questions } = await generateResponse(text, context)

    const saved = await ChatHistory.create(userId, {
      user_message: text,
      bot_response: response,
      intent,
      context_snapshot: {
        dosha: context.dosha?.dominant_dosha,
        streak: context.wellness?.streak_days,
      },
    })

    return {
      reply: response,
      intent,
      insights,
      suggested_questions,
      message_id: saved.id,
    }
  },

  async getHistory(userId, limit = 40) {
    const rows = await ChatHistory.getRecent(userId, limit)
    return rows.map((h) => ({
      id: h.id,
      user_message: h.user_message,
      bot_response: h.bot_response,
      intent: h.intent,
      created_at: h.created_at,
    }))
  },
}

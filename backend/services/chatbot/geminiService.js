import dotenv from 'dotenv'
import OpenAI from 'openai'

dotenv.config()

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: 'https://api.groq.com/openai/v1',
})

export async function askGemini(prompt) {
  try {
    console.log(
      'Groq Key Loaded:',
      !!process.env.GROQ_API_KEY
    )

    const response =
      await client.chat.completions.create({
        model: 'meta-llama/llama-4-scout-17b-16e-instruct',

        messages: [
          {
            role: 'system',
            content: `
You are Nutriveda AI, an Ayurvedic wellness assistant.

Rules:
- Give Ayurvedic wellness guidance
- Be concise and supportive
- Never diagnose diseases
- Recommend doctor consultation for serious issues
- Keep responses practical and natural
            `,
          },

          {
            role: 'user',
            content: prompt,
          },
        ],

        temperature: 0.7,
        max_tokens: 400,
      })

    return (
      response?.choices?.[0]?.message
        ?.content ||
      'Unable to generate AI response.'
    )
  } catch (error) {
    console.error(
      'Groq AI Error:',
      error.message
    )

    return 'AYUR AI is temporarily unavailable. Please try again.'
  }
}
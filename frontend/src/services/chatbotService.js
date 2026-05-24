import api from '@/services/api'

export const chatbotService = {
  init: () => api.get('/chatbot/init'),
  sendMessage: (message) => api.post('/chatbot/message', { message }),
  getHistory: (limit = 40) => api.get('/chatbot/history', { params: { limit } }),
}

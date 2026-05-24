import api from '@/services/api'

export const doshaService = {
  getQuestions: () => api.get('/dosha/questions'),
  getResult: () => api.get('/dosha/result'),
  getLatest: () => api.get('/dosha/latest'),
  submitQuiz: (answers) => api.post('/dosha/submit', { answers }),
  retakeQuiz: () => api.delete('/dosha/result'),
}

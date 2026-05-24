import { Food } from '../models/Food.js'

export const foodService = {
  async search(query) {
    if (!query || query.trim().length < 1) {
      return []
    }

    const foods = await Food.search(query.trim(), 40)
    return foods
  },

  async listPopular(limit = 20) {
    return Food.findAll(limit)
  },
}
/**
 * Meal plan generation facade — delegates to MySQL-driven recommendation engine.
 */
export { buildPersonalizedPlan as generateMealPlan } from './recommendationEngine.js'

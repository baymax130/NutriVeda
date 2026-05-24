USE nutriveda;

-- Migrate legacy values before altering ENUMs
UPDATE meal_logs SET quantity = 'small_portion' WHERE quantity = 'light';
UPDATE meal_logs SET quantity = 'medium_portion' WHERE quantity = 'moderate';
UPDATE meal_logs SET quantity = 'large_portion' WHERE quantity = 'heavy';

UPDATE meal_logs SET water_intake = 'low_hydration' WHERE water_intake = 'low';
UPDATE meal_logs SET water_intake = 'moderate_hydration' WHERE water_intake = 'moderate';
UPDATE meal_logs SET water_intake = 'optimal_hydration' WHERE water_intake = 'good';
UPDATE meal_logs SET water_intake = 'high_hydration' WHERE water_intake = 'excellent';

UPDATE meal_logs SET mood_after_meal = 'irritated' WHERE mood_after_meal = 'irritable';
UPDATE meal_logs SET mood_after_meal = 'satisfied' WHERE mood_after_meal = 'calm';

UPDATE meal_logs SET digestion_after_meal = 'very_comfortable' WHERE digestion_after_meal = 'excellent';
UPDATE meal_logs SET digestion_after_meal = 'comfortable' WHERE digestion_after_meal = 'good';
UPDATE meal_logs SET digestion_after_meal = 'bloated' WHERE digestion_after_meal = 'fair';
UPDATE meal_logs SET digestion_after_meal = 'stomach_discomfort' WHERE digestion_after_meal IN ('poor', 'heavy');

ALTER TABLE meal_logs
  MODIFY quantity ENUM('small_portion', 'medium_portion', 'large_portion', 'overeating') NOT NULL DEFAULT 'medium_portion',
  MODIFY mood_after_meal ENUM('energetic', 'satisfied', 'sleepy', 'sluggish', 'irritated') NOT NULL,
  MODIFY digestion_after_meal ENUM('very_comfortable', 'comfortable', 'bloated', 'stomach_discomfort') NOT NULL,
  MODIFY water_intake ENUM('low_hydration', 'moderate_hydration', 'optimal_hydration', 'high_hydration') NOT NULL DEFAULT 'moderate_hydration';

ALTER TABLE meal_logs
  ADD COLUMN energy_level ENUM('very_low', 'low', 'balanced', 'high', 'very_high') NOT NULL DEFAULT 'balanced' AFTER water_intake,
  ADD COLUMN stress_level ENUM('low', 'moderate', 'high', 'very_high') NOT NULL DEFAULT 'moderate' AFTER energy_level;

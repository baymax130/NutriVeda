USE nutriveda;

CREATE TABLE IF NOT EXISTS meal_logs (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  meal_type ENUM('breakfast', 'lunch', 'dinner', 'snack') NOT NULL,
  foods TEXT NOT NULL,
  quantity ENUM('small_portion', 'medium_portion', 'large_portion', 'overeating') NOT NULL DEFAULT 'medium_portion',
  meal_time DATETIME NOT NULL,
  mood_after_meal ENUM('energetic', 'satisfied', 'sleepy', 'sluggish', 'irritated') NOT NULL,
  digestion_after_meal ENUM('very_comfortable', 'comfortable', 'bloated', 'stomach_discomfort') NOT NULL,
  water_intake ENUM('low_hydration', 'moderate_hydration', 'optimal_hydration', 'high_hydration') NOT NULL DEFAULT 'moderate_hydration',
  energy_level ENUM('very_low', 'low', 'balanced', 'high', 'very_high') NOT NULL DEFAULT 'balanced',
  stress_level ENUM('low', 'moderate', 'high', 'very_high') NOT NULL DEFAULT 'moderate',
  points_earned INT NOT NULL DEFAULT 0,
  analysis_summary TEXT NOT NULL,
  analysis_detail JSON DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_meal_logs_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_meal_logs_user (user_id),
  INDEX idx_meal_logs_created (created_at),
  INDEX idx_meal_logs_user_date (user_id, created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS wellness_points (
  user_id INT UNSIGNED PRIMARY KEY,
  total_points INT NOT NULL DEFAULT 0,
  streak_days INT UNSIGNED NOT NULL DEFAULT 0,
  last_log_date DATE DEFAULT NULL,
  wellness_level VARCHAR(40) NOT NULL DEFAULT 'Seedling',
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_wellness_points_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

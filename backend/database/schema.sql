CREATE DATABASE IF NOT EXISTS nutriveda
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE nutriveda;

CREATE TABLE IF NOT EXISTS users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  dosha VARCHAR(50) DEFAULT NULL,
  profile_completed TINYINT(1) NOT NULL DEFAULT 0,
  dosha_quiz_completed TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS profiles (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL UNIQUE,
  age INT UNSIGNED DEFAULT NULL,
  gender VARCHAR(30) DEFAULT NULL,
  height_cm DECIMAL(5, 2) DEFAULT NULL,
  weight_kg DECIMAL(5, 2) DEFAULT NULL,
  activity_level VARCHAR(50) DEFAULT NULL,
  work_lifestyle VARCHAR(50) DEFAULT NULL,
  sleep_hours DECIMAL(3, 1) DEFAULT NULL,
  water_intake_liters DECIMAL(4, 2) DEFAULT NULL,
  food_preference VARCHAR(30) DEFAULT NULL,
  allergies TEXT DEFAULT NULL,
  favorite_foods TEXT DEFAULT NULL,
  disliked_foods TEXT DEFAULT NULL,
  digestion_quality VARCHAR(30) DEFAULT NULL,
  stress_level VARCHAR(30) DEFAULT NULL,
  energy_level VARCHAR(30) DEFAULT NULL,
  health_goals TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_profiles_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_profiles_user_id (user_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS dosha_results (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  vata_score INT UNSIGNED NOT NULL DEFAULT 0,
  pitta_score INT UNSIGNED NOT NULL DEFAULT 0,
  kapha_score INT UNSIGNED NOT NULL DEFAULT 0,
  dominant_dosha VARCHAR(20) NOT NULL,
  secondary_dosha VARCHAR(20) NOT NULL,
  percentage_distribution JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_dosha_results_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_dosha_results_user_id (user_id),
  INDEX idx_dosha_results_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS meal_plans (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  dosha_type VARCHAR(50) NOT NULL,
  breakfast JSON NOT NULL,
  lunch JSON NOT NULL,
  dinner JSON NOT NULL,
  snacks JSON NOT NULL,
  hydration TEXT NOT NULL,
  foods_to_avoid TEXT NOT NULL,
  foods_to_prefer TEXT NOT NULL,
  wellness_tip TEXT NOT NULL,
  lifestyle_suggestions TEXT NOT NULL,
  ayurvedic_reasoning TEXT DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_meal_plans_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_meal_plans_user_id (user_id),
  INDEX idx_meal_plans_created (created_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS meals (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  meal_name VARCHAR(150) NOT NULL,
  meal_type ENUM('breakfast', 'lunch', 'dinner', 'snack', 'beverage') NOT NULL,
  suitable_for VARCHAR(100) NOT NULL,
  avoid_for VARCHAR(100) DEFAULT NULL,
  ingredients TEXT NOT NULL,
  calories INT UNSIGNED DEFAULT NULL,
  ayurvedic_nature VARCHAR(120) NOT NULL,
  benefits TEXT NOT NULL,
  preparation_type ENUM('raw', 'cooked', 'steamed', 'baked', 'fermented') NOT NULL DEFAULT 'cooked',
  season_recommended VARCHAR(80) DEFAULT 'all',
  is_vegetarian TINYINT(1) NOT NULL DEFAULT 1,
  is_vegan TINYINT(1) NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_meals_type (meal_type),
  INDEX idx_meals_suitable (suitable_for(50))
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS food_database (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  food_name VARCHAR(120) NOT NULL UNIQUE,
  suitable_for VARCHAR(100) NOT NULL,
  avoid_for VARCHAR(100) DEFAULT NULL,
  benefits TEXT NOT NULL,
  ayurvedic_nature VARCHAR(120) NOT NULL,
  digestion_effect VARCHAR(80) NOT NULL,
  calories INT UNSIGNED DEFAULT NULL,
  category VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_food_name (food_name),
  INDEX idx_food_category (category),
  INDEX idx_food_suitable (suitable_for(50))
) ENGINE=InnoDB;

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
  INDEX idx_meal_logs_created (created_at)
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

CREATE TABLE IF NOT EXISTS chatbot_history (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  user_message TEXT NOT NULL,
  bot_response TEXT NOT NULL,
  intent VARCHAR(50) DEFAULT NULL,
  context_snapshot JSON DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_chatbot_history_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_chatbot_user (user_id),
  INDEX idx_chatbot_created (created_at)
) ENGINE=InnoDB;

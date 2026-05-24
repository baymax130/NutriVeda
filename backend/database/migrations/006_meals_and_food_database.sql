USE nutriveda;

CREATE TABLE IF NOT EXISTS meals (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  meal_name VARCHAR(150) NOT NULL,
  meal_type ENUM('breakfast', 'lunch', 'dinner', 'snack', 'beverage') NOT NULL,
  suitable_for VARCHAR(100) NOT NULL COMMENT 'Comma-separated: Vata,Pitta,Kapha',
  avoid_for VARCHAR(100) DEFAULT NULL COMMENT 'Doshas that should limit this meal',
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

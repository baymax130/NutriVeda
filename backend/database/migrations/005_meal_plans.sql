USE nutriveda;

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

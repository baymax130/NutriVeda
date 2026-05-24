USE nutriveda;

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

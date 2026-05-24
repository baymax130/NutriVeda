USE nutriveda;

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

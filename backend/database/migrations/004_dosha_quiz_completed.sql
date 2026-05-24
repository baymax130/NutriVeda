USE nutriveda;

ALTER TABLE users
  ADD COLUMN dosha_quiz_completed TINYINT(1) NOT NULL DEFAULT 0;

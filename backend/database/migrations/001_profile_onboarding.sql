-- Run if users table already exists without onboarding columns
USE nutriveda;

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS age INT UNSIGNED DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS wellness_goal VARCHAR(100) DEFAULT NULL,
  ADD COLUMN IF NOT EXISTS profile_completed TINYINT(1) NOT NULL DEFAULT 0;

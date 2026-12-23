-- Stage 2: Safe, additive migration for Learning Hub enhancements,
-- bookmarks, YouTube API caching, admin video overrides, and user reports.
-- Preserves all existing tables and records.

USE skillconnect_db;

CREATE TABLE IF NOT EXISTS schema_migrations (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  migration_name VARCHAR(150) NOT NULL UNIQUE,
  applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

ALTER TABLE learning_paths
  ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

ALTER TABLE learning_modules
  ADD COLUMN level ENUM('beginner','intermediate','advanced') NOT NULL DEFAULT 'beginner',
  ADD COLUMN estimated_hours VARCHAR(60) DEFAULT '',
  ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

ALTER TABLE learning_topics
  ADD COLUMN unit_name VARCHAR(150) DEFAULT 'Core Concepts',
  ADD COLUMN written_notes TEXT NULL,
  ADD COLUMN estimated_minutes INT UNSIGNED NOT NULL DEFAULT 15;

ALTER TABLE learning_progress
  ADD COLUMN status ENUM('in_progress','completed') NOT NULL DEFAULT 'completed',
  ADD COLUMN quiz_score TINYINT UNSIGNED NULL,
  ADD COLUMN selected_answer_index INT NULL,
  ADD COLUMN last_accessed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

CREATE TABLE IF NOT EXISTS saved_items (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  item_type ENUM('topic','resource') NOT NULL,
  item_id BIGINT UNSIGNED NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_saved_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY uq_saved_user_item (user_id, item_type, item_id),
  INDEX idx_saved_user_type (user_id, item_type)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS youtube_video_cache (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  topic_id BIGINT UNSIGNED NULL,
  search_query VARCHAR(255) NOT NULL,
  query_hash CHAR(64) NOT NULL UNIQUE,
  videos_json JSON NOT NULL,
  fetched_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  expires_at TIMESTAMP NOT NULL,
  CONSTRAINT fk_yt_cache_topic FOREIGN KEY (topic_id) REFERENCES learning_topics(id) ON DELETE CASCADE,
  INDEX idx_yt_cache_expires (expires_at)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS lesson_video_overrides (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  topic_id BIGINT UNSIGNED NOT NULL,
  youtube_video_id VARCHAR(32) NOT NULL,
  action ENUM('pin','hide','replace') NOT NULL,
  custom_title VARCHAR(250) DEFAULT '',
  custom_channel VARCHAR(160) DEFAULT '',
  custom_thumbnail VARCHAR(500) DEFAULT '',
  sort_order INT NOT NULL DEFAULT 1,
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_lvo_topic FOREIGN KEY (topic_id) REFERENCES learning_topics(id) ON DELETE CASCADE,
  CONSTRAINT fk_lvo_admin FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  UNIQUE KEY uq_lvo_topic_video (topic_id, youtube_video_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_reports (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NULL,
  target_type ENUM('video','topic','resource','general') NOT NULL,
  target_id BIGINT UNSIGNED NULL,
  external_ref VARCHAR(120) DEFAULT '',
  reason VARCHAR(180) NOT NULL,
  details TEXT,
  status ENUM('open','reviewed','resolved','dismissed') NOT NULL DEFAULT 'open',
  reviewed_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_reports_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL,
  CONSTRAINT fk_reports_reviewer FOREIGN KEY (reviewed_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_reports_status (status, target_type)
) ENGINE=InnoDB;

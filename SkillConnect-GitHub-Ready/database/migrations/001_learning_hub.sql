-- Milestone 3: Safe, additive migration for SkillConnect Learning Hub
-- Preserves all existing tables (users, resources, applications, contacts) and records.

USE skillconnect_db;

CREATE TABLE IF NOT EXISTS learning_paths (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(20) DEFAULT '📚',
  sort_order INT NOT NULL DEFAULT 1,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS learning_modules (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  path_id BIGINT UNSIGNED NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  title VARCHAR(150) NOT NULL,
  description TEXT NOT NULL,
  icon VARCHAR(20) DEFAULT '📘',
  sort_order INT NOT NULL DEFAULT 1,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_modules_path FOREIGN KEY (path_id) REFERENCES learning_paths(id) ON DELETE CASCADE,
  INDEX idx_modules_path_order (path_id, sort_order)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS learning_topics (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  module_id BIGINT UNSIGNED NOT NULL,
  slug VARCHAR(140) NOT NULL UNIQUE,
  title VARCHAR(180) NOT NULL,
  sort_order INT NOT NULL DEFAULT 1,
  objectives TEXT NOT NULL,
  explanation TEXT NOT NULL,
  practical_example TEXT NOT NULL,
  code_example TEXT DEFAULT (''),
  real_world_use_case TEXT NOT NULL,
  practice_exercise TEXT NOT NULL,
  quiz_question VARCHAR(500) NOT NULL,
  quiz_options JSON NOT NULL,
  quiz_answer_index INT NOT NULL DEFAULT 0,
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_topics_module FOREIGN KEY (module_id) REFERENCES learning_modules(id) ON DELETE CASCADE,
  INDEX idx_topics_module_order (module_id, sort_order)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS learning_progress (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  topic_id BIGINT UNSIGNED NOT NULL,
  quiz_passed TINYINT(1) NOT NULL DEFAULT 0,
  completed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_progress_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_progress_topic FOREIGN KEY (topic_id) REFERENCES learning_topics(id) ON DELETE CASCADE,
  UNIQUE KEY uq_user_topic (user_id, topic_id)
) ENGINE=InnoDB;

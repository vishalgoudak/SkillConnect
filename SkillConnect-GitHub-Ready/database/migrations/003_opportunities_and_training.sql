-- Stage 2: Safe, additive migration for Employment, Internships,
-- Vocational Training metadata, and Training Registrations.
-- Preserves all existing resources and applications rows.

USE skillconnect_db;

ALTER TABLE resources
  ADD COLUMN organization_name VARCHAR(180) DEFAULT '',
  ADD COLUMN logo_url VARCHAR(500) DEFAULT '',
  ADD COLUMN industry VARCHAR(120) DEFAULT '',
  ADD COLUMN responsibilities TEXT NULL,
  ADD COLUMN required_skills JSON NULL,
  ADD COLUMN eligibility VARCHAR(300) DEFAULT '',
  ADD COLUMN experience_level ENUM('fresher','entry','intermediate','advanced','any') NOT NULL DEFAULT 'any',
  ADD COLUMN work_mode ENUM('onsite','remote','hybrid','online','offline','unspecified') NOT NULL DEFAULT 'unspecified',
  ADD COLUMN employment_type VARCHAR(80) DEFAULT '',
  ADD COLUMN duration VARCHAR(80) DEFAULT '',
  ADD COLUMN compensation VARCHAR(120) DEFAULT '',
  ADD COLUMN is_paid TINYINT(1) NULL,
  ADD COLUMN certification_details VARCHAR(300) DEFAULT '',
  ADD COLUMN batch_info VARCHAR(200) DEFAULT '',
  ADD COLUMN start_date DATE NULL,
  ADD COLUMN deadline_at DATE NULL,
  ADD COLUMN contact_info VARCHAR(240) DEFAULT '',
  ADD COLUMN source_name VARCHAR(150) DEFAULT 'SkillConnect',
  ADD COLUMN verified_at DATE NULL,
  ADD COLUMN is_verified TINYINT(1) NOT NULL DEFAULT 0,
  ADD COLUMN is_example TINYINT(1) NOT NULL DEFAULT 0,
  ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  ADD INDEX idx_resources_type_mode (type, is_active, work_mode),
  ADD INDEX idx_resources_type_exp (type, is_active, experience_level),
  ADD INDEX idx_resources_deadline (deadline_at);

ALTER TABLE applications
  ADD COLUMN application_type ENUM('internal','external_tracked') NOT NULL DEFAULT 'internal',
  ADD COLUMN updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP;

CREATE TABLE IF NOT EXISTS training_registrations (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  resource_id BIGINT UNSIGNED NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  phone VARCHAR(30) DEFAULT '',
  preferred_batch VARCHAR(120) DEFAULT '',
  notes TEXT,
  status ENUM('registered','confirmed','completed','cancelled') NOT NULL DEFAULT 'registered',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_treg_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_treg_resource FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE,
  UNIQUE KEY uq_treg_user_resource (user_id, resource_id),
  INDEX idx_treg_user (user_id, status)
) ENGINE=InnoDB;

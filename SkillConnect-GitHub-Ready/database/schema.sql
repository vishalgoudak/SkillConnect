CREATE DATABASE IF NOT EXISTS skillconnect_db
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE skillconnect_db;

CREATE TABLE IF NOT EXISTS users (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role ENUM('learner','admin') NOT NULL DEFAULT 'learner',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS resources (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  type ENUM('skill','training','internship','job','scheme') NOT NULL,
  title VARCHAR(180) NOT NULL,
  description TEXT NOT NULL,
  category VARCHAR(120) DEFAULT '',
  location VARCHAR(180) DEFAULT '',
  link_url VARCHAR(500) DEFAULT '',
  is_active TINYINT(1) NOT NULL DEFAULT 1,
  created_by BIGINT UNSIGNED NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_resources_creator FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_resources_type_active (type, is_active),
  INDEX idx_resources_title (title)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS applications (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id BIGINT UNSIGNED NOT NULL,
  resource_id BIGINT UNSIGNED NOT NULL,
  message TEXT,
  status ENUM('pending','reviewing','accepted','rejected') NOT NULL DEFAULT 'pending',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_app_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  CONSTRAINT fk_app_resource FOREIGN KEY (resource_id) REFERENCES resources(id) ON DELETE CASCADE,
  UNIQUE KEY uq_user_resource (user_id, resource_id)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS contacts (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(190) NOT NULL,
  subject VARCHAR(180) DEFAULT '',
  message TEXT NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Starter data for the public pages. These are examples, not live job vacancies.
INSERT INTO resources (type,title,description,category,location) VALUES
('skill','Web Development','Learn HTML, CSS, JavaScript and modern website development.','Technical Skills','Online'),
('skill','Programming','Learn C, C++, Java, Python and problem-solving techniques.','Programming','Online'),
('skill','Data Analytics','Learn data analysis, visualization and reporting.','Data Skills','Online'),
('training','Computer Training','Learn computer fundamentals and office applications.','Computer','Local'),
('training','Solar Technology','Learn about solar energy and renewable energy systems.','Green Energy','Local'),
('internship','Web Development Intern','Example listing: gain experience in frontend and backend development.','Example Listing','Check provider'),
('internship','AI Intern','Example listing: explore artificial intelligence and machine learning.','Example Listing','Check provider'),
('job','Junior Web Developer','Example listing: entry-level website development career opportunity.','Example Listing','Check provider'),
('job','Data Analyst','Example listing: work with data analysis and reporting.','Example Listing','Check provider'),
('scheme','Skill India','Explore national skill development initiatives and learning information.','Government','India');

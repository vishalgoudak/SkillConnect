require("dotenv").config();
const fs = require("node:fs");
const path = require("node:path");
const mysql = require("mysql2/promise");

const DB_NAME = process.env.DB_NAME || "skillconnect_db";

async function ensureDatabaseAndBaseTables(conn) {
  await conn.query(
    `CREATE DATABASE IF NOT EXISTS \`${DB_NAME.replace(/`/g, "")}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
  );
  await conn.query(`USE \`${DB_NAME.replace(/`/g, "")}\``);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS schema_migrations (
      id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      migration_name VARCHAR(150) NOT NULL UNIQUE,
      applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);

  // Ensure base tables from schema.sql exist without duplicating starter inserts
  await conn.query(`
    CREATE TABLE IF NOT EXISTS users (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL UNIQUE,
      password_hash VARCHAR(255) NOT NULL,
      role ENUM('learner','admin') NOT NULL DEFAULT 'learner',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);

  await conn.query(`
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
    ) ENGINE=InnoDB
  `);

  await conn.query(`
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
    ) ENGINE=InnoDB
  `);

  await conn.query(`
    CREATE TABLE IF NOT EXISTS contacts (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(120) NOT NULL,
      email VARCHAR(190) NOT NULL,
      subject VARCHAR(180) DEFAULT '',
      message TEXT NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB
  `);
}

async function columnExists(conn, tableName, columnName) {
  const [rows] = await conn.query(
    `SELECT 1 FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND COLUMN_NAME = ? LIMIT 1`,
    [DB_NAME, tableName, columnName]
  );
  return rows.length > 0;
}

async function indexExists(conn, tableName, indexName) {
  const [rows] = await conn.query(
    `SELECT 1 FROM information_schema.STATISTICS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ? AND INDEX_NAME = ? LIMIT 1`,
    [DB_NAME, tableName, indexName]
  );
  return rows.length > 0;
}

async function addColumnIfMissing(conn, tableName, columnName, definition) {
  if (!(await columnExists(conn, tableName, columnName))) {
    await conn.query(`ALTER TABLE \`${tableName}\` ADD COLUMN \`${columnName}\` ${definition}`);
  }
}

async function addIndexIfMissing(conn, tableName, indexName, columnsExpr) {
  if (!(await indexExists(conn, tableName, indexName))) {
    await conn.query(`ALTER TABLE \`${tableName}\` ADD INDEX \`${indexName}\` (${columnsExpr})`);
  }
}

async function isMigrationRecorded(conn, name) {
  const [rows] = await conn.query(
    "SELECT 1 FROM schema_migrations WHERE migration_name = ? LIMIT 1",
    [name]
  );
  return rows.length > 0;
}

async function recordMigration(conn, name) {
  await conn.query(
    "INSERT IGNORE INTO schema_migrations (migration_name) VALUES (?)",
    [name]
  );
}

async function apply001(conn) {
  const sqlPath = path.join(__dirname, "..", "database", "migrations", "001_learning_hub.sql");
  const raw = fs.readFileSync(sqlPath, "utf8");
  const statements = raw
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("--") && !/^USE\s+/i.test(s));

  for (const stmt of statements) {
    await conn.query(stmt);
  }
  await recordMigration(conn, "001_learning_hub.sql");
}

async function apply002(conn) {
  await addColumnIfMissing(conn, "learning_paths", "updated_at", "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP");

  await addColumnIfMissing(conn, "learning_modules", "level", "ENUM('beginner','intermediate','advanced') NOT NULL DEFAULT 'beginner'");
  await addColumnIfMissing(conn, "learning_modules", "estimated_hours", "VARCHAR(60) DEFAULT ''");
  await addColumnIfMissing(conn, "learning_modules", "updated_at", "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP");

  await addColumnIfMissing(conn, "learning_topics", "unit_name", "VARCHAR(150) DEFAULT 'Core Concepts'");
  await addColumnIfMissing(conn, "learning_topics", "written_notes", "TEXT NULL");
  await addColumnIfMissing(conn, "learning_topics", "estimated_minutes", "INT UNSIGNED NOT NULL DEFAULT 15");

  await addColumnIfMissing(conn, "learning_progress", "status", "ENUM('in_progress','completed') NOT NULL DEFAULT 'completed'");
  await addColumnIfMissing(conn, "learning_progress", "quiz_score", "TINYINT UNSIGNED NULL");
  await addColumnIfMissing(conn, "learning_progress", "selected_answer_index", "INT NULL");
  await addColumnIfMissing(conn, "learning_progress", "last_accessed_at", "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP");

  await conn.query(`
    CREATE TABLE IF NOT EXISTS saved_items (
      id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
      user_id BIGINT UNSIGNED NOT NULL,
      item_type ENUM('topic','resource') NOT NULL,
      item_id BIGINT UNSIGNED NOT NULL,
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
      CONSTRAINT fk_saved_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
      UNIQUE KEY uq_saved_user_item (user_id, item_type, item_id),
      INDEX idx_saved_user_type (user_id, item_type)
    ) ENGINE=InnoDB
  `);

  await conn.query(`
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
    ) ENGINE=InnoDB
  `);

  await conn.query(`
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
    ) ENGINE=InnoDB
  `);

  await conn.query(`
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
    ) ENGINE=InnoDB
  `);

  await recordMigration(conn, "002_learning_hub_enhancements.sql");
}

async function apply003(conn) {
  await addColumnIfMissing(conn, "resources", "organization_name", "VARCHAR(180) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "logo_url", "VARCHAR(500) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "industry", "VARCHAR(120) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "responsibilities", "TEXT NULL");
  await addColumnIfMissing(conn, "resources", "required_skills", "JSON NULL");
  await addColumnIfMissing(conn, "resources", "eligibility", "VARCHAR(300) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "experience_level", "ENUM('fresher','entry','intermediate','advanced','any') NOT NULL DEFAULT 'any'");
  await addColumnIfMissing(conn, "resources", "work_mode", "ENUM('onsite','remote','hybrid','online','offline','unspecified') NOT NULL DEFAULT 'unspecified'");
  await addColumnIfMissing(conn, "resources", "employment_type", "VARCHAR(80) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "duration", "VARCHAR(80) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "compensation", "VARCHAR(120) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "is_paid", "TINYINT(1) NULL");
  await addColumnIfMissing(conn, "resources", "certification_details", "VARCHAR(300) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "batch_info", "VARCHAR(200) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "start_date", "DATE NULL");
  await addColumnIfMissing(conn, "resources", "deadline_at", "DATE NULL");
  await addColumnIfMissing(conn, "resources", "contact_info", "VARCHAR(240) DEFAULT ''");
  await addColumnIfMissing(conn, "resources", "source_name", "VARCHAR(150) DEFAULT 'SkillConnect'");
  await addColumnIfMissing(conn, "resources", "verified_at", "DATE NULL");
  await addColumnIfMissing(conn, "resources", "is_verified", "TINYINT(1) NOT NULL DEFAULT 0");
  await addColumnIfMissing(conn, "resources", "is_example", "TINYINT(1) NOT NULL DEFAULT 0");
  await addColumnIfMissing(conn, "resources", "updated_at", "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP");

  await addIndexIfMissing(conn, "resources", "idx_resources_type_mode", "type, is_active, work_mode");
  await addIndexIfMissing(conn, "resources", "idx_resources_type_exp", "type, is_active, experience_level");
  await addIndexIfMissing(conn, "resources", "idx_resources_deadline", "deadline_at");

  await addColumnIfMissing(conn, "applications", "application_type", "ENUM('internal','external_tracked') NOT NULL DEFAULT 'internal'");
  await addColumnIfMissing(conn, "applications", "updated_at", "TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP");

  await conn.query(`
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
    ) ENGINE=InnoDB
  `);

  await recordMigration(conn, "003_opportunities_and_training.sql");
}

async function runMigrations() {
  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    allowPublicKeyRetrieval: ["localhost", "127.0.0.1"].includes(process.env.DB_HOST || "localhost"),
    ssl: process.env.DB_SSL === "true" ? { minVersion: "TLSv1.2" } : undefined,
    multipleStatements: false
  });

  try {
    await ensureDatabaseAndBaseTables(conn);
    await apply001(conn);
    await apply002(conn);
    await apply003(conn);
    console.log("All migrations (001, 002, 003) applied safely.");
  } finally {
    await conn.end();
  }
}

if (require.main === module) {
  runMigrations().catch((err) => {
    console.error("Migration error:", err.message);
    process.exitCode = 1;
  });
}

module.exports = { runMigrations, isMigrationRecorded };

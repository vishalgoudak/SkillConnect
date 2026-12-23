const express = require("express");
const pool = require("../config/db");
const { authenticateToken } = require("../middleware/authMiddleware");
const { parsePositiveInt, isOneOf } = require("../middleware/validate");

const router = express.Router();
const ALLOWED_ITEM_TYPES = ["topic", "resource"];

function parseSkills(raw) {
  if (Array.isArray(raw)) return raw;
  if (typeof raw === "string" && raw.trim()) {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }
  return [];
}

router.get("/", authenticateToken, async (req, res, next) => {
  try {
    const itemType = req.query.item_type ? String(req.query.item_type).trim() : null;
    if (itemType && !isOneOf(itemType, ALLOWED_ITEM_TYPES)) {
      return res.status(400).json({ success: false, message: "Invalid item_type filter." });
    }

    let topics = [];
    let resources = [];

    if (!itemType || itemType === "topic") {
      const [topicRows] = await pool.query(
        `SELECT s.id AS saved_id, s.created_at AS saved_at,
                t.id AS topic_id, t.slug AS topic_slug, t.title AS topic_title, t.estimated_minutes,
                m.slug AS module_slug, m.title AS module_title,
                p.slug AS path_slug, p.title AS path_title
         FROM saved_items s
         JOIN learning_topics t ON t.id = s.item_id AND t.is_active = 1
         JOIN learning_modules m ON m.id = t.module_id AND m.is_active = 1
         JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
         WHERE s.user_id = ? AND s.item_type = 'topic'
         ORDER BY s.created_at DESC`,
        [req.user.id]
      );
      topics = topicRows;
    }

    if (!itemType || itemType === "resource") {
      const [resourceRows] = await pool.query(
        `SELECT s.id AS saved_id, s.created_at AS saved_at,
                r.id, r.type, r.title, r.description, r.category, r.location, r.link_url,
                r.organization_name, r.work_mode, r.experience_level, r.duration, r.compensation,
                r.required_skills, r.deadline_at, r.is_verified, r.is_example
         FROM saved_items s
         JOIN resources r ON r.id = s.item_id AND r.is_active = 1
         WHERE s.user_id = ? AND s.item_type = 'resource'
         ORDER BY s.created_at DESC`,
        [req.user.id]
      );
      const today = new Date().toISOString().slice(0, 10);
      resources = resourceRows.map((row) => ({
        ...row,
        required_skills: parseSkills(row.required_skills),
        is_expired: row.deadline_at
          ? (row.deadline_at instanceof Date ? row.deadline_at.toISOString().slice(0, 10) : String(row.deadline_at).slice(0, 10)) < today
          : false
      }));
    }

    res.json({ success: true, topics, resources });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Bookmarks table is not yet migrated in MySQL (run migration 002 when ready)."
      });
    }
    next(error);
  }
});

router.post("/", authenticateToken, async (req, res, next) => {
  try {
    const itemType = String(req.body?.item_type || "").trim();
    const itemId = parsePositiveInt(req.body?.item_id);

    if (!isOneOf(itemType, ALLOWED_ITEM_TYPES) || !itemId) {
      return res.status(400).json({ success: false, message: "Valid item_type ('topic' or 'resource') and item_id are required." });
    }

    if (itemType === "topic") {
      const [rows] = await pool.query("SELECT id FROM learning_topics WHERE id = ? AND is_active = 1 LIMIT 1", [itemId]);
      if (!rows.length) return res.status(404).json({ success: false, message: "Lesson topic not found." });
    } else {
      const [rows] = await pool.query("SELECT id FROM resources WHERE id = ? AND is_active = 1 LIMIT 1", [itemId]);
      if (!rows.length) return res.status(404).json({ success: false, message: "Resource not found." });
    }

    await pool.query(
      `INSERT IGNORE INTO saved_items (user_id, item_type, item_id) VALUES (?, ?, ?)`,
      [req.user.id, itemType, itemId]
    );

    res.status(201).json({ success: true, message: "Item saved to your bookmarks." });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Bookmarks table is not yet migrated in MySQL (run migration 002 when ready)."
      });
    }
    next(error);
  }
});

router.delete("/:itemType/:itemId", authenticateToken, async (req, res, next) => {
  try {
    const itemType = String(req.params.itemType || "").trim();
    const itemId = parsePositiveInt(req.params.itemId);

    if (!isOneOf(itemType, ALLOWED_ITEM_TYPES) || !itemId) {
      return res.status(400).json({ success: false, message: "Valid itemType and itemId are required." });
    }

    const [result] = await pool.query(
      "DELETE FROM saved_items WHERE user_id = ? AND item_type = ? AND item_id = ?",
      [req.user.id, itemType, itemId]
    );

    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: "Saved item not found." });
    }

    res.json({ success: true, message: "Removed from bookmarks." });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Bookmarks table is not yet migrated in MySQL (run migration 002 when ready)."
      });
    }
    next(error);
  }
});

module.exports = router;

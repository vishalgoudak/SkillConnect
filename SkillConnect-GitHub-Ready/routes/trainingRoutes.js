const express = require("express");
const pool = require("../config/db");
const { authenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const { sanitizeText, parsePositiveInt, isWithinLength, isOneOf } = require("../middleware/validate");

const router = express.Router();
const ALLOWED_STATUSES = ["registered", "confirmed", "completed", "cancelled"];
const PHONE_REGEX = /^[0-9+\-\s()]{7,25}$/;

router.post("/:id/register", authenticateToken, async (req, res, next) => {
  try {
    const resourceId = parsePositiveInt(req.params.id);
    if (!resourceId) {
      return res.status(400).json({ success: false, message: "Invalid training program ID." });
    }

    const fullName = sanitizeText(req.body?.full_name) || sanitizeText(req.user?.name);
    const phone = sanitizeText(req.body?.phone);
    const preferredBatch = sanitizeText(req.body?.preferred_batch).slice(0, 120);
    const notes = sanitizeText(req.body?.notes).slice(0, 1500);

    if (!isWithinLength(fullName, 2, 120)) {
      return res.status(400).json({ success: false, message: "Full name must be between 2 and 120 characters." });
    }
    if (phone && !PHONE_REGEX.test(phone)) {
      return res.status(400).json({ success: false, message: "Please enter a valid contact phone number." });
    }

    const [programs] = await pool.query(
      "SELECT id, type, title, deadline_at FROM resources WHERE id = ? AND is_active = 1 AND type = 'training' LIMIT 1",
      [resourceId]
    );
    if (!programs.length) {
      return res.status(404).json({ success: false, message: "Training program not found." });
    }

    const deadlineAt = programs[0].deadline_at;
    if (deadlineAt) {
      const deadlineStr = deadlineAt instanceof Date
        ? deadlineAt.toISOString().slice(0, 10)
        : String(deadlineAt).slice(0, 10);
      const today = new Date().toISOString().slice(0, 10);
      if (deadlineStr < today) {
        return res.status(400).json({ success: false, message: "Registration for this training program has closed." });
      }
    }

    const [result] = await pool.query(
      `INSERT INTO training_registrations (user_id, resource_id, full_name, phone, preferred_batch, notes)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user.id, resourceId, fullName, phone, preferredBatch, notes || null]
    );

    res.status(201).json({
      success: true,
      registration_id: result.insertId,
      message: "Registered for vocational training program."
    });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "You are already registered for this training program." });
    }
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Training registrations table is not yet migrated in MySQL (run migration 003 when ready)."
      });
    }
    next(error);
  }
});

router.get("/registrations/mine", authenticateToken, async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT tr.id, tr.resource_id, tr.full_name, tr.phone, tr.preferred_batch, tr.notes, tr.status,
              tr.created_at, tr.updated_at,
              r.title, r.category, r.location, r.organization_name, r.duration, r.work_mode, r.batch_info, r.start_date
       FROM training_registrations tr
       JOIN resources r ON r.id = tr.resource_id
       WHERE tr.user_id = ?
       ORDER BY tr.created_at DESC`,
      [req.user.id]
    );
    res.json({ success: true, registrations: rows });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Training registrations table is not yet migrated in MySQL (run migration 003 when ready)."
      });
    }
    next(error);
  }
});

router.get("/registrations", authenticateToken, requireAdmin, async (_req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT tr.id, tr.resource_id, tr.full_name, tr.phone, tr.preferred_batch, tr.notes, tr.status,
              tr.created_at, tr.updated_at,
              u.name AS account_name, u.email,
              r.title AS program_title, r.organization_name, r.location
       FROM training_registrations tr
       JOIN users u ON u.id = tr.user_id
       JOIN resources r ON r.id = tr.resource_id
       ORDER BY tr.created_at DESC`
    );
    res.json({ success: true, registrations: rows });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Training registrations table is not yet migrated in MySQL (run migration 003 when ready)."
      });
    }
    next(error);
  }
});

router.patch("/registrations/:id/status", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    const status = sanitizeText(req.body?.status);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid registration ID." });
    }
    if (!isOneOf(status, ALLOWED_STATUSES)) {
      return res.status(400).json({ success: false, message: "Invalid registration status." });
    }

    const [result] = await pool.query("UPDATE training_registrations SET status = ? WHERE id = ?", [status, id]);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: "Training registration not found." });
    }
    res.json({ success: true, message: "Training registration status updated." });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Training registrations table is not yet migrated in MySQL (run migration 003 when ready)."
      });
    }
    next(error);
  }
});

router.delete("/registrations/:id", authenticateToken, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid registration ID." });
    }

    const query = req.user.role === "admin"
      ? "DELETE FROM training_registrations WHERE id = ?"
      : "DELETE FROM training_registrations WHERE id = ? AND user_id = ?";
    const params = req.user.role === "admin" ? [id] : [id, req.user.id];

    const [result] = await pool.query(query, params);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: "Training registration not found." });
    }
    res.json({ success: true, message: "Training registration cancelled." });
  } catch (error) {
    if (error.code === "ER_NO_SUCH_TABLE") {
      return res.status(503).json({
        success: false,
        code: "MIGRATION_REQUIRED",
        message: "Training registrations table is not yet migrated in MySQL (run migration 003 when ready)."
      });
    }
    next(error);
  }
});

module.exports = router;

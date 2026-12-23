const express = require("express");
const pool = require("../config/db");
const { authenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const { sanitizeText, parsePositiveInt } = require("../middleware/validate");

const router = express.Router();
const allowedAppTypes = ["internal", "external_tracked"];

router.post("/", authenticateToken, async (req, res, next) => {
  try {
    const resourceId = parsePositiveInt(req.body?.resource_id);
    const message = sanitizeText(req.body?.message);
    const applicationType = sanitizeText(req.body?.application_type) || "internal";

    if (!resourceId) {
      return res.status(400).json({ success: false, message: "A valid job or internship resource ID is required." });
    }
    if (message.length > 2000) {
      return res.status(400).json({ success: false, message: "Application message cannot exceed 2000 characters." });
    }
    if (!allowedAppTypes.includes(applicationType)) {
      return res.status(400).json({ success: false, message: "Invalid application type." });
    }

    const [resource] = await pool.query(
      "SELECT id, type FROM resources WHERE id = ? AND is_active = 1 AND type IN ('job', 'internship')",
      [resourceId]
    );
    if (!resource.length) {
      return res.status(404).json({ success: false, message: "That opportunity is not available." });
    }

    // Check optional deadline column without breaking non-migrated/mocked DBs
    try {
      const [deadlineRows] = await pool.query(
        "SELECT deadline_at FROM resources WHERE id = ? LIMIT 1",
        [resourceId]
      );
      if (deadlineRows.length && deadlineRows[0].deadline_at) {
        const deadlineStr = deadlineRows[0].deadline_at instanceof Date
          ? deadlineRows[0].deadline_at.toISOString().slice(0, 10)
          : String(deadlineRows[0].deadline_at).slice(0, 10);
        const today = new Date().toISOString().slice(0, 10);
        if (deadlineStr < today) {
          return res.status(400).json({ success: false, message: "This opportunity has closed (deadline passed)." });
        }
      }
    } catch {
      // Optional column check skipped when schema lacks deadline_at
    }

    const [result] = await pool.query(
      "INSERT INTO applications (user_id, resource_id, message) VALUES (?, ?, ?)",
      [req.user.id, resourceId, message]
    );

    if (applicationType !== "internal") {
      try {
        await pool.query(
          "UPDATE applications SET application_type = ? WHERE id = ?",
          [applicationType, result.insertId]
        );
      } catch {
        // Optional column check skipped
      }
    }

    res.status(201).json({ success: true, application_id: result.insertId, message: "Application submitted." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "You have already applied for this opportunity." });
    }
    next(error);
  }
});

router.get("/mine", authenticateToken, async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.id, a.status, a.message, a.created_at,
              r.title, r.type, r.location
       FROM applications a
       JOIN resources r ON r.id = a.resource_id
       WHERE a.user_id = ?
       ORDER BY a.created_at DESC`,
      [req.user.id]
    );
    res.json({ success: true, applications: rows });
  } catch (error) {
    next(error);
  }
});

router.get("/", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await pool.query(
      `SELECT a.id, a.status, a.message, a.created_at,
              u.name AS applicant_name, u.email,
              r.title AS opportunity_title, r.type
       FROM applications a
       JOIN users u ON u.id = a.user_id
       JOIN resources r ON r.id = a.resource_id
       ORDER BY a.created_at DESC`
    );
    res.json({ success: true, applications: rows });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid application ID." });
    }
    const allowed = ["pending", "reviewing", "accepted", "rejected"];
    const status = sanitizeText(req.body?.status);
    if (!allowed.includes(status)) {
      return res.status(400).json({ success: false, message: "Invalid application status." });
    }
    const [result] = await pool.query("UPDATE applications SET status = ? WHERE id = ?", [status, id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Application not found." });
    res.json({ success: true, message: "Application status updated." });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authenticateToken, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid application ID." });
    }
    const query = req.user.role === "admin"
      ? "DELETE FROM applications WHERE id = ?"
      : "DELETE FROM applications WHERE id = ? AND user_id = ?";
    const params = req.user.role === "admin" ? [id] : [id, req.user.id];
    const [result] = await pool.query(query, params);
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: "Application not found." });
    }
    res.json({ success: true, message: "Application withdrawn." });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

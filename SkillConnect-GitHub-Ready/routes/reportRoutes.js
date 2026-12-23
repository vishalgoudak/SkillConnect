const express = require("express");
const pool = require("../config/db");
const { authenticateToken, optionalAuthenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const { sanitizeText, parsePositiveInt, isWithinLength, isOneOf } = require("../middleware/validate");

const router = express.Router();
const ALLOWED_TARGET_TYPES = ["video", "topic", "resource", "general"];
const ALLOWED_REPORT_STATUSES = ["open", "reviewed", "resolved", "dismissed"];

router.post("/", optionalAuthenticateToken, async (req, res, next) => {
  try {
    const targetType = sanitizeText(req.body?.target_type);
    const targetId = req.body?.target_id !== undefined && req.body?.target_id !== null && req.body?.target_id !== ""
      ? parsePositiveInt(req.body.target_id)
      : null;
    const externalRef = sanitizeText(req.body?.external_ref).slice(0, 120);
    const reason = sanitizeText(req.body?.reason);
    const details = sanitizeText(req.body?.details).slice(0, 2000);

    if (!isOneOf(targetType, ALLOWED_TARGET_TYPES)) {
      return res.status(400).json({ success: false, message: "Valid target_type ('video', 'topic', 'resource', 'general') is required." });
    }
    if (req.body?.target_id !== undefined && req.body?.target_id !== null && req.body?.target_id !== "" && !targetId) {
      return res.status(400).json({ success: false, message: "Invalid target_id." });
    }
    if (!isWithinLength(reason, 3, 180)) {
      return res.status(400).json({ success: false, message: "Reason must be between 3 and 180 characters." });
    }

    const [result] = await pool.query(
      `INSERT INTO user_reports (user_id, target_type, target_id, external_ref, reason, details)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [req.user?.id || null, targetType, targetId, externalRef, reason, details || null]
    );

    res.status(201).json({ success: true, id: result.insertId, message: "Report submitted for admin review." });
  } catch (error) {
    next(error);
  }
});

router.get("/", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const status = req.query.status ? sanitizeText(req.query.status) : null;
    if (status && status !== "all" && !isOneOf(status, ALLOWED_REPORT_STATUSES)) {
      return res.status(400).json({ success: false, message: "Invalid status filter." });
    }

    let sql = `
      SELECT r.id, r.user_id, r.target_type, r.target_id, r.external_ref, r.reason, r.details, r.status,
             r.reviewed_by, r.created_at, r.updated_at,
             u.name AS reporter_name, u.email AS reporter_email
      FROM user_reports r
      LEFT JOIN users u ON u.id = r.user_id
    `;
    const params = [];
    if (status && status !== "all") {
      sql += " WHERE r.status = ?";
      params.push(status);
    }
    sql += " ORDER BY r.created_at DESC";

    const [rows] = await pool.query(sql, params);
    res.json({ success: true, reports: rows });
  } catch (error) {
    next(error);
  }
});

router.patch("/:id/status", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    const status = sanitizeText(req.body?.status);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid report ID." });
    }
    if (!isOneOf(status, ALLOWED_REPORT_STATUSES)) {
      return res.status(400).json({ success: false, message: "Invalid report status." });
    }

    const [result] = await pool.query(
      "UPDATE user_reports SET status = ?, reviewed_by = ? WHERE id = ?",
      [status, req.user.id, id]
    );
    if (!result.affectedRows) {
      return res.status(404).json({ success: false, message: "Report not found." });
    }
    res.json({ success: true, message: "Report status updated." });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

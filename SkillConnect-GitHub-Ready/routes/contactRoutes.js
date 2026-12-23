const express = require("express");
const pool = require("../config/db");
const { authenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const { sanitizeText, isValidEmail, isWithinLength } = require("../middleware/validate");

const router = express.Router();

router.post("/", async (req, res, next) => {
  try {
    const name = sanitizeText(req.body?.name);
    const email = sanitizeText(req.body?.email).toLowerCase();
    const subject = sanitizeText(req.body?.subject);
    const message = sanitizeText(req.body?.message);

    if (!isWithinLength(name, 2, 120)) {
      return res.status(400).json({ success: false, message: "Name must be between 2 and 120 characters." });
    }
    if (!isValidEmail(email, 190)) {
      return res.status(400).json({ success: false, message: "Please provide a valid email address." });
    }
    if (subject.length > 180) {
      return res.status(400).json({ success: false, message: "Subject cannot exceed 180 characters." });
    }
    if (!isWithinLength(message, 10, 3000)) {
      return res.status(400).json({ success: false, message: "Message must be between 10 and 3000 characters." });
    }

    const [result] = await pool.query(
      "INSERT INTO contacts (name, email, subject, message) VALUES (?, ?, ?, ?)",
      [name, email, subject, message]
    );
    res.status(201).json({ success: true, id: result.insertId, message: "Your message has been sent." });
  } catch (error) {
    next(error);
  }
});

router.get("/", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const [rows] = await pool.query("SELECT * FROM contacts ORDER BY created_at DESC");
    res.json({ success: true, contacts: rows });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

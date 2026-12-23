const express = require("express");
const pool = require("../config/db");
const { authenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const { getYoutubeConfig } = require("../services/youtubeService");

const router = express.Router();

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

router.get("/mine", authenticateToken, async (req, res, next) => {
  try {
    const userId = req.user.id;

    const [
      [learningProgress],
      [savedItems],
      [applications],
      [trainingRegistrations],
      [opportunities]
    ] = await Promise.all([
      pool.query(
        `SELECT lp.topic_id, lp.status, lp.quiz_passed, lp.quiz_score, lp.completed_at, lp.last_accessed_at,
                t.slug AS topic_slug, t.title AS topic_title,
                m.id AS module_id, m.slug AS module_slug, m.title AS module_title,
                p.slug AS path_slug, p.title AS path_title
         FROM learning_progress lp
         JOIN learning_topics t ON t.id = lp.topic_id AND t.is_active = 1
         JOIN learning_modules m ON m.id = t.module_id AND m.is_active = 1
         JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
         WHERE lp.user_id = ?
         ORDER BY lp.last_accessed_at DESC`,
        [userId]
      ),
      pool.query(
        `SELECT item_type, item_id, created_at
         FROM saved_items
         WHERE user_id = ?
         ORDER BY created_at DESC`,
        [userId]
      ),
      pool.query(
        `SELECT a.id, a.resource_id, a.status, a.application_type, a.created_at,
                r.title, r.type, r.organization_name, r.location, r.deadline_at
         FROM applications a
         JOIN resources r ON r.id = a.resource_id
         WHERE a.user_id = ?
         ORDER BY a.created_at DESC`,
        [userId]
      ),
      pool.query(
        `SELECT tr.id, tr.resource_id, tr.preferred_batch, tr.status, tr.created_at,
                r.title, r.organization_name, r.location, r.duration, r.work_mode
         FROM training_registrations tr
         JOIN resources r ON r.id = tr.resource_id
         WHERE tr.user_id = ?
         ORDER BY tr.created_at DESC`,
        [userId]
      ),
      pool.query(
        `SELECT id, type, title, organization_name, category, location, work_mode, required_skills, deadline_at, is_example, is_verified
         FROM resources
         WHERE is_active = 1 AND type IN ('job', 'internship')
         ORDER BY created_at DESC
         LIMIT 20`
      )
    ]);

    const learnedModuleTitles = new Set(learningProgress.map((lp) => String(lp.module_title || "").toLowerCase()));
    const learnedPathTitles = new Set(learningProgress.map((lp) => String(lp.path_title || "").toLowerCase()));

    const recommendedOpportunities = opportunities
      .map((opp) => {
        const skills = parseSkills(opp.required_skills);
        const matchCount = skills.filter((s) => {
          const lower = String(s).toLowerCase();
          return learnedModuleTitles.has(lower) || learnedPathTitles.has(lower);
        }).length;
        return { ...opp, required_skills: skills, match_score: matchCount };
      })
      .sort((a, b) => b.match_score - a.match_score)
      .slice(0, 4);

    res.json({
      success: true,
      learning: {
        completed_count: learningProgress.filter((p) => p.status === "completed").length,
        in_progress_count: learningProgress.filter((p) => p.status !== "completed").length,
        quizzes_passed: learningProgress.filter((p) => Boolean(p.quiz_passed)).length,
        continue_learning: learningProgress.find((p) => p.status !== "completed") || learningProgress[0] || null,
        recent: learningProgress.slice(0, 10)
      },
      saved: {
        topics_count: savedItems.filter((s) => s.item_type === "topic").length,
        resources_count: savedItems.filter((s) => s.item_type === "resource").length,
        items: savedItems
      },
      applications,
      trainingRegistrations,
      recommendedOpportunities
    });
  } catch (error) {
    next(error);
  }
});

router.get("/admin", authenticateToken, requireAdmin, async (_req, res, next) => {
  try {
    const [
      [userRows],
      [resourceRows],
      [learningRows],
      [appRows],
      [trainingRegRows],
      [reportRows]
    ] = await Promise.all([
      pool.query("SELECT COUNT(*) AS total_users FROM users"),
      pool.query("SELECT type, COUNT(*) AS count FROM resources WHERE is_active = 1 GROUP BY type"),
      pool.query(
        `SELECT
          (SELECT COUNT(*) FROM learning_paths WHERE is_active = 1) AS domains,
          (SELECT COUNT(*) FROM learning_modules WHERE is_active = 1) AS courses,
          (SELECT COUNT(*) FROM learning_topics WHERE is_active = 1) AS topics`
      ),
      pool.query("SELECT COUNT(*) AS total_applications FROM applications"),
      pool.query("SELECT COUNT(*) AS total_training_registrations FROM training_registrations"),
      pool.query("SELECT COUNT(*) AS open_reports FROM user_reports WHERE status = 'open'")
    ]);

    const ytConfig = getYoutubeConfig();
    const aiProvider = (process.env.AI_PROVIDER || "").trim().toLowerCase();
    const aiConfigured =
      (aiProvider === "gemini" && Boolean((process.env.GEMINI_API_KEY || "").trim())) ||
      (aiProvider === "openai" && Boolean((process.env.OPENAI_API_KEY || "").trim()));

    res.json({
      success: true,
      overview: {
        total_users: Number(userRows[0]?.total_users || 0),
        resources_by_type: resourceRows,
        learning: learningRows[0] || { domains: 0, courses: 0, topics: 0 },
        total_applications: Number(appRows[0]?.total_applications || 0),
        total_training_registrations: Number(trainingRegRows[0]?.total_training_registrations || 0),
        open_reports: Number(reportRows[0]?.open_reports || 0),
        integrations: {
          youtube_api_configured: ytConfig.configured,
          ai_chatbot_configured: aiConfigured,
          ai_provider: aiConfigured ? aiProvider : "db_search_fallback"
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

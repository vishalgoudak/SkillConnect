const express = require("express");
const pool = require("../config/db");
const { authenticateToken, optionalAuthenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const { sanitizeText, parsePositiveInt, isWithinLength, isValidHttpUrl, isOneOf } = require("../middleware/validate");
const { getTopicVideos } = require("../services/youtubeService");

const router = express.Router();
const ALLOWED_LEVELS = ["beginner", "intermediate", "advanced"];
const ALLOWED_OVERRIDE_ACTIONS = ["pin", "hide", "replace"];
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const VIDEO_ID_REGEX = /^[a-zA-Z0-9_-]{6,32}$/;

function parseQuizOptions(raw) {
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

function makeSlug(text) {
  return String(text || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 120);
}

router.get("/paths", optionalAuthenticateToken, async (req, res, next) => {
  try {
    const [paths] = await pool.query(
      `SELECT p.id, p.slug, p.title, p.description, p.icon, p.sort_order,
              COUNT(DISTINCT m.id) AS module_count,
              COUNT(DISTINCT t.id) AS topic_count
       FROM learning_paths p
       LEFT JOIN learning_modules m ON m.path_id = p.id AND m.is_active = 1
       LEFT JOIN learning_topics t ON t.module_id = m.id AND t.is_active = 1
       WHERE p.is_active = 1
       GROUP BY p.id
       ORDER BY p.sort_order ASC, p.id ASC`
    );

    let completedByPath = new Map();
    if (req.user?.id && paths.length) {
      const [progRows] = await pool.query(
        `SELECT m.path_id, COUNT(DISTINCT lp.topic_id) AS completed_count
         FROM learning_progress lp
         JOIN learning_topics t ON t.id = lp.topic_id AND t.is_active = 1
         JOIN learning_modules m ON m.id = t.module_id AND m.is_active = 1
         WHERE lp.user_id = ? AND lp.status = 'completed'
         GROUP BY m.path_id`,
        [req.user.id]
      );
      completedByPath = new Map(progRows.map((r) => [r.path_id, Number(r.completed_count || 0)]));
    }

    const enriched = paths.map((p) => {
      const total = Number(p.topic_count || 0);
      const completed = completedByPath.get(p.id) || 0;
      return {
        ...p,
        module_count: Number(p.module_count || 0),
        topic_count: total,
        completed_count: completed,
        completion_percent: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    });

    res.json({ success: true, paths: enriched });
  } catch (error) {
    next(error);
  }
});

router.get("/paths/:slug", optionalAuthenticateToken, async (req, res, next) => {
  try {
    const slug = sanitizeText(req.params.slug);
    if (!slug) {
      return res.status(400).json({ success: false, message: "Domain slug is required." });
    }

    const [pathRows] = await pool.query(
      "SELECT id, slug, title, description, icon, sort_order FROM learning_paths WHERE slug = ? AND is_active = 1 LIMIT 1",
      [slug]
    );
    if (!pathRows.length) {
      return res.status(404).json({ success: false, message: "Learning domain not found." });
    }
    const domain = pathRows[0];

    const [modules] = await pool.query(
      `SELECT m.id, m.path_id, m.slug, m.title, m.description, m.icon, m.level, m.estimated_hours, m.sort_order,
              COUNT(DISTINCT t.id) AS topic_count
       FROM learning_modules m
       LEFT JOIN learning_topics t ON t.module_id = m.id AND t.is_active = 1
       WHERE m.path_id = ? AND m.is_active = 1
       GROUP BY m.id
       ORDER BY m.sort_order ASC, m.id ASC`,
      [domain.id]
    );

    let completedByModule = new Map();
    if (req.user?.id && modules.length) {
      const [progRows] = await pool.query(
        `SELECT t.module_id, COUNT(DISTINCT lp.topic_id) AS completed_count
         FROM learning_progress lp
         JOIN learning_topics t ON t.id = lp.topic_id AND t.is_active = 1
         JOIN learning_modules m ON m.id = t.module_id
         WHERE lp.user_id = ? AND m.path_id = ? AND lp.status = 'completed'
         GROUP BY t.module_id`,
        [req.user.id, domain.id]
      );
      completedByModule = new Map(progRows.map((r) => [r.module_id, Number(r.completed_count || 0)]));
    }

    const enrichedModules = modules.map((m) => {
      const total = Number(m.topic_count || 0);
      const completed = completedByModule.get(m.id) || 0;
      return {
        ...m,
        topic_count: total,
        completed_count: completed,
        completion_percent: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    });

    res.json({ success: true, path: domain, modules: enrichedModules });
  } catch (error) {
    next(error);
  }
});

router.get("/modules/:slug", optionalAuthenticateToken, async (req, res, next) => {
  try {
    const slug = sanitizeText(req.params.slug);
    if (!slug) {
      return res.status(400).json({ success: false, message: "Course slug is required." });
    }

    const [modRows] = await pool.query(
      `SELECT m.id, m.path_id, m.slug, m.title, m.description, m.icon, m.level, m.estimated_hours, m.sort_order,
              p.slug AS path_slug, p.title AS path_title
       FROM learning_modules m
       JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
       WHERE m.slug = ? AND m.is_active = 1
       LIMIT 1`,
      [slug]
    );
    if (!modRows.length) {
      return res.status(404).json({ success: false, message: "Course not found." });
    }
    const course = modRows[0];

    const [topics] = await pool.query(
      `SELECT id, module_id, slug, title, unit_name, sort_order, objectives, estimated_minutes
       FROM learning_topics
       WHERE module_id = ? AND is_active = 1
       ORDER BY sort_order ASC, id ASC`,
      [course.id]
    );

    let progressByTopic = new Map();
    if (req.user?.id && topics.length) {
      const [progRows] = await pool.query(
        `SELECT lp.topic_id, lp.status, lp.quiz_passed, lp.quiz_score, lp.completed_at
         FROM learning_progress lp
         JOIN learning_topics t ON t.id = lp.topic_id
         WHERE lp.user_id = ? AND t.module_id = ?`,
        [req.user.id, course.id]
      );
      progressByTopic = new Map(progRows.map((r) => [r.topic_id, r]));
    }

    const enrichedTopics = topics.map((t) => {
      const prog = progressByTopic.get(t.id);
      return {
        ...t,
        completed: prog ? prog.status === "completed" : false,
        status: prog ? prog.status : "not_started",
        quiz_passed: prog ? Boolean(prog.quiz_passed) : false
      };
    });

    const completedCount = enrichedTopics.filter((t) => t.completed).length;
    res.json({
      success: true,
      module: {
        ...course,
        topic_count: enrichedTopics.length,
        completed_count: completedCount,
        completion_percent: enrichedTopics.length ? Math.round((completedCount / enrichedTopics.length) * 100) : 0
      },
      topics: enrichedTopics
    });
  } catch (error) {
    next(error);
  }
});

router.get("/topics/:slug", optionalAuthenticateToken, async (req, res, next) => {
  try {
    const slug = sanitizeText(req.params.slug);
    if (!slug) {
      return res.status(400).json({ success: false, message: "Topic slug is required." });
    }

    const [topicRows] = await pool.query(
      `SELECT t.*, m.slug AS module_slug, m.title AS module_title, p.slug AS path_slug, p.title AS path_title
       FROM learning_topics t
       JOIN learning_modules m ON m.id = t.module_id AND m.is_active = 1
       JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
       WHERE t.slug = ? AND t.is_active = 1
       LIMIT 1`,
      [slug]
    );
    if (!topicRows.length) {
      return res.status(404).json({ success: false, message: "Lesson topic not found." });
    }
    const topic = topicRows[0];

    const [siblings] = await pool.query(
      `SELECT id, slug, title, sort_order
       FROM learning_topics
       WHERE module_id = ? AND is_active = 1
       ORDER BY sort_order ASC, id ASC`,
      [topic.module_id]
    );

    const idx = siblings.findIndex((s) => s.id === topic.id);
    const prevTopic = idx > 0 ? { slug: siblings[idx - 1].slug, title: siblings[idx - 1].title } : null;
    const nextTopic = idx >= 0 && idx < siblings.length - 1 ? { slug: siblings[idx + 1].slug, title: siblings[idx + 1].title } : null;

    let userProgress = null;
    let isSaved = false;
    if (req.user?.id) {
      const [progRows] = await pool.query(
        "SELECT status, quiz_passed, quiz_score, selected_answer_index, completed_at, last_accessed_at FROM learning_progress WHERE user_id = ? AND topic_id = ? LIMIT 1",
        [req.user.id, topic.id]
      );
      if (progRows.length) userProgress = progRows[0];

      const [savedRows] = await pool.query(
        "SELECT id FROM saved_items WHERE user_id = ? AND item_type = 'topic' AND item_id = ? LIMIT 1",
        [req.user.id, topic.id]
      );
      isSaved = savedRows.length > 0;
    }

    res.json({
      success: true,
      topic: {
        ...topic,
        quiz_options: parseQuizOptions(topic.quiz_options)
      },
      navigation: { prev: prevTopic, next: nextTopic },
      userProgress,
      isSaved
    });
  } catch (error) {
    next(error);
  }
});

router.get("/topics/:id/videos", async (req, res, next) => {
  try {
    const topicId = parsePositiveInt(req.params.id);
    if (!topicId) {
      return res.status(400).json({ success: false, message: "Invalid topic ID." });
    }

    const [rows] = await pool.query(
      `SELECT t.id, t.title, m.title AS module_title
       FROM learning_topics t
       JOIN learning_modules m ON m.id = t.module_id
       WHERE t.id = ? AND t.is_active = 1
       LIMIT 1`,
      [topicId]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Lesson topic not found." });
    }

    const result = await getTopicVideos({
      topicId: rows[0].id,
      topicTitle: rows[0].title,
      courseTitle: rows[0].module_title
    });

    res.json({ success: true, ...result });
  } catch (error) {
    next(error);
  }
});

router.post("/topics/:id/progress", authenticateToken, async (req, res, next) => {
  try {
    const topicId = parsePositiveInt(req.params.id);
    if (!topicId) {
      return res.status(400).json({ success: false, message: "Invalid topic ID." });
    }

    const [topicRows] = await pool.query(
      "SELECT id, quiz_answer_index FROM learning_topics WHERE id = ? AND is_active = 1 LIMIT 1",
      [topicId]
    );
    if (!topicRows.length) {
      return res.status(404).json({ success: false, message: "Lesson topic not found." });
    }

    const requestedStatus = sanitizeText(req.body?.status) || "completed";
    if (!isOneOf(requestedStatus, ["in_progress", "completed"])) {
      return res.status(400).json({ success: false, message: "Status must be 'in_progress' or 'completed'." });
    }

    const hasQuizAnswer =
      req.body?.selected_answer_index !== undefined &&
      req.body?.selected_answer_index !== null &&
      req.body?.selected_answer_index !== "";

    let quizPassed = 0;
    let quizScore = null;
    let selectedAnswerIndex = null;

    if (hasQuizAnswer) {
      selectedAnswerIndex = Number(req.body.selected_answer_index);
      if (!Number.isInteger(selectedAnswerIndex) || selectedAnswerIndex < 0 || selectedAnswerIndex > 10) {
        return res.status(400).json({ success: false, message: "Invalid quiz answer index." });
      }
      const isCorrect = selectedAnswerIndex === Number(topicRows[0].quiz_answer_index);
      quizPassed = isCorrect ? 1 : 0;
      quizScore = isCorrect ? 100 : 0;
    }

    await pool.query(
      `INSERT INTO learning_progress (user_id, topic_id, status, quiz_passed, quiz_score, selected_answer_index)
       VALUES (?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         status = VALUES(status),
         quiz_passed = IF(? IS NOT NULL, VALUES(quiz_passed), quiz_passed),
         quiz_score = COALESCE(VALUES(quiz_score), quiz_score),
         selected_answer_index = COALESCE(VALUES(selected_answer_index), selected_answer_index),
         completed_at = IF(VALUES(status) = 'completed', CURRENT_TIMESTAMP, completed_at)`,
      [req.user.id, topicId, requestedStatus, quizPassed, quizScore, selectedAnswerIndex, quizScore]
    );

    res.json({
      success: true,
      message: requestedStatus === "completed" ? "Lesson progress saved." : "Lesson started.",
      progress: {
        topic_id: topicId,
        status: requestedStatus,
        quiz_passed: Boolean(quizPassed),
        quiz_score: quizScore,
        correct_answer_index: hasQuizAnswer ? Number(topicRows[0].quiz_answer_index) : undefined
      }
    });
  } catch (error) {
    next(error);
  }
});

router.get("/progress/mine", authenticateToken, async (req, res, next) => {
  try {
    const [courseProgress] = await pool.query(
      `SELECT m.id AS module_id, m.slug AS module_slug, m.title AS module_title, m.icon AS module_icon,
              p.slug AS path_slug, p.title AS path_title,
              COUNT(DISTINCT t.id) AS total_topics,
              COUNT(DISTINCT CASE WHEN lp.status = 'completed' THEN lp.topic_id END) AS completed_topics,
              MAX(lp.last_accessed_at) AS last_accessed_at
       FROM learning_modules m
       JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
       JOIN learning_topics t ON t.module_id = m.id AND t.is_active = 1
       LEFT JOIN learning_progress lp ON lp.topic_id = t.id AND lp.user_id = ?
       WHERE m.is_active = 1
       GROUP BY m.id
       HAVING COUNT(lp.topic_id) > 0
       ORDER BY last_accessed_at DESC`,
      [req.user.id]
    );

    const [recentTopics] = await pool.query(
      `SELECT lp.topic_id, lp.status, lp.quiz_passed, lp.quiz_score, lp.completed_at, lp.last_accessed_at,
              t.slug AS topic_slug, t.title AS topic_title,
              m.slug AS module_slug, m.title AS module_title,
              p.slug AS path_slug, p.title AS path_title
       FROM learning_progress lp
       JOIN learning_topics t ON t.id = lp.topic_id AND t.is_active = 1
       JOIN learning_modules m ON m.id = t.module_id AND m.is_active = 1
       JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
       WHERE lp.user_id = ?
       ORDER BY lp.last_accessed_at DESC`,
      [req.user.id]
    );

    const courses = courseProgress.map((c) => {
      const total = Number(c.total_topics || 0);
      const completed = Number(c.completed_topics || 0);
      return {
        ...c,
        total_topics: total,
        completed_topics: completed,
        completion_percent: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    });

    const completedTopics = recentTopics.filter((t) => t.status === "completed");
    const inProgressTopics = recentTopics.filter((t) => t.status !== "completed");
    const quizResults = recentTopics.filter((t) => t.quiz_score !== null);

    res.json({
      success: true,
      summary: {
        enrolled_courses: courses.length,
        completed_topics_count: completedTopics.length,
        in_progress_count: inProgressTopics.length,
        quizzes_passed_count: recentTopics.filter((t) => Boolean(t.quiz_passed)).length
      },
      courses,
      continueLearning: inProgressTopics[0] || recentTopics[0] || null,
      completedTopics,
      inProgressTopics,
      quizResults
    });
  } catch (error) {
    next(error);
  }
});

// ---------------- Admin Learning Hub Management ----------------

router.post("/admin/paths", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const title = sanitizeText(req.body?.title);
    const slug = sanitizeText(req.body?.slug) || makeSlug(title);
    const description = sanitizeText(req.body?.description);
    const icon = sanitizeText(req.body?.icon).slice(0, 20) || "📚";
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;

    if (!isWithinLength(title, 2, 150)) {
      return res.status(400).json({ success: false, message: "Domain title must be 2 to 150 characters." });
    }
    if (!SLUG_REGEX.test(slug)) {
      return res.status(400).json({ success: false, message: "Slug must contain lowercase letters, numbers, and hyphens only." });
    }
    if (!isWithinLength(description, 5, 2000)) {
      return res.status(400).json({ success: false, message: "Description must be 5 to 2000 characters." });
    }

    const [result] = await pool.query(
      "INSERT INTO learning_paths (slug, title, description, icon, sort_order) VALUES (?, ?, ?, ?, ?)",
      [slug, title, description, icon, sortOrder]
    );
    res.status(201).json({ success: true, id: result.insertId, slug, message: "Learning domain created." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "A learning domain with this slug already exists." });
    }
    next(error);
  }
});

router.put("/admin/paths/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Invalid domain ID." });

    const title = sanitizeText(req.body?.title);
    const description = sanitizeText(req.body?.description);
    const icon = sanitizeText(req.body?.icon).slice(0, 20) || "📚";
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;
    const isActive = req.body?.is_active === undefined ? 1 : (req.body.is_active ? 1 : 0);

    if (!isWithinLength(title, 2, 150) || !isWithinLength(description, 5, 2000)) {
      return res.status(400).json({ success: false, message: "Valid title and description are required." });
    }

    const [result] = await pool.query(
      "UPDATE learning_paths SET title = ?, description = ?, icon = ?, sort_order = ?, is_active = ? WHERE id = ?",
      [title, description, icon, sortOrder, isActive, id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Learning domain not found." });
    res.json({ success: true, message: "Learning domain updated." });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/paths/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Invalid domain ID." });
    const [result] = await pool.query("UPDATE learning_paths SET is_active = 0 WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Learning domain not found." });
    res.json({ success: true, message: "Learning domain deactivated." });
  } catch (error) {
    next(error);
  }
});

router.post("/admin/modules", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const pathId = parsePositiveInt(req.body?.path_id);
    const title = sanitizeText(req.body?.title);
    const slug = sanitizeText(req.body?.slug) || makeSlug(title);
    const description = sanitizeText(req.body?.description);
    const icon = sanitizeText(req.body?.icon).slice(0, 20) || "📘";
    const level = sanitizeText(req.body?.level) || "beginner";
    const estimatedHours = sanitizeText(req.body?.estimated_hours).slice(0, 60);
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;

    if (!pathId) return res.status(400).json({ success: false, message: "Valid path_id is required." });
    if (!isWithinLength(title, 2, 150) || !isWithinLength(description, 5, 2000)) {
      return res.status(400).json({ success: false, message: "Valid course title and description are required." });
    }
    if (!SLUG_REGEX.test(slug)) {
      return res.status(400).json({ success: false, message: "Invalid course slug." });
    }
    if (!isOneOf(level, ALLOWED_LEVELS)) {
      return res.status(400).json({ success: false, message: "Invalid course level." });
    }

    const [result] = await pool.query(
      `INSERT INTO learning_modules (path_id, slug, title, description, icon, level, estimated_hours, sort_order)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [pathId, slug, title, description, icon, level, estimatedHours, sortOrder]
    );
    res.status(201).json({ success: true, id: result.insertId, slug, message: "Course created." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "A course with this slug already exists." });
    }
    next(error);
  }
});

router.put("/admin/modules/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Invalid course ID." });

    const title = sanitizeText(req.body?.title);
    const description = sanitizeText(req.body?.description);
    const icon = sanitizeText(req.body?.icon).slice(0, 20) || "📘";
    const level = sanitizeText(req.body?.level) || "beginner";
    const estimatedHours = sanitizeText(req.body?.estimated_hours).slice(0, 60);
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;
    const isActive = req.body?.is_active === undefined ? 1 : (req.body.is_active ? 1 : 0);

    if (!isWithinLength(title, 2, 150) || !isWithinLength(description, 5, 2000) || !isOneOf(level, ALLOWED_LEVELS)) {
      return res.status(400).json({ success: false, message: "Valid title, description, and level are required." });
    }

    const [result] = await pool.query(
      `UPDATE learning_modules
       SET title = ?, description = ?, icon = ?, level = ?, estimated_hours = ?, sort_order = ?, is_active = ?
       WHERE id = ?`,
      [title, description, icon, level, estimatedHours, sortOrder, isActive, id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Course not found." });
    res.json({ success: true, message: "Course updated." });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/modules/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Invalid course ID." });
    const [result] = await pool.query("UPDATE learning_modules SET is_active = 0 WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Course not found." });
    res.json({ success: true, message: "Course deactivated." });
  } catch (error) {
    next(error);
  }
});

router.post("/admin/topics", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const moduleId = parsePositiveInt(req.body?.module_id);
    const title = sanitizeText(req.body?.title);
    const slug = sanitizeText(req.body?.slug) || makeSlug(title);
    const unitName = sanitizeText(req.body?.unit_name).slice(0, 150) || "Core Concepts";
    const objectives = sanitizeText(req.body?.objectives);
    const explanation = sanitizeText(req.body?.explanation);
    const writtenNotes = sanitizeText(req.body?.written_notes) || explanation;
    const practicalExample = sanitizeText(req.body?.practical_example);
    const codeExample = typeof req.body?.code_example === "string" ? req.body.code_example.slice(0, 8000) : "";
    const realWorldUseCase = sanitizeText(req.body?.real_world_use_case);
    const practiceExercise = sanitizeText(req.body?.practice_exercise);
    const quizQuestion = sanitizeText(req.body?.quiz_question);
    const quizOptions = Array.isArray(req.body?.quiz_options)
      ? req.body.quiz_options.map((o) => sanitizeText(o)).filter(Boolean).slice(0, 6)
      : [];
    const quizAnswerIndex = Number(req.body?.quiz_answer_index ?? 0);
    const estimatedMinutes = Math.max(5, Math.min(240, Number(req.body?.estimated_minutes || 15)));
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;

    if (!moduleId || !isWithinLength(title, 2, 180) || !SLUG_REGEX.test(slug)) {
      return res.status(400).json({ success: false, message: "Valid module_id, title, and slug are required." });
    }
    if (!objectives || !explanation || !practicalExample || !realWorldUseCase || !practiceExercise || !quizQuestion) {
      return res.status(400).json({ success: false, message: "All lesson sections and quiz question are required." });
    }
    if (quizOptions.length < 2 || !Number.isInteger(quizAnswerIndex) || quizAnswerIndex < 0 || quizAnswerIndex >= quizOptions.length) {
      return res.status(400).json({ success: false, message: "Provide at least 2 quiz options and a valid quiz_answer_index." });
    }

    const [result] = await pool.query(
      `INSERT INTO learning_topics (
        module_id, slug, title, unit_name, sort_order, objectives, explanation, written_notes,
        practical_example, code_example, real_world_use_case, practice_exercise,
        quiz_question, quiz_options, quiz_answer_index, estimated_minutes
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        moduleId, slug, title, unitName, sortOrder, objectives, explanation, writtenNotes,
        practicalExample, codeExample, realWorldUseCase, practiceExercise,
        quizQuestion, JSON.stringify(quizOptions), quizAnswerIndex, estimatedMinutes
      ]
    );

    res.status(201).json({ success: true, id: result.insertId, slug, message: "Lesson topic created." });
  } catch (error) {
    if (error.code === "ER_DUP_ENTRY") {
      return res.status(409).json({ success: false, message: "A lesson topic with this slug already exists." });
    }
    next(error);
  }
});

router.put("/admin/topics/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Invalid topic ID." });

    const title = sanitizeText(req.body?.title);
    const unitName = sanitizeText(req.body?.unit_name).slice(0, 150) || "Core Concepts";
    const objectives = sanitizeText(req.body?.objectives);
    const explanation = sanitizeText(req.body?.explanation);
    const writtenNotes = sanitizeText(req.body?.written_notes) || explanation;
    const practicalExample = sanitizeText(req.body?.practical_example);
    const codeExample = typeof req.body?.code_example === "string" ? req.body.code_example.slice(0, 8000) : "";
    const realWorldUseCase = sanitizeText(req.body?.real_world_use_case);
    const practiceExercise = sanitizeText(req.body?.practice_exercise);
    const quizQuestion = sanitizeText(req.body?.quiz_question);
    const quizOptions = Array.isArray(req.body?.quiz_options)
      ? req.body.quiz_options.map((o) => sanitizeText(o)).filter(Boolean).slice(0, 6)
      : [];
    const quizAnswerIndex = Number(req.body?.quiz_answer_index ?? 0);
    const estimatedMinutes = Math.max(5, Math.min(240, Number(req.body?.estimated_minutes || 15)));
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;
    const isActive = req.body?.is_active === undefined ? 1 : (req.body.is_active ? 1 : 0);

    if (!isWithinLength(title, 2, 180) || !objectives || !explanation || !practicalExample || !realWorldUseCase || !practiceExercise || !quizQuestion) {
      return res.status(400).json({ success: false, message: "All lesson fields are required." });
    }
    if (quizOptions.length < 2 || !Number.isInteger(quizAnswerIndex) || quizAnswerIndex < 0 || quizAnswerIndex >= quizOptions.length) {
      return res.status(400).json({ success: false, message: "Valid quiz options and quiz_answer_index are required." });
    }

    const [result] = await pool.query(
      `UPDATE learning_topics SET
        title = ?, unit_name = ?, sort_order = ?, objectives = ?, explanation = ?, written_notes = ?,
        practical_example = ?, code_example = ?, real_world_use_case = ?, practice_exercise = ?,
        quiz_question = ?, quiz_options = ?, quiz_answer_index = ?, estimated_minutes = ?, is_active = ?
       WHERE id = ?`,
      [
        title, unitName, sortOrder, objectives, explanation, writtenNotes,
        practicalExample, codeExample, realWorldUseCase, practiceExercise,
        quizQuestion, JSON.stringify(quizOptions), quizAnswerIndex, estimatedMinutes, isActive, id
      ]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Lesson topic not found." });
    res.json({ success: true, message: "Lesson topic updated." });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/topics/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) return res.status(400).json({ success: false, message: "Invalid topic ID." });
    const [result] = await pool.query("UPDATE learning_topics SET is_active = 0 WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Lesson topic not found." });
    res.json({ success: true, message: "Lesson topic deactivated." });
  } catch (error) {
    next(error);
  }
});

router.get("/admin/topics/:id/videos/overrides", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const topicId = parsePositiveInt(req.params.id);
    if (!topicId) return res.status(400).json({ success: false, message: "Invalid topic ID." });
    const [rows] = await pool.query(
      "SELECT id, topic_id, youtube_video_id, action, custom_title, custom_channel, custom_thumbnail, sort_order, created_at FROM lesson_video_overrides WHERE topic_id = ? ORDER BY sort_order ASC, id ASC",
      [topicId]
    );
    res.json({ success: true, overrides: rows });
  } catch (error) {
    next(error);
  }
});

router.post("/admin/topics/:id/videos/overrides", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const topicId = parsePositiveInt(req.params.id);
    const youtubeVideoId = sanitizeText(req.body?.youtube_video_id);
    const action = sanitizeText(req.body?.action);
    const customTitle = sanitizeText(req.body?.custom_title).slice(0, 250);
    const customChannel = sanitizeText(req.body?.custom_channel).slice(0, 160);
    const customThumbnail = sanitizeText(req.body?.custom_thumbnail);
    const sortOrder = Number.isInteger(Number(req.body?.sort_order)) ? Number(req.body.sort_order) : 1;

    if (!topicId) return res.status(400).json({ success: false, message: "Invalid topic ID." });
    if (!VIDEO_ID_REGEX.test(youtubeVideoId)) {
      return res.status(400).json({ success: false, message: "Valid YouTube video ID is required." });
    }
    if (!isOneOf(action, ALLOWED_OVERRIDE_ACTIONS)) {
      return res.status(400).json({ success: false, message: "Action must be 'pin', 'hide', or 'replace'." });
    }
    if (!isValidHttpUrl(customThumbnail, 500)) {
      return res.status(400).json({ success: false, message: "Custom thumbnail must be a valid http/https URL." });
    }

    await pool.query(
      `INSERT INTO lesson_video_overrides (
        topic_id, youtube_video_id, action, custom_title, custom_channel, custom_thumbnail, sort_order, created_by
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        action = VALUES(action),
        custom_title = VALUES(custom_title),
        custom_channel = VALUES(custom_channel),
        custom_thumbnail = VALUES(custom_thumbnail),
        sort_order = VALUES(sort_order),
        created_by = VALUES(created_by)`,
      [topicId, youtubeVideoId, action, customTitle, customChannel, customThumbnail, sortOrder, req.user.id]
    );

    res.status(201).json({ success: true, message: `Video override (${action}) saved.` });
  } catch (error) {
    next(error);
  }
});

router.delete("/admin/videos/overrides/:overrideId", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const overrideId = parsePositiveInt(req.params.overrideId);
    if (!overrideId) return res.status(400).json({ success: false, message: "Invalid override ID." });
    const [result] = await pool.query("DELETE FROM lesson_video_overrides WHERE id = ?", [overrideId]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Video override not found." });
    res.json({ success: true, message: "Video override removed." });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

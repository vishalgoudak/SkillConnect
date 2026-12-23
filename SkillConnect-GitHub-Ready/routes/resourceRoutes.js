const express = require("express");
const pool = require("../config/db");
const { authenticateToken, optionalAuthenticateToken, requireAdmin } = require("../middleware/authMiddleware");
const {
  sanitizeText,
  isValidHttpUrl,
  parsePositiveInt,
  isWithinLength,
  parseOptionalDate,
  sanitizeSkillList,
  isOneOf
} = require("../middleware/validate");

const router = express.Router();
const allowedTypes = ["skill", "training", "internship", "job", "scheme"];
const allowedExperienceLevels = ["fresher", "entry", "intermediate", "advanced", "any"];
const allowedWorkModes = ["onsite", "remote", "hybrid", "online", "offline", "unspecified"];

const EXTENDED_FIELDS = [
  "organization_name",
  "logo_url",
  "industry",
  "responsibilities",
  "required_skills",
  "eligibility",
  "experience_level",
  "work_mode",
  "employment_type",
  "duration",
  "compensation",
  "is_paid",
  "certification_details",
  "batch_info",
  "start_date",
  "deadline_at",
  "contact_info",
  "source_name",
  "verified_at",
  "is_verified",
  "is_example"
];

function validateResourcePayload(body) {
  const type = sanitizeText(body?.type);
  const title = sanitizeText(body?.title);
  const description = sanitizeText(body?.description);
  const category = sanitizeText(body?.category);
  const location = sanitizeText(body?.location);
  const link_url = sanitizeText(body?.link_url);

  if (!allowedTypes.includes(type)) {
    return { error: "A valid resource type is required." };
  }
  if (!isWithinLength(title, 2, 180)) {
    return { error: "Title must be between 2 and 180 characters." };
  }
  if (!isWithinLength(description, 5, 5000)) {
    return { error: "Description must be between 5 and 5000 characters." };
  }
  if (category.length > 120) {
    return { error: "Category cannot exceed 120 characters." };
  }
  if (location.length > 180) {
    return { error: "Location cannot exceed 180 characters." };
  }
  if (!isValidHttpUrl(link_url, 500)) {
    return { error: "External link must be a valid http:// or https:// URL (max 500 characters)." };
  }

  const logo_url = sanitizeText(body?.logo_url);
  if (!isValidHttpUrl(logo_url, 500)) {
    return { error: "Logo URL must be a valid http:// or https:// URL (max 500 characters)." };
  }

  const experience_level = sanitizeText(body?.experience_level) || "any";
  if (!isOneOf(experience_level, allowedExperienceLevels)) {
    return { error: "Invalid experience level." };
  }

  const work_mode = sanitizeText(body?.work_mode) || "unspecified";
  if (!isOneOf(work_mode, allowedWorkModes)) {
    return { error: "Invalid work mode." };
  }

  const start_date = parseOptionalDate(body?.start_date);
  if (start_date === false) {
    return { error: "Start date must use YYYY-MM-DD format." };
  }

  const deadline_at = parseOptionalDate(body?.deadline_at);
  if (deadline_at === false) {
    return { error: "Application deadline must use YYYY-MM-DD format." };
  }

  const verified_at = parseOptionalDate(body?.verified_at);
  if (verified_at === false) {
    return { error: "Verified date must use YYYY-MM-DD format." };
  }

  const hasExtended = EXTENDED_FIELDS.some((key) => body && body[key] !== undefined);

  const extended = {
    organization_name: sanitizeText(body?.organization_name).slice(0, 180),
    logo_url,
    industry: sanitizeText(body?.industry).slice(0, 120),
    responsibilities: sanitizeText(body?.responsibilities).slice(0, 5000),
    required_skills: body?.required_skills !== undefined ? sanitizeSkillList(body.required_skills) : null,
    eligibility: sanitizeText(body?.eligibility).slice(0, 300),
    experience_level,
    work_mode,
    employment_type: sanitizeText(body?.employment_type).slice(0, 80),
    duration: sanitizeText(body?.duration).slice(0, 80),
    compensation: sanitizeText(body?.compensation).slice(0, 120),
    is_paid: body?.is_paid === null || body?.is_paid === undefined || body?.is_paid === ""
      ? null
      : (body.is_paid === true || body.is_paid === 1 || body.is_paid === "1" || body.is_paid === "paid" ? 1 : 0),
    certification_details: sanitizeText(body?.certification_details).slice(0, 300),
    batch_info: sanitizeText(body?.batch_info).slice(0, 200),
    start_date,
    deadline_at,
    contact_info: sanitizeText(body?.contact_info).slice(0, 240),
    source_name: sanitizeText(body?.source_name).slice(0, 150) || "SkillConnect",
    verified_at,
    is_verified: body?.is_verified ? 1 : 0,
    is_example: body?.is_example ? 1 : 0
  };

  return {
    data: { type, title, description, category, location, link_url },
    extended,
    hasExtended
  };
}

function parseSkillsColumn(raw) {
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

function computeIsExpired(deadlineAt) {
  if (!deadlineAt) return false;
  const today = new Date().toISOString().slice(0, 10);
  const dateStr = deadlineAt instanceof Date ? deadlineAt.toISOString().slice(0, 10) : String(deadlineAt).slice(0, 10);
  return dateStr < today;
}

async function attachExtendedMetadata(rows) {
  if (!rows.length) return rows;
  const ids = rows.map((r) => r.id).filter(Boolean);
  if (!ids.length) return rows;

  try {
    const placeholders = ids.map(() => "?").join(",");
    const [metaRows] = await pool.query(
      `SELECT id, organization_name, logo_url, industry, responsibilities, required_skills,
              eligibility, experience_level, work_mode, employment_type, duration, compensation,
              is_paid, certification_details, batch_info, start_date, deadline_at, contact_info,
              source_name, verified_at, is_verified, is_example
       FROM resources
       WHERE id IN (${placeholders})`,
      ids
    );
    if (!metaRows.length) return rows;

    const byId = new Map(metaRows.map((m) => [m.id, m]));
    return rows.map((row) => {
      const meta = byId.get(row.id);
      if (!meta) return row;
      return {
        ...row,
        ...meta,
        required_skills: parseSkillsColumn(meta.required_skills),
        is_expired: computeIsExpired(meta.deadline_at)
      };
    });
  } catch {
    return rows;
  }
}

async function persistExtendedMetadata(resourceId, extended) {
  await pool.query(
    `UPDATE resources SET
      organization_name = ?, logo_url = ?, industry = ?, responsibilities = ?, required_skills = ?,
      eligibility = ?, experience_level = ?, work_mode = ?, employment_type = ?, duration = ?,
      compensation = ?, is_paid = ?, certification_details = ?, batch_info = ?, start_date = ?,
      deadline_at = ?, contact_info = ?, source_name = ?, verified_at = ?, is_verified = ?, is_example = ?
     WHERE id = ?`,
    [
      extended.organization_name,
      extended.logo_url,
      extended.industry,
      extended.responsibilities || null,
      extended.required_skills ? JSON.stringify(extended.required_skills) : null,
      extended.eligibility,
      extended.experience_level,
      extended.work_mode,
      extended.employment_type,
      extended.duration,
      extended.compensation,
      extended.is_paid,
      extended.certification_details,
      extended.batch_info,
      extended.start_date,
      extended.deadline_at,
      extended.contact_info,
      extended.source_name,
      extended.verified_at,
      extended.is_verified,
      extended.is_example,
      resourceId
    ]
  );
}

router.get("/", optionalAuthenticateToken, async (req, res, next) => {
  try {
    const {
      type,
      search,
      category,
      location,
      work_mode,
      experience_level,
      industry,
      is_paid,
      duration,
      organization,
      include_inactive
    } = req.query;

    if (type && !allowedTypes.includes(type)) {
      return res.status(400).json({ success: false, message: "Invalid resource type." });
    }
    if (work_mode && work_mode !== "all" && !allowedWorkModes.includes(work_mode)) {
      return res.status(400).json({ success: false, message: "Invalid work mode filter." });
    }
    if (experience_level && experience_level !== "all" && !allowedExperienceLevels.includes(experience_level)) {
      return res.status(400).json({ success: false, message: "Invalid experience level filter." });
    }

    const showInactive = include_inactive === "1" && req.user?.role === "admin";
    let sql = showInactive
      ? "SELECT id, type, title, description, category, location, link_url, is_active, created_at FROM resources WHERE 1=1"
      : "SELECT id, type, title, description, category, location, link_url, created_at FROM resources WHERE is_active = 1";
    const params = [];

    if (type) {
      sql += " AND type = ?";
      params.push(type);
    }
    if (category && category.toLowerCase() !== "all") {
      sql += " AND category = ?";
      params.push(sanitizeText(category).slice(0, 120));
    }
    if (location && location.toLowerCase() !== "all") {
      sql += " AND location = ?";
      params.push(sanitizeText(location).slice(0, 180));
    }
    if (search) {
      sql += " AND (title LIKE ? OR description LIKE ? OR category LIKE ? OR location LIKE ?)";
      const term = `%${String(search).trim().slice(0, 120)}%`;
      params.push(term, term, term, term);
    }

    sql += " ORDER BY created_at DESC";
    const [baseRows] = await pool.query(sql, params);

    // Also match extended fields (organization_name, industry, required_skills) on migrated DBs
    let combinedBaseRows = baseRows;
    if (search) {
      try {
        let extSql = showInactive
          ? "SELECT id, type, title, description, category, location, link_url, is_active, created_at FROM resources WHERE 1=1"
          : "SELECT id, type, title, description, category, location, link_url, created_at FROM resources WHERE is_active = 1";
        const extParams = [];
        if (type) {
          extSql += " AND type = ?";
          extParams.push(type);
        }
        if (category && category.toLowerCase() !== "all") {
          extSql += " AND category = ?";
          extParams.push(sanitizeText(category).slice(0, 120));
        }
        if (location && location.toLowerCase() !== "all") {
          extSql += " AND location = ?";
          extParams.push(sanitizeText(location).slice(0, 180));
        }
        const term = `%${String(search).trim().slice(0, 120)}%`;
        extSql += " AND (organization_name LIKE ? OR industry LIKE ? OR CAST(required_skills AS CHAR) LIKE ?) ORDER BY created_at DESC";
        extParams.push(term, term, term);

        const [extMatches] = await pool.query(extSql, extParams);
        if (extMatches.length) {
          const seenIds = new Set(combinedBaseRows.map((r) => r.id));
          combinedBaseRows = [...combinedBaseRows, ...extMatches.filter((r) => !seenIds.has(r.id))];
        }
      } catch {
        // Optional extended search skipped on non-migrated/mocked schemas
      }
    }

    let resources = await attachExtendedMetadata(combinedBaseRows);

    if (work_mode && work_mode !== "all") {
      resources = resources.filter((r) => (r.work_mode || "unspecified") === work_mode);
    }
    if (experience_level && experience_level !== "all") {
      resources = resources.filter((r) => (r.experience_level || "any") === experience_level);
    }
    if (industry && industry.toLowerCase() !== "all") {
      const indLower = sanitizeText(industry).toLowerCase();
      resources = resources.filter((r) => (r.industry || "").toLowerCase() === indLower);
    }
    if (duration && duration.toLowerCase() !== "all") {
      const durLower = sanitizeText(duration).toLowerCase();
      resources = resources.filter((r) => (r.duration || "").toLowerCase().includes(durLower));
    }
    if (organization) {
      const orgLower = sanitizeText(organization).toLowerCase();
      resources = resources.filter((r) => (r.organization_name || "").toLowerCase().includes(orgLower));
    }
    if (is_paid === "1" || is_paid === "paid") {
      resources = resources.filter((r) => r.is_paid === 1);
    } else if (is_paid === "0" || is_paid === "free" || is_paid === "unpaid") {
      resources = resources.filter((r) => r.is_paid === 0);
    }

    res.json({ success: true, resources });
  } catch (error) {
    next(error);
  }
});

router.get("/filters", async (_req, res, next) => {
  try {
    const [catRows] = await pool.query(
      "SELECT DISTINCT category FROM resources WHERE is_active = 1 AND category <> '' ORDER BY category ASC"
    );
    const [locRows] = await pool.query(
      "SELECT DISTINCT location FROM resources WHERE is_active = 1 AND location <> '' ORDER BY location ASC"
    );

    let industries = [];
    let durations = [];
    try {
      const [indRows] = await pool.query(
        "SELECT DISTINCT industry FROM resources WHERE is_active = 1 AND industry <> '' ORDER BY industry ASC"
      );
      const [durRows] = await pool.query(
        "SELECT DISTINCT duration FROM resources WHERE is_active = 1 AND duration <> '' ORDER BY duration ASC"
      );
      industries = indRows.map((r) => r.industry);
      durations = durRows.map((r) => r.duration);
    } catch {
      // Optional columns not yet migrated
    }

    res.json({
      success: true,
      categories: catRows.map((r) => r.category),
      locations: locRows.map((r) => r.location),
      industries,
      durations
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id/recommended-learning", async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid resource ID." });
    }

    const [rows] = await pool.query(
      "SELECT id, type, title, category, description FROM resources WHERE id = ? AND is_active = 1 LIMIT 1",
      [id]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Resource not found." });
    }
    const [enriched] = await attachExtendedMetadata(rows);
    const skills = Array.isArray(enriched.required_skills) ? enriched.required_skills : [];
    const terms = [...new Set([...skills, enriched.category, enriched.title].map((s) => sanitizeText(s).toLowerCase()).filter(Boolean))];

    const [modules] = await pool.query(
      `SELECT m.id, m.slug, m.title, m.description, m.icon, m.level, m.estimated_hours,
              p.slug AS path_slug, p.title AS path_title
       FROM learning_modules m
       JOIN learning_paths p ON p.id = m.path_id AND p.is_active = 1
       WHERE m.is_active = 1
       ORDER BY p.sort_order ASC, m.sort_order ASC`
    );

    const matchedCourses = modules
      .map((mod) => {
        const modTitle = String(mod.title || "").toLowerCase();
        const pathTitle = String(mod.path_title || "").toLowerCase();
        const modDesc = String(mod.description || "").toLowerCase();
        const matchedSkills = skills.filter((skill) => {
          const sk = String(skill).toLowerCase();
          return modTitle.includes(sk) || sk.includes(modTitle) || pathTitle.includes(sk) || modDesc.includes(sk);
        });
        const keywordHit = terms.some((t) => modTitle.includes(t) || pathTitle.includes(t));
        const score = matchedSkills.length * 3 + (keywordHit ? 1 : 0);
        return { ...mod, matched_skills: matchedSkills, relevance_score: score };
      })
      .filter((m) => m.relevance_score > 0)
      .sort((a, b) => b.relevance_score - a.relevance_score)
      .slice(0, 6);

    let starterTopics = [];
    if (matchedCourses.length) {
      const modIds = matchedCourses.map((c) => c.id);
      const placeholders = modIds.map(() => "?").join(",");
      const [topicRows] = await pool.query(
        `SELECT t.id, t.module_id, t.slug, t.title, t.estimated_minutes, m.slug AS module_slug, m.title AS module_title
         FROM learning_topics t
         JOIN learning_modules m ON m.id = t.module_id
         WHERE t.is_active = 1 AND t.module_id IN (${placeholders})
         ORDER BY t.sort_order ASC
         LIMIT 6`,
        modIds
      );
      starterTopics = topicRows;
    }

    res.json({
      success: true,
      resourceId: id,
      requiredSkills: skills,
      recommendedCourses: matchedCourses,
      recommendedTopics: starterTopics
    });
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid resource ID." });
    }
    const [rows] = await pool.query(
      "SELECT id, type, title, description, category, location, link_url, created_at FROM resources WHERE id = ? AND is_active = 1",
      [id]
    );
    if (!rows.length) {
      return res.status(404).json({ success: false, message: "Resource not found." });
    }
    const [enriched] = await attachExtendedMetadata(rows);
    res.json({ success: true, resource: enriched });
  } catch (error) {
    next(error);
  }
});

router.post("/", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const { error, data, extended, hasExtended } = validateResourcePayload(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }

    const [result] = await pool.query(
      "INSERT INTO resources (type, title, description, category, location, link_url, created_by) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [data.type, data.title, data.description, data.category, data.location, data.link_url, req.user.id]
    );

    if (hasExtended) {
      await persistExtendedMetadata(result.insertId, extended);
    }

    res.status(201).json({ success: true, id: result.insertId, message: "Resource created." });
  } catch (error) {
    next(error);
  }
});

router.put("/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid resource ID." });
    }

    const { error, data, extended, hasExtended } = validateResourcePayload(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error });
    }
    const is_active = req.body?.is_active === undefined ? 1 : (req.body.is_active ? 1 : 0);

    const [result] = await pool.query(
      "UPDATE resources SET type=?, title=?, description=?, category=?, location=?, link_url=?, is_active=? WHERE id=?",
      [data.type, data.title, data.description, data.category, data.location, data.link_url, is_active, id]
    );
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Resource not found." });

    if (hasExtended) {
      await persistExtendedMetadata(id, extended);
    }

    res.json({ success: true, message: "Resource updated." });
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", authenticateToken, requireAdmin, async (req, res, next) => {
  try {
    const id = parsePositiveInt(req.params.id);
    if (!id) {
      return res.status(400).json({ success: false, message: "Invalid resource ID." });
    }

    const [result] = await pool.query("UPDATE resources SET is_active = 0 WHERE id = ?", [id]);
    if (!result.affectedRows) return res.status(404).json({ success: false, message: "Resource not found." });
    res.json({ success: true, message: "Resource deactivated." });
  } catch (error) {
    next(error);
  }
});

module.exports = router;

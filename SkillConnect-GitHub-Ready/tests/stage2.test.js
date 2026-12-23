const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = process.env.JWT_SECRET || "test_stage2_secret_key";
delete process.env.YOUTUBE_API_KEY;

const validate = require("../middleware/validate");
const LEARNING_SEED = require("../scripts/seedLearningData");
const { STARTER_RESOURCES } = require("../scripts/seedPortalData");
const youtubeService = require("../services/youtubeService");
const pool = require("../config/db");

const sampleResources = [
  {
    id: 1,
    type: "job",
    title: "Junior Web Developer",
    description: "Entry-level web developer",
    category: "Web Technology",
    location: "Remote / Local",
    link_url: "",
    is_active: 1,
    organization_name: "Example Tech Studio (Demo)",
    logo_url: "",
    industry: "Software & IT",
    responsibilities: "Build UI",
    required_skills: JSON.stringify(["HTML", "CSS", "JavaScript"]),
    eligibility: "Graduates",
    experience_level: "fresher",
    work_mode: "hybrid",
    employment_type: "Full-time",
    duration: "",
    compensation: "Example",
    is_paid: 1,
    certification_details: "",
    batch_info: "",
    start_date: null,
    deadline_at: "2099-12-31",
    contact_info: "",
    source_name: "SkillConnect Example Listing",
    verified_at: null,
    is_verified: 0,
    is_example: 1
  },
  {
    id: 2,
    type: "job",
    title: "Expired Role",
    description: "Past deadline job",
    category: "Software",
    location: "Local",
    link_url: "",
    is_active: 1,
    organization_name: "Example Org (Demo)",
    logo_url: "",
    industry: "Software",
    responsibilities: "",
    required_skills: JSON.stringify(["SQL"]),
    eligibility: "",
    experience_level: "entry",
    work_mode: "onsite",
    employment_type: "Full-time",
    duration: "",
    compensation: "",
    is_paid: 1,
    certification_details: "",
    batch_info: "",
    start_date: null,
    deadline_at: "2020-01-01",
    contact_info: "",
    source_name: "SkillConnect Example Listing",
    verified_at: null,
    is_verified: 0,
    is_example: 1
  },
  {
    id: 3,
    type: "training",
    title: "Solar Technology",
    description: "Solar PV installation and maintenance.",
    category: "Green Energy",
    location: "Local",
    link_url: "",
    is_active: 1,
    organization_name: "Example Green Skills Academy (Demo)",
    logo_url: "",
    industry: "Green Energy",
    responsibilities: "Hands-on PV lab",
    required_skills: JSON.stringify(["Solar PV Basics"]),
    eligibility: "10+2 or ITI",
    experience_level: "entry",
    work_mode: "hybrid",
    employment_type: "Vocational Course",
    duration: "6 Weeks",
    compensation: "Free (Demo)",
    is_paid: 0,
    certification_details: "Example certificate",
    batch_info: "Weekend Batch",
    start_date: null,
    deadline_at: "2099-12-31",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    verified_at: null,
    is_verified: 0,
    is_example: 1
  },
  {
    id: 4,
    type: "internship",
    title: "Web Development Intern",
    description: "Hands-on web development internship.",
    category: "Web Development",
    location: "Remote",
    link_url: "",
    is_active: 1,
    organization_name: "Example Web Lab (Demo)",
    logo_url: "",
    industry: "Software Development",
    responsibilities: "Build pages and REST APIs",
    required_skills: JSON.stringify(["HTML", "CSS", "JavaScript", "React"]),
    eligibility: "Learners",
    experience_level: "fresher",
    work_mode: "remote",
    employment_type: "Internship",
    duration: "3 Months",
    compensation: "Example Stipend",
    is_paid: 1,
    certification_details: "",
    batch_info: "",
    start_date: null,
    deadline_at: "2099-12-31",
    contact_info: "",
    source_name: "SkillConnect Example Listing",
    verified_at: null,
    is_verified: 0,
    is_example: 1
  }
];

const samplePaths = [
  { id: 1, slug: "web-development", title: "Web Development", description: "Web path", icon: "🌐", sort_order: 1, module_count: 1, topic_count: 2 }
];
const sampleModules = [
  { id: 10, path_id: 1, slug: "html", title: "HTML", description: "HTML course", icon: "📄", level: "beginner", estimated_hours: "3 hours", sort_order: 1, path_slug: "web-development", path_title: "Web Development", topic_count: 2 },
  { id: 11, path_id: 1, slug: "react", title: "React", description: "React components and state", icon: "⚛️", level: "intermediate", estimated_hours: "4 hours", sort_order: 4, path_slug: "web-development", path_title: "Web Development", topic_count: 1 }
];
const sampleTopics = [
  {
    id: 100,
    module_id: 10,
    slug: "html-introduction",
    title: "Introduction to HTML",
    unit_name: "Core Concepts",
    sort_order: 1,
    objectives: "Learn HTML basics",
    explanation: "HTML structures web pages.",
    written_notes: "Use semantic tags.",
    practical_example: "Job card markup",
    code_example: "<h1>SkillConnect</h1>",
    real_world_use_case: "Websites",
    practice_exercise: "Create index.html",
    quiz_question: "What does HTML stand for?",
    quiz_options: JSON.stringify(["HyperText Markup Language", "Other"]),
    quiz_answer_index: 0,
    estimated_minutes: 15,
    module_slug: "html",
    module_title: "HTML",
    path_slug: "web-development",
    path_title: "Web Development"
  },
  {
    id: 101,
    module_id: 10,
    slug: "html-document-structure",
    title: "HTML Document Structure",
    unit_name: "Core Concepts",
    sort_order: 2,
    objectives: "HTML5 boilerplate",
    explanation: "Use head and body.",
    written_notes: "Include viewport meta.",
    practical_example: "Responsive page head",
    code_example: "<!DOCTYPE html>",
    real_world_use_case: "SEO",
    practice_exercise: "Write boilerplate",
    quiz_question: "Where does title go?",
    quiz_options: JSON.stringify(["body", "head"]),
    quiz_answer_index: 1,
    estimated_minutes: 15,
    module_slug: "html",
    module_title: "HTML",
    path_slug: "web-development",
    path_title: "Web Development"
  }
];
const savedRows = [];
const progressRows = [];
const trainingRegRows = [];
const reportRows = [];

const originalQuery = pool.query.bind(pool);
pool.query = async (sql, params = []) => {
  const s = String(sql).trim();
  const sUpper = s.toUpperCase();

  if (s === "SELECT 1") return [[{ 1: 1 }]];

  if (s.startsWith("SELECT id, type, title, description, category, location, link_url, created_at FROM resources WHERE is_active = 1")) {
    return [sampleResources.filter((r) => r.is_active === 1).map(({ id, type, title, description, category, location, link_url }) => ({
      id, type, title, description, category, location, link_url, created_at: "2026-12-22"
    }))];
  }
  if (s.startsWith("SELECT id, organization_name, logo_url")) {
    const ids = params.map(Number);
    return [sampleResources.filter((r) => ids.includes(r.id))];
  }
  if (s.startsWith("SELECT id, type, title, category, description FROM resources WHERE id = ?")) {
    const found = sampleResources.find((r) => r.id === Number(params[0]) && r.is_active === 1);
    return [found ? [found] : []];
  }
  if (s.startsWith("SELECT id, type FROM resources WHERE id = ?")) {
    const found = sampleResources.find((r) => r.id === Number(params[0]) && r.is_active === 1);
    return [found ? [{ id: found.id, type: found.type }] : []];
  }
  if (s.startsWith("SELECT id, type, title, deadline_at FROM resources WHERE id = ?")) {
    const found = sampleResources.find((r) => r.id === Number(params[0]) && r.is_active === 1 && r.type === "training");
    return [found ? [found] : []];
  }
  if (s.startsWith("SELECT id FROM resources WHERE id = ? AND is_active = 1")) {
    const found = sampleResources.find((r) => r.id === Number(params[0]) && r.is_active === 1);
    return [found ? [{ id: found.id }] : []];
  }
  if (s.startsWith("SELECT deadline_at FROM resources WHERE id = ?")) {
    const found = sampleResources.find((r) => r.id === Number(params[0]));
    return [found ? [{ deadline_at: found.deadline_at }] : []];
  }
  if (s.startsWith("INSERT INTO resources")) {
    const newId = sampleResources.length + 1;
    sampleResources.push({
      id: newId,
      type: params[0],
      title: params[1],
      description: params[2],
      category: params[3],
      location: params[4],
      link_url: params[5],
      is_active: 1
    });
    return [{ insertId: newId }];
  }
  if (s.startsWith("UPDATE resources SET\n      organization_name")) {
    const id = Number(params[21]);
    const item = sampleResources.find((r) => r.id === id);
    if (item) {
      item.organization_name = params[0];
      item.work_mode = params[7];
      item.experience_level = params[6];
      item.deadline_at = params[15];
    }
    return [{ affectedRows: item ? 1 : 0 }];
  }
  if (s.startsWith("INSERT INTO applications")) {
    return [{ insertId: 501 }];
  }

  // Learning Hub queries
  if (sUpper.includes("FROM LEARNING_PATHS P") && sUpper.includes("GROUP BY P.ID")) {
    return [samplePaths];
  }
  if (s.startsWith("SELECT id, slug, title, description, icon, sort_order FROM learning_paths WHERE slug = ?")) {
    const p = samplePaths.find((x) => x.slug === params[0]);
    return [p ? [p] : []];
  }
  if (sUpper.includes("FROM LEARNING_MODULES M") && sUpper.includes("WHERE M.PATH_ID = ?")) {
    return [sampleModules.filter((m) => m.path_id === Number(params[0]))];
  }
  if (sUpper.includes("FROM LEARNING_MODULES M") && sUpper.includes("WHERE M.SLUG = ?")) {
    const m = sampleModules.find((x) => x.slug === params[0]);
    return [m ? [m] : []];
  }
  if (sUpper.includes("FROM LEARNING_MODULES M") && sUpper.includes("WHERE M.IS_ACTIVE = 1") && !sUpper.includes("HAVING")) {
    return [sampleModules];
  }
  if (s.startsWith("SELECT id, module_id, slug, title, unit_name")) {
    return [sampleTopics.filter((t) => t.module_id === Number(params[0]))];
  }
  if (s.startsWith("SELECT t.*, m.slug AS module_slug")) {
    const t = sampleTopics.find((x) => x.slug === params[0]);
    return [t ? [t] : []];
  }
  if (s.startsWith("SELECT id, slug, title, sort_order")) {
    return [sampleTopics.filter((t) => t.module_id === Number(params[0]))];
  }
  if (s.startsWith("SELECT t.id, t.title, m.title AS module_title")) {
    const t = sampleTopics.find((x) => x.id === Number(params[0]));
    return [t ? [{ id: t.id, title: t.title, module_title: t.module_title }] : []];
  }
  if (s.startsWith("SELECT t.id, t.module_id, t.slug, t.title, t.estimated_minutes")) {
    return [sampleTopics.slice(0, 2)];
  }
  if (s.startsWith("SELECT id, quiz_answer_index FROM learning_topics")) {
    const t = sampleTopics.find((x) => x.id === Number(params[0]));
    return [t ? [{ id: t.id, quiz_answer_index: t.quiz_answer_index }] : []];
  }
  if (s.startsWith("SELECT id FROM learning_topics WHERE id = ?")) {
    const t = sampleTopics.find((x) => x.id === Number(params[0]));
    return [t ? [{ id: t.id }] : []];
  }
  if (s.startsWith("INSERT INTO learning_progress")) {
    const existing = progressRows.find((r) => r.user_id === params[0] && r.topic_id === params[1]);
    if (existing) {
      existing.status = params[2];
      existing.quiz_passed = params[3];
      existing.quiz_score = params[4];
      existing.selected_answer_index = params[5];
    } else {
      progressRows.push({
        user_id: params[0],
        topic_id: params[1],
        status: params[2],
        quiz_passed: params[3],
        quiz_score: params[4],
        selected_answer_index: params[5],
        completed_at: "2026-12-22",
        last_accessed_at: "2026-12-22"
      });
    }
    return [{ affectedRows: 1 }];
  }
  if (sUpper.includes("FROM LEARNING_PROGRESS LP") && sUpper.includes("WHERE LP.USER_ID = ?")) {
    const userProg = progressRows
      .filter((p) => p.user_id === params[0])
      .map((p) => {
        const t = sampleTopics.find((x) => x.id === p.topic_id);
        return {
          ...p,
          topic_slug: t?.slug,
          topic_title: t?.title,
          module_id: t?.module_id,
          module_slug: t?.module_slug,
          module_title: t?.module_title,
          path_slug: t?.path_slug,
          path_title: t?.path_title
        };
      });
    return [userProg];
  }
  if (s.startsWith("SELECT id, youtube_video_id, action")) {
    return [[{ id: 1, youtube_video_id: "dQw4w9WgXcQ", action: "pin", custom_title: "HTML Intro Curated", custom_channel: "Curated", custom_thumbnail: "", sort_order: 1 }]];
  }

  // Saved items
  if (s.startsWith("INSERT IGNORE INTO saved_items")) {
    const exists = savedRows.some((r) => r.user_id === params[0] && r.item_type === params[1] && r.item_id === params[2]);
    if (!exists) savedRows.push({ id: savedRows.length + 1, user_id: params[0], item_type: params[1], item_id: params[2], created_at: "2026-12-22" });
    return [{ insertId: savedRows.length }];
  }
  if (s.startsWith("DELETE FROM saved_items")) {
    const idx = savedRows.findIndex((r) => r.user_id === params[0] && r.item_type === params[1] && r.item_id === Number(params[2]));
    if (idx === -1) return [{ affectedRows: 0 }];
    savedRows.splice(idx, 1);
    return [{ affectedRows: 1 }];
  }
  if (sUpper.includes("FROM SAVED_ITEMS S") && sUpper.includes("S.ITEM_TYPE = 'TOPIC'")) {
    return [savedRows.filter((r) => r.user_id === params[0] && r.item_type === "topic").map((r) => ({ saved_id: r.id, saved_at: r.created_at, topic_id: r.item_id, topic_slug: "html-introduction", topic_title: "Introduction to HTML" }))];
  }
  if (sUpper.includes("FROM SAVED_ITEMS S") && sUpper.includes("S.ITEM_TYPE = 'RESOURCE'")) {
    return [savedRows.filter((r) => r.user_id === params[0] && r.item_type === "resource").map((r) => ({ saved_id: r.id, saved_at: r.created_at, ...sampleResources[0] }))];
  }
  if (s.startsWith("SELECT item_type, item_id, created_at")) {
    return [savedRows.filter((r) => r.user_id === params[0])];
  }

  // Training registrations
  if (s.startsWith("INSERT INTO training_registrations")) {
    const dup = trainingRegRows.some((r) => r.user_id === params[0] && r.resource_id === params[1]);
    if (dup) {
      const err = new Error("Duplicate");
      err.code = "ER_DUP_ENTRY";
      throw err;
    }
    const row = { id: trainingRegRows.length + 1, user_id: params[0], resource_id: params[1], full_name: params[2], phone: params[3], preferred_batch: params[4], notes: params[5], status: "registered", created_at: "2026-12-22" };
    trainingRegRows.push(row);
    return [{ insertId: row.id }];
  }
  if (sUpper.includes("FROM TRAINING_REGISTRATIONS TR") && sUpper.includes("WHERE TR.USER_ID = ?")) {
    return [trainingRegRows.filter((r) => r.user_id === params[0]).map((r) => ({ ...r, title: "Solar Technology" }))];
  }
  if (s.startsWith("UPDATE training_registrations SET status = ?")) {
    const found = trainingRegRows.find((r) => r.id === Number(params[1]));
    if (!found) return [{ affectedRows: 0 }];
    found.status = params[0];
    return [{ affectedRows: 1 }];
  }

  // Reports
  if (s.startsWith("INSERT INTO user_reports")) {
    const row = { id: reportRows.length + 1, user_id: params[0], target_type: params[1], target_id: params[2], external_ref: params[3], reason: params[4], details: params[5], status: "open", created_at: "2026-12-22" };
    reportRows.push(row);
    return [{ insertId: row.id }];
  }
  if (sUpper.includes("FROM USER_REPORTS R")) {
    return [reportRows];
  }
  if (s.startsWith("UPDATE user_reports SET status = ?")) {
    const found = reportRows.find((r) => r.id === Number(params[2]));
    if (!found) return [{ affectedRows: 0 }];
    found.status = params[0];
    found.reviewed_by = params[1];
    return [{ affectedRows: 1 }];
  }

  // Dashboard admin counts
  if (s.startsWith("SELECT COUNT(*) AS total_users")) return [[{ total_users: 5 }]];
  if (s.startsWith("SELECT type, COUNT(*) AS count")) return [[{ type: "job", count: 2 }]];
  if (sUpper.includes("AS DOMAINS") && sUpper.includes("AS TOPICS")) return [[{ domains: 10, courses: 30, topics: 60 }]];
  if (s.startsWith("SELECT COUNT(*) AS total_applications")) return [[{ total_applications: 3 }]];
  if (s.startsWith("SELECT COUNT(*) AS total_training_registrations")) return [[{ total_training_registrations: trainingRegRows.length }]];
  if (s.startsWith("SELECT COUNT(*) AS open_reports")) return [[{ open_reports: reportRows.filter((r) => r.status === "open").length }]];

  return [[]];
};

const app = require("../server");

async function run() {
  // 1. Validate helper unit tests
  assert.equal(validate.parseOptionalDate(""), null);
  assert.equal(validate.parseOptionalDate("2026-12-31"), "2026-12-31");
  assert.equal(validate.parseOptionalDate("2026-02-30"), false);
  assert.equal(validate.parseOptionalDate("not-a-date"), false);
  assert.deepEqual(validate.sanitizeSkillList("HTML, CSS, html, React "), ["HTML", "CSS", "React"]);
  assert.deepEqual(validate.sanitizeSkillList(["SQL", "MySQL", "SQL"]), ["SQL", "MySQL"]);
  assert.equal(validate.isOneOf("hybrid", ["onsite", "remote", "hybrid"]), true);
  assert.equal(validate.isOneOf("mars", ["onsite", "remote", "hybrid"]), false);

  // 2. Verify YouTube helper overrides logic
  const overridden = youtubeService.applyOverrides(
    [
      { videoId: "vid1", title: "Orig 1", channelTitle: "Ch1", thumbnail: "t1" },
      { videoId: "vid2", title: "Orig 2", channelTitle: "Ch2", thumbnail: "t2" }
    ],
    [
      { youtube_video_id: "vid1", action: "hide" },
      { youtube_video_id: "vidPin", action: "pin", custom_title: "Pinned", custom_channel: "Admin" }
    ]
  );
  assert.equal(overridden.length, 2);
  assert.equal(overridden[0].videoId, "vidPin");
  assert.equal(overridden[1].videoId, "vid2");

  // 3. Verify all 10 required Learning Hub domains & topics
  assert.equal(LEARNING_SEED.length, 10);
  const expectedDomains = [
    "Web Development",
    "Programming Languages",
    "Data Structures and Algorithms",
    "Database Management",
    "Artificial Intelligence and Machine Learning",
    "Cybersecurity",
    "Cloud Computing and DevOps",
    "Mobile Application Development",
    "Communication Skills",
    "Interview Preparation"
  ];
  assert.deepEqual(LEARNING_SEED.map((d) => d.title), expectedDomains);

  const seenTopicSlugs = new Set();
  for (const domain of LEARNING_SEED) {
    assert.ok(domain.modules.length >= 2, `Domain ${domain.title} should have starter courses`);
    for (const mod of domain.modules) {
      assert.ok(mod.topics.length >= 1, `Module ${mod.title} should have topics`);
      for (const topic of mod.topics) {
        assert.ok(!seenTopicSlugs.has(topic.slug), `Duplicate topic slug: ${topic.slug}`);
        seenTopicSlugs.add(topic.slug);
        assert.ok(Array.isArray(topic.quiz_options) && topic.quiz_options.length >= 2);
        assert.ok(topic.quiz_answer_index >= 0 && topic.quiz_answer_index < topic.quiz_options.length);
      }
    }
  }

  // 4. Verify starter resources never invent fake verified listings
  for (const item of STARTER_RESOURCES) {
    assert.ok(validate.isValidHttpUrl(item.link_url || ""), `Invalid URL on ${item.title}`);
    if (item.type !== "scheme") {
      assert.equal(item.is_example, 1, `Starter non-scheme listing ${item.title} must be flagged is_example=1`);
      assert.equal(item.is_verified, 0, `Starter example listing ${item.title} must not claim is_verified=1`);
    }
  }

  // 5. Verify additive SQL migrations contain no destructive statements
  for (const migFile of ["001_learning_hub.sql", "002_learning_hub_enhancements.sql", "003_opportunities_and_training.sql"]) {
    const sql = fs.readFileSync(path.join(__dirname, "..", "database", "migrations", migFile), "utf8");
    assert.ok(!/\b(DROP\s+TABLE|TRUNCATE\s+TABLE|DELETE\s+FROM)\b/i.test(sql), `Destructive SQL detected in ${migFile}`);
  }

  // 6. Stage 2 API checks
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  async function req(p, options = {}) {
    const res = await fetch(`${baseUrl}${p}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    const data = await res.json();
    return { status: res.status, data };
  }

  try {
    const adminToken = jwt.sign(
      { id: 1, email: "admin@example.com", role: "admin", name: "Admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    const learnerToken = jwt.sign(
      { id: 2, email: "learner@example.com", role: "learner", name: "Learner" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Resources filtering & recommendations
    const hybridJobs = await req("/api/resources?work_mode=hybrid&experience_level=fresher");
    assert.equal(hybridJobs.status, 200);
    assert.equal(hybridJobs.data.resources.length, 1);
    assert.equal(hybridJobs.data.resources[0].title, "Junior Web Developer");
    assert.deepEqual(hybridJobs.data.resources[0].required_skills, ["HTML", "CSS", "JavaScript"]);
    assert.equal(hybridJobs.data.resources[0].is_expired, false);

    const rec = await req("/api/resources/4/recommended-learning");
    assert.equal(rec.status, 200);
    assert.ok(rec.data.recommendedCourses.some((c) => c.slug === "html" || c.slug === "react"));

    const badMode = await req("/api/resources?work_mode=invalid_mode");
    assert.equal(badMode.status, 400);

    const badDeadline = await req("/api/resources", {
      method: "POST",
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        type: "job",
        title: "Backend Role",
        description: "Test job description",
        deadline_at: "31-12-2026"
      })
    });
    assert.equal(badDeadline.status, 400);

    const richCreate = await req("/api/resources", {
      method: "POST",
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        type: "internship",
        title: "Cloud Intern",
        description: "Example cloud internship listing.",
        organization_name: "Example Cloud Lab (Demo)",
        work_mode: "remote",
        experience_level: "fresher",
        required_skills: ["Linux", "Docker"],
        deadline_at: "2099-05-01",
        is_example: true
      })
    });
    assert.equal(richCreate.status, 201);

    // Block applying to expired opportunity
    const expiredApply = await req("/api/applications", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ resource_id: 2, message: "Trying to apply" })
    });
    assert.equal(expiredApply.status, 400);
    assert.ok(expiredApply.data.message.toLowerCase().includes("closed"));

    // Learning Hub API + YouTube fallback + progress
    const pathsRes = await req("/api/learning/paths");
    assert.equal(pathsRes.status, 200);
    assert.equal(pathsRes.data.paths[0].slug, "web-development");

    const topicRes = await req("/api/learning/topics/html-introduction");
    assert.equal(topicRes.status, 200);
    assert.equal(topicRes.data.navigation.next.slug, "html-document-structure");

    const videosRes = await req("/api/learning/topics/100/videos");
    assert.equal(videosRes.status, 200);
    assert.equal(videosRes.data.configured, false);
    assert.ok(videosRes.data.fallbackSearchUrl.includes("youtube.com/results"));
    assert.ok(videosRes.data.videos.length >= 1); // Admin-curated pin returned safely

    const progSave = await req("/api/learning/topics/100/progress", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ status: "completed", selected_answer_index: 0 })
    });
    assert.equal(progSave.status, 200);
    assert.equal(progSave.data.progress.quiz_passed, true);
    assert.equal(progSave.data.progress.quiz_score, 100);

    const learnerAdminForbidden = await req("/api/learning/admin/paths", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ title: "Hacker Path", description: "Should be denied" })
    });
    assert.equal(learnerAdminForbidden.status, 403);

    // Bookmarks (saved_items)
    const saveItem = await req("/api/saved", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ item_type: "topic", item_id: 100 })
    });
    assert.equal(saveItem.status, 201);

    const getSaved = await req("/api/saved", {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(getSaved.status, 200);
    assert.equal(getSaved.data.topics.length, 1);

    // Training registrations
    const regTraining = await req("/api/trainings/3/register", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ full_name: "Learner Test", phone: "9876543210", preferred_batch: "Weekend Batch" })
    });
    assert.equal(regTraining.status, 201);

    const dupTraining = await req("/api/trainings/3/register", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ full_name: "Learner Test" })
    });
    assert.equal(dupTraining.status, 409);

    const updateRegStatus = await req("/api/trainings/registrations/1/status", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({ status: "confirmed" })
    });
    assert.equal(updateRegStatus.status, 200);

    // User reports
    const submitReport = await req("/api/reports", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ target_type: "video", target_id: 100, external_ref: "abc123", reason: "Broken embed" })
    });
    assert.equal(submitReport.status, 201);

    const adminReports = await req("/api/reports", {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert.equal(adminReports.status, 200);
    assert.equal(adminReports.data.reports.length, 1);

    // Dashboards
    const myDash = await req("/api/dashboard/mine", {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(myDash.status, 200);
    assert.equal(myDash.data.learning.completed_count, 1);
    assert.equal(myDash.data.trainingRegistrations.length, 1);

    const adminDashForbidden = await req("/api/dashboard/admin", {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(adminDashForbidden.status, 403);

    const adminDash = await req("/api/dashboard/admin", {
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert.equal(adminDash.status, 200);
    assert.equal(adminDash.data.overview.integrations.youtube_api_configured, false);
    assert.equal(adminDash.data.overview.integrations.ai_chatbot_configured, false);

    // 7. Presentation HTML/JS/CSS asset checks for the three sections
    const homeHtml = await (await fetch(`${baseUrl}/`)).text();
    for (const expectedTitle of [
      "Computer Training",
      "Electrical Training",
      "Solar Technology",
      "EV Maintenance",
      "Tailoring",
      "Entrepreneurship",
      "Junior Web Developer",
      "Data Analyst",
      "Computer Operator",
      "Technical Assistant",
      "Web Development Intern",
      "AI Intern",
      "Data Analyst Intern",
      "UI/UX Design Intern"
    ]) {
      assert.ok(homeHtml.includes(expectedTitle), `Missing card title in index.html: ${expectedTitle}`);
    }
    assert.ok(homeHtml.includes("Example Listing"));
    assert.ok(homeHtml.includes("Starter Catalog"));

    const scriptJs = await (await fetch(`${baseUrl}/script.js`)).text();
    assert.ok(scriptJs.includes("detailsModal"));
    assert.ok(scriptJs.includes("trainingRegModal"));
    assert.ok(scriptJs.includes("savedModal"));

    const styleCss = await (await fetch(`${baseUrl}/style.css`)).text();
    assert.ok(styleCss.includes(".training-grid"));
    assert.ok(styleCss.includes(".balanced-two-grid"));

    // 8. Graceful ER_NO_SUCH_TABLE (503 MIGRATION_REQUIRED) handling on saved & training routes
    const savedBefore = pool.query;
    pool.query = async (sql, params) => {
      if (String(sql).includes("saved_items") || String(sql).includes("training_registrations")) {
        const err = new Error("Table doesn't exist");
        err.code = "ER_NO_SUCH_TABLE";
        throw err;
      }
      return savedBefore(sql, params);
    };

    const unmigratedSave = await req("/api/saved", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ item_type: "resource", item_id: 1 })
    });
    assert.equal(unmigratedSave.status, 503);
    assert.equal(unmigratedSave.data.code, "MIGRATION_REQUIRED");

    const unmigratedTrainReg = await req("/api/trainings/3/register", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ full_name: "Learner Test" })
    });
    assert.equal(unmigratedTrainReg.status, 503);
    assert.equal(unmigratedTrainReg.data.code, "MIGRATION_REQUIRED");

    console.log("ALL STAGE 2 DATABASE, SEED & BACKEND TESTS PASSED!");
  } finally {
    pool.query = originalQuery;
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error("TEST FAILURE:", err);
  process.exit(1);
});

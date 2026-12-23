require("dotenv").config();
const mysql = require("mysql2/promise");
const LEARNING_SEED = require("./seedLearningData");
const { runMigrations } = require("./runMigrations");

const STARTER_RESOURCES = [
  // Employment Opportunities (clearly marked as demonstration examples)
  {
    type: "job",
    title: "Junior Web Developer",
    description: "Example listing: Entry-level website development opportunity building responsive HTML, CSS, JavaScript, and Express.js pages.",
    category: "Web Technology",
    location: "Remote / Local",
    organization_name: "Example Tech Studio (Demo)",
    industry: "Software & IT",
    responsibilities: "Build accessible UI components, fix frontend bugs, connect REST APIs, and collaborate in weekly code reviews.",
    required_skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
    eligibility: "Graduates, diploma holders, or self-taught learners with portfolio projects.",
    experience_level: "fresher",
    work_mode: "hybrid",
    employment_type: "Full-time",
    compensation: "Example — Verify with employer",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "job",
    title: "Data Analyst",
    description: "Example listing: Work with SQL queries, spreadsheets, and reporting dashboards to support operational insights.",
    category: "Data Analytics",
    location: "Hybrid",
    organization_name: "Example Analytics Partner (Demo)",
    industry: "Data & Business Intelligence",
    responsibilities: "Clean CSV/SQL datasets, prepare weekly KPI reports, and validate data accuracy.",
    required_skills: ["SQL", "MySQL", "Python", "Data Analytics"],
    eligibility: "Any graduate comfortable with spreadsheets and basic SQL.",
    experience_level: "entry",
    work_mode: "hybrid",
    employment_type: "Full-time",
    compensation: "Example — Verify with employer",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "job",
    title: "Computer Operator",
    description: "Example listing: Computer operations, document formatting, spreadsheet tracking, and local office administration.",
    category: "Office & IT Support",
    location: "Local",
    organization_name: "Example Community Office (Demo)",
    industry: "Administration & IT",
    responsibilities: "Maintain digital records, handle data entry, manage schedules, and assist walk-in learners.",
    required_skills: ["Computer Training", "Communication Skills"],
    eligibility: "10+2 or basic computer certification.",
    experience_level: "fresher",
    work_mode: "onsite",
    employment_type: "Full-time",
    compensation: "Example — Verify with employer",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "job",
    title: "Technical Assistant",
    description: "Example listing: Support local hardware, lab equipment, network setup, and basic IT troubleshooting.",
    category: "Technical Support",
    location: "Local",
    organization_name: "Example Training Center (Demo)",
    industry: "Technical Services",
    responsibilities: "Set up lab systems, maintain software updates, and assist trainees during practical sessions.",
    required_skills: ["Cybersecurity", "Cloud Computing", "Electrical Training"],
    eligibility: "ITI / Diploma or practical hardware troubleshooting experience.",
    experience_level: "entry",
    work_mode: "onsite",
    employment_type: "Full-time",
    compensation: "Example — Verify with employer",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },

  // Internship Opportunities (clearly marked as demonstration examples)
  {
    type: "internship",
    title: "Web Development Intern",
    description: "Example listing: Gain hands-on experience building frontend layouts and Express/MySQL APIs.",
    category: "Web Development",
    location: "Remote",
    organization_name: "Example Web Lab (Demo)",
    industry: "Software Development",
    responsibilities: "Implement responsive pages, test REST endpoints, and participate in team standups.",
    required_skills: ["HTML", "CSS", "JavaScript", "React"],
    eligibility: "Students or recent learners familiar with HTML, CSS, and JavaScript.",
    experience_level: "fresher",
    work_mode: "remote",
    employment_type: "Internship",
    duration: "3 Months",
    compensation: "Example Stipend (Unverified Demo)",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "internship",
    title: "AI Intern",
    description: "Example listing: Explore Python data preprocessing, machine learning models, and prompt evaluation.",
    category: "Artificial Intelligence",
    location: "Hybrid",
    organization_name: "Example AI Studio (Demo)",
    industry: "AI & Data Science",
    responsibilities: "Prepare training datasets in Python, evaluate classification models, and document experiments.",
    required_skills: ["Python", "Python for AI", "Machine Learning", "Natural Language Processing"],
    eligibility: "Learners with foundational Python and basic statistics.",
    experience_level: "fresher",
    work_mode: "hybrid",
    employment_type: "Internship",
    duration: "3 Months",
    compensation: "Example Stipend (Unverified Demo)",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "internship",
    title: "Data Analyst Intern",
    description: "Example listing: Learn SQL querying, data cleaning, and visual reporting dashboards.",
    category: "Data Analytics",
    location: "Remote",
    organization_name: "Example Insights Group (Demo)",
    industry: "Analytics",
    responsibilities: "Write SQL queries, summarize trends, and assist senior analysts with reports.",
    required_skills: ["SQL", "MySQL", "Database Design", "Python"],
    eligibility: "College students or graduates learning SQL and spreadsheets.",
    experience_level: "fresher",
    work_mode: "remote",
    employment_type: "Internship",
    duration: "2 Months",
    compensation: "Unpaid / Certificate (Demo)",
    is_paid: 0,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "internship",
    title: "UI/UX Design Intern",
    description: "Example listing: Practice wireframing, accessibility reviews, and modern web interface design.",
    category: "Design",
    location: "Hybrid",
    organization_name: "Example Design Collective (Demo)",
    industry: "Product Design",
    responsibilities: "Design user flows, build responsive wireframes, and collaborate with web developers.",
    required_skills: ["HTML", "CSS", "Mobile UI & Architecture", "Communication Skills"],
    eligibility: "Beginners with sample wireframes or UI practice projects.",
    experience_level: "fresher",
    work_mode: "hybrid",
    employment_type: "Internship",
    duration: "2 Months",
    compensation: "Example Stipend (Unverified Demo)",
    is_paid: 1,
    source_name: "SkillConnect Example Listing",
    is_verified: 0,
    is_example: 1
  },

  // Vocational Training Programs (example/starter records)
  {
    type: "training",
    title: "Computer Training",
    description: "Practical computer fundamentals, typing, spreadsheets, internet safety, and office productivity tools.",
    category: "Computer",
    location: "Local",
    organization_name: "Example Community Skill Center (Demo)",
    industry: "Computer",
    responsibilities: "Hands-on lab sessions covering documents, spreadsheets, email etiquette, and digital literacy.",
    required_skills: ["Computer Fundamentals", "Office Applications"],
    eligibility: "Open to all beginners (10th pass or above recommended).",
    experience_level: "fresher",
    work_mode: "offline",
    employment_type: "Vocational Course",
    duration: "8 Weeks",
    compensation: "Free / Subsidized (Demo)",
    is_paid: 0,
    certification_details: "Completion certificate (example)",
    batch_info: "Morning & Afternoon Batches",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "training",
    title: "Electrical Training",
    description: "Practical domestic & commercial wiring, safety standards, circuit testing, and appliance maintenance.",
    category: "Electrical",
    location: "Local",
    organization_name: "Example Technical Institute (Demo)",
    industry: "Electrical",
    responsibilities: "Learn safe wiring layouts, multimeter diagnostics, and switchgear maintenance.",
    required_skills: ["Electrical Safety", "Circuit Testing", "Wiring"],
    eligibility: "10th pass or ITI aspirants.",
    experience_level: "fresher",
    work_mode: "offline",
    employment_type: "Vocational Course",
    duration: "12 Weeks",
    compensation: "Check training center (Demo)",
    is_paid: 0,
    certification_details: "Trade readiness certificate (example)",
    batch_info: "Weekday Practical Batch",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "training",
    title: "Solar Technology",
    description: "Solar PV panel installation, inverter sizing, battery safety, and renewable energy maintenance.",
    category: "Green Energy",
    location: "Local",
    organization_name: "Example Green Skills Academy (Demo)",
    industry: "Green Energy",
    responsibilities: "Site assessment, rooftop PV mounting safety, and system troubleshooting.",
    required_skills: ["Solar PV Basics", "Electrical Safety"],
    eligibility: "Basic electrical interest; 10+2 or ITI preferred.",
    experience_level: "entry",
    work_mode: "hybrid",
    employment_type: "Vocational Course",
    duration: "6 Weeks",
    compensation: "Free / Subsidized (Demo)",
    is_paid: 0,
    certification_details: "Renewable skills certificate (example)",
    batch_info: "Weekend & Weekday Batches",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "training",
    title: "EV Maintenance",
    description: "Electric vehicle battery packs, motor diagnostics, charging safety, and preventive servicing.",
    category: "Automotive",
    location: "Local",
    organization_name: "Example Mobility Workshop (Demo)",
    industry: "Automotive",
    responsibilities: "High-voltage safety protocols, BMS fault reading, and 2W/3W EV servicing.",
    required_skills: ["EV Battery Safety", "Diagnostics"],
    eligibility: "Automotive mechanics or technical diploma learners.",
    experience_level: "intermediate",
    work_mode: "offline",
    employment_type: "Vocational Course",
    duration: "8 Weeks",
    compensation: "Check provider (Demo)",
    is_paid: 1,
    certification_details: "EV Technician readiness certificate (example)",
    batch_info: "Monthly Cohort",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "training",
    title: "Tailoring",
    description: "Garment measurement, pattern cutting, sewing machine operation, and boutique finishing skills.",
    category: "Vocational",
    location: "Local",
    organization_name: "Example Community Craft Hub (Demo)",
    industry: "Vocational",
    responsibilities: "Hands-on stitching, pattern drafting, and garment quality finishing.",
    required_skills: ["Pattern Cutting", "Sewing"],
    eligibility: "Open to all beginners.",
    experience_level: "fresher",
    work_mode: "offline",
    employment_type: "Vocational Course",
    duration: "10 Weeks",
    compensation: "Free / Subsidized (Demo)",
    is_paid: 0,
    certification_details: "Skill completion certificate (example)",
    batch_info: "Morning Batch",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    is_verified: 0,
    is_example: 1
  },
  {
    type: "training",
    title: "Entrepreneurship",
    description: "Small business planning, bookkeeping basics, digital marketing, and customer service skills.",
    category: "Entrepreneurship",
    location: "Online",
    organization_name: "Example Enterprise Cell (Demo)",
    industry: "Entrepreneurship",
    responsibilities: "Draft a lean business plan, calculate unit costs, and pitch local services.",
    required_skills: ["Communication Skills", "Business Planning"],
    eligibility: "Aspiring founders and vocational graduates.",
    experience_level: "fresher",
    work_mode: "online",
    employment_type: "Vocational Course",
    duration: "4 Weeks",
    compensation: "Free (Demo)",
    is_paid: 0,
    certification_details: "Entrepreneurship workshop certificate (example)",
    batch_info: "Self-paced + Live Q&A",
    contact_info: "skillconnect@example.com",
    source_name: "SkillConnect Starter Catalog",
    is_verified: 0,
    is_example: 1
  },

  // Official Government Portals (verified official URLs)
  {
    type: "scheme",
    title: "Skill India",
    description: "Explore national skill development initiatives, courses, and learning centers.",
    category: "Government",
    location: "India",
    link_url: "https://www.skillindiadigital.gov.in/",
    organization_name: "Ministry of Skill Development & Entrepreneurship",
    industry: "Public Learning Resource",
    work_mode: "online",
    source_name: "Official Government Portal",
    is_verified: 1,
    is_example: 0
  },
  {
    type: "scheme",
    title: "National Career Service",
    description: "Explore official employment services, career counseling, and verified job resources.",
    category: "Government",
    location: "India",
    link_url: "https://www.ncs.gov.in/",
    organization_name: "Ministry of Labour & Employment",
    industry: "Employment Services",
    work_mode: "online",
    source_name: "Official Government Portal",
    is_verified: 1,
    is_example: 0
  },
  {
    type: "scheme",
    title: "PMKVY",
    description: "Learn about the Pradhan Mantri Kaushal Vikas Yojana short-term training and certification programs.",
    category: "Government",
    location: "India",
    link_url: "https://www.msde.gov.in/",
    organization_name: "MSDE Government of India",
    industry: "Vocational Schemes",
    work_mode: "offline",
    source_name: "Official Government Portal",
    is_verified: 1,
    is_example: 0
  }
];

async function seedLearningHub(conn) {
  let pathsCount = 0;
  let modulesCount = 0;
  let topicsCount = 0;

  for (const domain of LEARNING_SEED) {
    await conn.query(
      `INSERT INTO learning_paths (slug, title, description, icon, sort_order, is_active)
       VALUES (?, ?, ?, ?, ?, 1)
       ON DUPLICATE KEY UPDATE
         title = VALUES(title),
         description = VALUES(description),
         icon = VALUES(icon),
         sort_order = VALUES(sort_order),
         is_active = 1`,
      [domain.slug, domain.title, domain.description, domain.icon || "📚", domain.sort_order || 1]
    );
    const [[pathRow]] = await conn.query("SELECT id FROM learning_paths WHERE slug = ?", [domain.slug]);
    pathsCount++;

    for (const mod of domain.modules || []) {
      await conn.query(
        `INSERT INTO learning_modules (path_id, slug, title, description, icon, level, estimated_hours, sort_order, is_active)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
         ON DUPLICATE KEY UPDATE
           path_id = VALUES(path_id),
           title = VALUES(title),
           description = VALUES(description),
           icon = VALUES(icon),
           level = VALUES(level),
           estimated_hours = VALUES(estimated_hours),
           sort_order = VALUES(sort_order),
           is_active = 1`,
        [
          pathRow.id,
          mod.slug,
          mod.title,
          mod.description,
          mod.icon || "📘",
          mod.level || "beginner",
          mod.estimated_hours || "",
          mod.sort_order || 1
        ]
      );
      const [[modRow]] = await conn.query("SELECT id FROM learning_modules WHERE slug = ?", [mod.slug]);
      modulesCount++;

      let topicSort = 1;
      for (const topic of mod.topics || []) {
        await conn.query(
          `INSERT INTO learning_topics (
            module_id, slug, title, unit_name, sort_order, objectives, explanation, written_notes,
            practical_example, code_example, real_world_use_case, practice_exercise,
            quiz_question, quiz_options, quiz_answer_index, estimated_minutes, is_active
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
          ON DUPLICATE KEY UPDATE
            module_id = VALUES(module_id),
            title = VALUES(title),
            unit_name = VALUES(unit_name),
            sort_order = VALUES(sort_order),
            objectives = VALUES(objectives),
            explanation = VALUES(explanation),
            written_notes = COALESCE(learning_topics.written_notes, VALUES(written_notes)),
            practical_example = VALUES(practical_example),
            code_example = VALUES(code_example),
            real_world_use_case = VALUES(real_world_use_case),
            practice_exercise = VALUES(practice_exercise),
            quiz_question = VALUES(quiz_question),
            quiz_options = VALUES(quiz_options),
            quiz_answer_index = VALUES(quiz_answer_index),
            estimated_minutes = VALUES(estimated_minutes),
            is_active = 1`,
          [
            modRow.id,
            topic.slug,
            topic.title,
            topic.unit_name || "Core Concepts",
            topic.sort_order || topicSort++,
            topic.objectives,
            topic.explanation,
            topic.written_notes || topic.explanation,
            topic.practical_example,
            topic.code_example || "",
            topic.real_world_use_case,
            topic.practice_exercise,
            topic.quiz_question,
            JSON.stringify(topic.quiz_options || []),
            topic.quiz_answer_index || 0,
            topic.estimated_minutes || 15
          ]
        );
        topicsCount++;
      }
    }
  }

  return { pathsCount, modulesCount, topicsCount };
}

async function seedStarterResources(conn) {
  let updated = 0;
  let inserted = 0;

  for (const item of STARTER_RESOURCES) {
    const [existing] = await conn.query(
      "SELECT id FROM resources WHERE type = ? AND title = ? LIMIT 1",
      [item.type, item.title]
    );

    if (existing.length) {
      await conn.query(
        `UPDATE resources SET
          category = COALESCE(NULLIF(category, ''), ?),
          location = COALESCE(NULLIF(location, ''), ?),
          link_url = COALESCE(NULLIF(link_url, ''), ?),
          organization_name = COALESCE(NULLIF(organization_name, ''), ?),
          industry = COALESCE(NULLIF(industry, ''), ?),
          responsibilities = COALESCE(responsibilities, ?),
          required_skills = COALESCE(required_skills, ?),
          eligibility = COALESCE(NULLIF(eligibility, ''), ?),
          experience_level = IF(experience_level = 'any', ?, experience_level),
          work_mode = IF(work_mode = 'unspecified', ?, work_mode),
          employment_type = COALESCE(NULLIF(employment_type, ''), ?),
          duration = COALESCE(NULLIF(duration, ''), ?),
          compensation = COALESCE(NULLIF(compensation, ''), ?),
          is_paid = COALESCE(is_paid, ?),
          certification_details = COALESCE(NULLIF(certification_details, ''), ?),
          batch_info = COALESCE(NULLIF(batch_info, ''), ?),
          contact_info = COALESCE(NULLIF(contact_info, ''), ?),
          source_name = COALESCE(NULLIF(source_name, 'SkillConnect'), ?),
          is_verified = GREATEST(is_verified, ?),
          is_example = GREATEST(is_example, ?)
         WHERE id = ?`,
        [
          item.category || "",
          item.location || "",
          item.link_url || "",
          item.organization_name || "",
          item.industry || "",
          item.responsibilities || null,
          item.required_skills ? JSON.stringify(item.required_skills) : null,
          item.eligibility || "",
          item.experience_level || "any",
          item.work_mode || "unspecified",
          item.employment_type || "",
          item.duration || "",
          item.compensation || "",
          item.is_paid ?? null,
          item.certification_details || "",
          item.batch_info || "",
          item.contact_info || "",
          item.source_name || "SkillConnect",
          item.is_verified || 0,
          item.is_example || 0,
          existing[0].id
        ]
      );
      updated++;
    } else {
      await conn.query(
        `INSERT INTO resources (
          type, title, description, category, location, link_url,
          organization_name, industry, responsibilities, required_skills, eligibility,
          experience_level, work_mode, employment_type, duration, compensation, is_paid,
          certification_details, batch_info, contact_info, source_name, is_verified, is_example
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          item.type,
          item.title,
          item.description,
          item.category || "",
          item.location || "",
          item.link_url || "",
          item.organization_name || "",
          item.industry || "",
          item.responsibilities || null,
          item.required_skills ? JSON.stringify(item.required_skills) : null,
          item.eligibility || "",
          item.experience_level || "any",
          item.work_mode || "unspecified",
          item.employment_type || "",
          item.duration || "",
          item.compensation || "",
          item.is_paid ?? null,
          item.certification_details || "",
          item.batch_info || "",
          item.contact_info || "",
          item.source_name || "SkillConnect",
          item.is_verified || 0,
          item.is_example || 0
        ]
      );
      inserted++;
    }
  }

  return { updated, inserted };
}

async function seedAll() {
  await runMigrations();

  const conn = await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    allowPublicKeyRetrieval: ["localhost", "127.0.0.1"].includes(process.env.DB_HOST || "localhost"),
    ssl: process.env.DB_SSL === "true" ? { minVersion: "TLSv1.2" } : undefined,
    database: process.env.DB_NAME || "skillconnect_db"
  });

  try {
    const learningSummary = await seedLearningHub(conn);
    const resourceSummary = await seedStarterResources(conn);
    console.log("Learning Hub seeded:", learningSummary);
    console.log("Starter resources enriched/inserted:", resourceSummary);
  } finally {
    await conn.end();
  }
}

if (require.main === module) {
  seedAll().catch((err) => {
    console.error("Seed error:", err.message);
    process.exitCode = 1;
  });
}

module.exports = { seedAll, seedLearningHub, seedStarterResources, STARTER_RESOURCES };

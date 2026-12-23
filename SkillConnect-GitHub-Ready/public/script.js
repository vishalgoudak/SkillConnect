const API_BASE = "/api";

const TYPE_ICONS = {
  skill: "💻",
  training: "🛠️",
  internship: "💼",
  job: "👨‍💻",
  scheme: "🏛️"
};

const LOCAL_SAVED_KEY = "skillconnect_saved_items_v1";

const STARTER_CATALOG = [
  // ================= VOCATIONAL TRAINING PROGRAMS (6) =================
  {
    type: "training",
    icon: "🖥️",
    title: "Computer Training",
    category: "Computer",
    location: "Local Center / Offline",
    description: "Build practical digital literacy, typing, documents, spreadsheets, and safe internet skills for office and administrative roles.",
    whatYouLearn: [
      "Computer hardware basics, operating system navigation, and file management",
      "Document formatting, spreadsheets with formulas, and slide presentations",
      "Email communication, online forms, and digital safety practices"
    ],
    skillsGained: ["Office Productivity", "Spreadsheets", "Digital Literacy", "Email & Web Tools"],
    eligibility: "Open to beginners (10th pass or equivalent recommended; check local center).",
    durationAndMode: "Typical starter guide: 6–12 weeks, Offline / Center-based (verify exact schedule with training provider).",
    registrationInfo: "Register through a local skill center or submit a SkillConnect registration when backed by an active database program.",
    isExample: true,
    isVerified: false
  },
  {
    type: "training",
    icon: "⚡",
    title: "Electrical Training",
    category: "Technical",
    location: "Hands-on Lab / Local",
    description: "Learn domestic and commercial wiring layouts, safety standards, circuit testing, and appliance maintenance.",
    whatYouLearn: [
      "Electrical safety rules, earthing, circuit breakers, and protective gear",
      "Single-phase wiring layouts, switchboards, and lighting installations",
      "Using multimeters and testers to diagnose common wiring and appliance faults"
    ],
    skillsGained: ["Safe Wiring", "Multimeter Testing", "Circuit Diagnostics", "Safety Standards"],
    eligibility: "10th pass or ITI aspirants; verify specific batch prerequisites with the center.",
    durationAndMode: "Typical starter guide: 8–12 weeks, Hands-on Offline Lab (verify with training provider).",
    registrationInfo: "Verify batch availability and safety tool requirements with the training center, or register via SkillConnect when enabled.",
    isExample: true,
    isVerified: false
  },
  {
    type: "training",
    icon: "☀️",
    title: "Solar Technology",
    category: "Green Energy",
    location: "Offline / Hybrid",
    description: "Understand solar PV panel installation, inverter and battery sizing, rooftop safety, and system troubleshooting.",
    whatYouLearn: [
      "Solar photovoltaic (PV) fundamentals, panel orientation, and shading checks",
      "Inverter, charge controller, and battery bank sizing concepts",
      "Rooftop mounting safety, DC/AC wiring checks, and preventive maintenance"
    ],
    skillsGained: ["Solar PV Setup", "Inverter Sizing", "Battery Safety", "System Maintenance"],
    eligibility: "Basic interest in electrical work; 10+2 or ITI background helpful (verify with provider).",
    durationAndMode: "Typical starter guide: 4–8 weeks, Offline / Hybrid practical sessions (verify with provider).",
    registrationInfo: "Check with accredited local green-energy centers for verified batch dates or register when listed in the live database.",
    isExample: true,
    isVerified: false
  },
  {
    type: "training",
    icon: "🔧",
    title: "EV Maintenance",
    category: "Automotive",
    location: "Workshop Practical / Local",
    description: "Explore electric vehicle battery packs, motor diagnostics, charging safety protocols, and preventive servicing.",
    whatYouLearn: [
      "EV architecture: traction motors, controllers, chargers, and battery management systems (BMS)",
      "High-voltage isolation and personal protective safety procedures",
      "Routine inspection, fault-code reading, and 2-wheeler/3-wheeler EV servicing basics"
    ],
    skillsGained: ["High-Voltage Safety", "BMS Diagnostics", "EV Servicing", "Motor Inspection"],
    eligibility: "Automotive trainees, ITI mechanics, or technical diploma learners (verify prerequisites).",
    durationAndMode: "Typical starter guide: 6–10 weeks, Workshop Practical (verify with training provider).",
    registrationInfo: "Confirm workshop prerequisites and verified schedules with the local provider or register via SkillConnect when active.",
    isExample: true,
    isVerified: false
  },
  {
    type: "training",
    icon: "✂️",
    title: "Tailoring",
    category: "Vocational",
    location: "Offline Practical / Local",
    description: "Practice accurate body measurements, pattern drafting, sewing machine operation, and garment finishing.",
    whatYouLearn: [
      "Taking accurate measurements and drafting basic garment patterns",
      "Operating, threading, and maintaining domestic and commercial sewing machines",
      "Cutting fabric efficiently, stitching seams, alterations, and quality finishing"
    ],
    skillsGained: ["Pattern Drafting", "Machine Stitching", "Alterations", "Garment Finishing"],
    eligibility: "Open to beginners and aspiring self-employed tailors (verify age/batch rules).",
    durationAndMode: "Typical starter guide: 8–12 weeks, Offline Practical (verify with training provider).",
    registrationInfo: "Contact the local community craft/vocational center for batch timings or register when linked to a live database program.",
    isExample: true,
    isVerified: false
  },
  {
    type: "training",
    icon: "🏢",
    title: "Entrepreneurship",
    category: "Business",
    location: "Online / Hybrid",
    description: "Learn small business planning, basic bookkeeping, pricing, customer service, and local enterprise setup.",
    whatYouLearn: [
      "Validating a local service or product idea and understanding customer needs",
      "Costing, pricing, simple cashflow tracking, and basic bookkeeping",
      "Digital presence, customer communication, and local compliance awareness"
    ],
    skillsGained: ["Business Planning", "Bookkeeping", "Pricing Basics", "Customer Service"],
    eligibility: "Open to youth, vocational trainees, and aspiring small-business founders.",
    durationAndMode: "Typical starter guide: 3–6 weeks, Online / Hybrid workshops (verify with provider).",
    registrationInfo: "Enroll in an entrepreneurship workshop through a verified center or register via SkillConnect when available.",
    isExample: true,
    isVerified: false
  },

  // ================= INTERNSHIP OPPORTUNITIES (4) =================
  {
    type: "internship",
    icon: "💻",
    title: "Web Development Intern",
    category: "Web Development",
    location: "Check provider (Sample)",
    description: "Assist with building responsive pages, connecting REST APIs, and fixing frontend layout issues.",
    requiredSkills: ["HTML", "CSS", "JavaScript", "REST APIs"],
    learningObjectives: [
      "Build responsive, accessible web interfaces with clean HTML, CSS, and JavaScript",
      "Integrate frontend forms and views with backend REST APIs",
      "Practice version control, debugging, and code review workflows"
    ],
    eligibility: "Students or entry-level learners with foundational HTML, CSS, and JavaScript projects.",
    durationAndMode: "Sample guide: 2–3 months, Remote or Hybrid (unverified example — confirm with provider).",
    applicationInstructions: "Example Listing: Sign in to practice submitting a SkillConnect application when backed by a database record, or verify an official opening before applying.",
    isExample: true,
    isVerified: false
  },
  {
    type: "internship",
    icon: "🤖",
    title: "AI Intern",
    category: "Artificial Intelligence",
    location: "Check provider (Sample)",
    description: "Practice Python data preparation, introductory machine learning workflows, and model evaluation.",
    requiredSkills: ["Python", "Data Prep", "ML Basics", "Evaluation"],
    learningObjectives: [
      "Clean and structure datasets in Python for supervised learning tasks",
      "Train and evaluate baseline classification or regression models",
      "Document prompt/model behavior, accuracy metrics, and limitations responsibly"
    ],
    eligibility: "Students or graduates comfortable with Python fundamentals and basic statistics.",
    durationAndMode: "Sample guide: 2–3 months, Hybrid or Remote (unverified example — confirm with provider).",
    applicationInstructions: "Example Listing: Use SkillConnect's Apply flow when backed by a database listing, and always verify real internship terms on official portals.",
    isExample: true,
    isVerified: false
  },
  {
    type: "internship",
    icon: "📊",
    title: "Data Analyst Intern",
    category: "Data Analytics",
    location: "Check provider (Sample)",
    description: "Learn SQL querying, spreadsheet cleaning, and building clear summary charts for reporting.",
    requiredSkills: ["SQL", "Spreadsheets", "Data Cleaning", "Visualization"],
    learningObjectives: [
      "Write SELECT, JOIN, and GROUP BY queries to extract reliable metrics",
      "Identify missing values, duplicates, and formatting issues in raw datasets",
      "Present clear weekly charts and actionable summaries for stakeholders"
    ],
    eligibility: "College students or graduates learning SQL, spreadsheets, and basic analytics.",
    durationAndMode: "Sample guide: 2 months, Remote or Hybrid (unverified example — confirm with provider).",
    applicationInstructions: "Example Listing: Sign in to submit a sample SkillConnect application when backed by a database record, or check verified portals.",
    isExample: true,
    isVerified: false
  },
  {
    type: "internship",
    icon: "🎨",
    title: "UI/UX Design Intern",
    category: "Design",
    location: "Check provider (Sample)",
    description: "Design wireframes, improve interface accessibility, and collaborate on user-friendly web flows.",
    requiredSkills: ["Wireframing", "UI Design", "Accessibility", "User Flows"],
    learningObjectives: [
      "Translate user needs into clear wireframes and mobile-responsive layouts",
      "Review color contrast, keyboard navigation, and readable typography",
      "Collaborate with developers to hand off consistent design components"
    ],
    eligibility: "Beginners or design students with 1–2 sample wireframes or UI case studies.",
    durationAndMode: "Sample guide: 2 months, Hybrid or Remote (unverified example — confirm with provider).",
    applicationInstructions: "Example Listing: Practice applying via SkillConnect when backed by a database record; confirm real openings independently.",
    isExample: true,
    isVerified: false
  },

  // ================= EMPLOYMENT OPPORTUNITIES (4) =================
  {
    type: "job",
    icon: "👨‍💻",
    title: "Junior Web Developer",
    category: "Web Technology",
    location: "Check provider",
    description: "Build responsive web pages, integrate REST APIs, and maintain accessible frontend components.",
    responsibilities: [
      "Implement responsive layouts using HTML5, CSS3, and vanilla or framework JavaScript",
      "Connect frontend pages to backend REST APIs and handle loading/error states",
      "Test pages across mobile, tablet, and desktop screens and fix UI bugs"
    ],
    requiredSkills: ["HTML", "CSS", "JavaScript", "REST APIs", "Git"],
    qualifications: "Graduate, diploma holder, or self-taught learner with sample web projects.",
    experienceLevel: "Fresher / Entry-Level (0–1 year)",
    applicationInstructions: "Example Listing: Sign in to test SkillConnect's application tracker when backed by a database listing. No real employer vacancy or salary is claimed.",
    isExample: true,
    isVerified: false
  },
  {
    type: "job",
    icon: "📊",
    title: "Data Analyst",
    category: "Data Analytics",
    location: "Check provider",
    description: "Analyze structured datasets, write SQL queries, and prepare operational summary reports.",
    responsibilities: [
      "Clean and validate CSV/SQL records for recurring weekly and monthly reports",
      "Write SQL queries and spreadsheet formulas to summarize key performance metrics",
      "Spot anomalies and present clear visual summaries to non-technical teams"
    ],
    requiredSkills: ["SQL", "MySQL", "Spreadsheets", "Data Visualization"],
    qualifications: "Any degree or diploma with strong analytical and spreadsheet/SQL skills.",
    experienceLevel: "Entry-Level (0–2 years)",
    applicationInstructions: "Example Listing: Practice applying through SkillConnect when stored in the database, or explore verified openings on National Career Service.",
    isExample: true,
    isVerified: false
  },
  {
    type: "job",
    icon: "🖥️",
    title: "Computer Operator",
    category: "Office & IT Support",
    location: "Local / On-site",
    description: "Manage digital records, document formatting, spreadsheet tracking, and day-to-day office systems.",
    responsibilities: [
      "Enter, verify, and organize operational records in spreadsheets and databases",
      "Prepare formatted letters, notices, and attendance or inventory logs",
      "Handle routine email correspondence, scanning, and basic printer/PC upkeep"
    ],
    requiredSkills: ["Typing", "Office Tools", "Data Entry", "Email Etiquette"],
    qualifications: "10+2 pass or graduate with a foundational computer applications certificate.",
    experienceLevel: "Fresher",
    applicationInstructions: "Example Listing: Sign in to track sample applications in SkillConnect when backed by a database listing; verify local vacancies directly.",
    isExample: true,
    isVerified: false
  },
  {
    type: "job",
    icon: "🔧",
    title: "Technical Assistant",
    category: "Technical Support",
    location: "Local / On-site",
    description: "Support computer labs, hardware setup, basic network troubleshooting, and preventive maintenance.",
    responsibilities: [
      "Set up desktop systems, projectors, and lab peripherals for daily sessions",
      "Troubleshoot common OS, software installation, and local network connectivity issues",
      "Maintain hardware inventory logs and follow electrical/equipment safety checklists"
    ],
    requiredSkills: ["Hardware Setup", "Troubleshooting", "Basic Networking", "Lab Support"],
    qualifications: "ITI, technical diploma, or practical IT/hardware support experience.",
    experienceLevel: "Entry-Level",
    applicationInstructions: "Example Listing: Use SkillConnect's application tracker when backed by a database record; verify real local openings independently.",
    isExample: true,
    isVerified: false
  }
];

const catalogRegistry = new Map();
let openAccountModalFn = null;
let savedDbIds = new Set();
let localSavedKeys = new Set();
let toastTimer = null;

function makeCatalogKey(type, title) {
  return `${String(type || "").toLowerCase()}:${String(title || "").trim().toLowerCase()}`;
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
}

async function apiRequest(path, options = {}) {
  const token = localStorage.getItem("skillconnect_token");
  const headers = { "Content-Type": "application/json", ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const err = new Error(data.message || "Request failed.");
    err.status = response.status;
    err.code = data.code || null;
    throw err;
  }
  return data;
}

function showToast(message, isError = false) {
  let toast = document.getElementById("skillconnectToast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "skillconnectToast";
    toast.className = "toast-banner";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.toggle("toast-error", Boolean(isError));
  toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 4200);
}

function loadLocalSaved() {
  try {
    const raw = JSON.parse(localStorage.getItem(LOCAL_SAVED_KEY) || "[]");
    localSavedKeys = new Set(Array.isArray(raw) ? raw : []);
  } catch {
    localSavedKeys = new Set();
  }
}

function persistLocalSaved() {
  try {
    localStorage.setItem(LOCAL_SAVED_KEY, JSON.stringify([...localSavedKeys]));
  } catch {
    // Ignore storage quota errors
  }
}

function isItemSaved(item) {
  if (!item) return false;
  if (item.dbId && savedDbIds.has(Number(item.dbId))) return true;
  return localSavedKeys.has(item.catalogKey);
}

function splitLinesToArray(value) {
  if (Array.isArray(value)) return value.filter(Boolean);
  if (typeof value === "string" && value.trim()) {
    return value
      .split(/\r?\n|[;•]/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeOpportunity(starter, dbItem = null) {
  const base = starter ? { ...starter } : {};
  const type = dbItem?.type || base.type;
  const title = dbItem?.title || base.title;
  const catalogKey = makeCatalogKey(type, title);

  const isVerified = dbItem ? Boolean(dbItem.is_verified) : Boolean(base.isVerified);
  const isExample = isVerified
    ? false
    : dbItem && dbItem.is_example !== undefined
      ? Boolean(dbItem.is_example)
      : base.isExample !== undefined
        ? Boolean(base.isExample)
        : type === "job" || type === "internship" || type === "training";

  const dbSkills = Array.isArray(dbItem?.required_skills) && dbItem.required_skills.length
    ? dbItem.required_skills
    : null;

  const dbDurationAndMode = dbItem && (dbItem.duration || (dbItem.work_mode && dbItem.work_mode !== "unspecified"))
    ? [
        dbItem.duration || "",
        dbItem.work_mode && dbItem.work_mode !== "unspecified" ? dbItem.work_mode : ""
      ].filter(Boolean).join(" • ") + (isVerified ? " (Verified)" : " (Unverified starter info)")
    : null;

  const normalized = {
    catalogKey,
    dbId: dbItem?.id ? Number(dbItem.id) : null,
    type,
    icon: base.icon || TYPE_ICONS[type] || "📘",
    title,
    description: dbItem?.description || base.description || "",
    category: dbItem?.category || base.category || type,
    location: dbItem?.location || base.location || "Check provider",
    link_url: dbItem?.link_url || "",
    organization_name: dbItem?.organization_name || "",
    responsibilities: splitLinesToArray(dbItem?.responsibilities).length
      ? splitLinesToArray(dbItem.responsibilities)
      : base.responsibilities || [],
    whatYouLearn: base.whatYouLearn || splitLinesToArray(dbItem?.responsibilities),
    learningObjectives: base.learningObjectives || splitLinesToArray(dbItem?.responsibilities),
    skillsGained: dbSkills || base.skillsGained || base.requiredSkills || [],
    requiredSkills: dbSkills || base.requiredSkills || base.skillsGained || [],
    eligibility: dbItem?.eligibility || base.eligibility || "Check provider for eligibility requirements.",
    qualifications: dbItem?.eligibility || base.qualifications || "Check provider for educational requirements.",
    experienceLevel:
      dbItem?.experience_level && dbItem.experience_level !== "any"
        ? dbItem.experience_level
        : base.experienceLevel || "Check provider",
    durationAndMode: dbDurationAndMode || base.durationAndMode || "Check training/internship provider for confirmed schedule.",
    registrationInfo: base.registrationInfo || (dbItem?.contact_info ? `Contact: ${dbItem.contact_info}` : "Verify schedule and registration steps with the training provider."),
    applicationInstructions: base.applicationInstructions || "Review requirements carefully before applying.",
    batchInfo: dbItem?.batch_info || "",
    isVerified,
    isExample,
    sourceName: dbItem?.source_name || (isVerified ? "Verified Database Record" : "SkillConnect Starter Catalog"),
    verifiedAt: dbItem?.verified_at || null,
    isExpired: Boolean(dbItem?.is_expired)
  };

  catalogRegistry.set(catalogKey, normalized);
  return normalized;
}

function seedInitialCatalogRegistry() {
  STARTER_CATALOG.forEach((item) => normalizeOpportunity(item, null));
}

function getBadgeHtml(item) {
  if (item.isVerified) {
    return `<span class="status-badge badge-verified">Verified Record</span>`;
  }
  if (item.type === "training") {
    return `<span class="status-badge badge-starter">Starter Catalog</span>`;
  }
  return `<span class="status-badge badge-example">Example Listing</span>`;
}

function renderOpportunityCard(item, extraClass = "") {
  const skills = (item.type === "training" ? item.skillsGained : item.requiredSkills).slice(0, 3);
  const skillsHtml = skills.length
    ? `<div class="skill-chips">${skills.map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("")}</div>`
    : "";

  const secondTag = item.type === "job"
    ? item.experienceLevel
    : item.location;

  const saved = isItemSaved(item);
  const primaryBtn = item.type === "training"
    ? `<button type="button" class="card-action-btn register-training-btn" data-catalog-key="${escapeHtml(item.catalogKey)}">${item.isExpired ? "Closed" : "Register Now"}</button>`
    : `<button type="button" class="card-action-btn apply-btn" data-catalog-key="${escapeHtml(item.catalogKey)}" data-resource-id="${item.dbId || ""}" data-resource-title="${escapeHtml(item.title)}" ${item.isExpired ? "disabled" : ""}>${item.isExpired ? "Closed" : "Apply Now"}</button>`;

  return `
    <article class="card opportunity-card ${extraClass}" data-catalog-key="${escapeHtml(item.catalogKey)}">
      <div class="card-top-row">
        <span class="card-icon" aria-hidden="true">${escapeHtml(item.icon)}</span>
        ${getBadgeHtml(item)}
      </div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      ${skillsHtml}
      <div class="card-meta-row">
        <span class="tag">${escapeHtml(item.category)}</span>
        ${secondTag ? `<span class="tag location-tag">${escapeHtml(secondTag)}</span>` : ""}
      </div>
      <div class="card-actions">
        <button type="button" class="btn-outline details-btn" data-catalog-key="${escapeHtml(item.catalogKey)}">View Details</button>
        <button type="button" class="btn-outline save-btn ${saved ? "is-saved" : ""}" data-catalog-key="${escapeHtml(item.catalogKey)}" aria-pressed="${saved ? "true" : "false"}">${saved ? "Saved ✓" : "Save"}</button>
        ${primaryBtn}
      </div>
    </article>
  `;
}

function renderResourceCard(item, extraClass = "") {
  if (item.type === "training" || item.type === "internship" || item.type === "job") {
    const starter = STARTER_CATALOG.find(
      (s) => s.type === item.type && s.title.toLowerCase() === String(item.title || "").trim().toLowerCase()
    );
    const normalized = normalizeOpportunity(starter, item);
    return renderOpportunityCard(normalized, extraClass);
  }

  const icon = TYPE_ICONS[item.type] || "📘";
  const category = item.category || item.type;
  const location = item.location ? `<span class="tag location-tag">${escapeHtml(item.location)}</span>` : "";
  const safeUrl = item.link_url && /^https?:\/\//i.test(item.link_url) ? item.link_url : "";
  const externalLink = safeUrl
    ? `<a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="card-action-btn" style="display:block;text-align:center;">Visit Official Link →</a>`
    : "";

  return `
    <article class="card ${extraClass}">
      <div class="card-icon" aria-hidden="true">${icon}</div>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <div class="card-meta-row">
        <span class="tag">${escapeHtml(category)}</span>
        ${location}
      </div>
      ${externalLink}
    </article>
  `;
}

function renderSchemeCard(item) {
  const safeUrl = item.link_url && /^https?:\/\//i.test(item.link_url) ? item.link_url : "#schemes";
  return `
    <article class="scheme-card">
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.description)}</p>
      <a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer">Official Website →</a>
    </article>
  `;
}

function renderSection(containerId, items, emptyMessage, renderer = renderResourceCard) {
  const el = document.getElementById(containerId);
  if (!el) return;
  if (!items.length) {
    el.innerHTML = `<p style="color:#64748b;grid-column:1/-1;text-align:center;">${escapeHtml(emptyMessage)}</p>`;
    return;
  }
  el.innerHTML = items.map((item) => renderer(item)).join("");
}

function syncAllSaveButtons() {
  document.querySelectorAll(".save-btn[data-catalog-key]").forEach((btn) => {
    const item = catalogRegistry.get(btn.dataset.catalogKey);
    const saved = isItemSaved(item);
    btn.classList.toggle("is-saved", saved);
    btn.setAttribute("aria-pressed", saved ? "true" : "false");
    btn.textContent = saved ? "Saved ✓" : "Save";
  });

  const modalSaveBtn = document.getElementById("detailsModalSaveBtn");
  if (modalSaveBtn && modalSaveBtn.dataset.catalogKey) {
    const item = catalogRegistry.get(modalSaveBtn.dataset.catalogKey);
    const saved = isItemSaved(item);
    modalSaveBtn.classList.toggle("is-saved", saved);
    modalSaveBtn.setAttribute("aria-pressed", saved ? "true" : "false");
    modalSaveBtn.textContent = saved ? "Saved ✓" : "Save / Bookmark";
  }

  const savedNavBtn = document.getElementById("savedOpen");
  if (savedNavBtn) {
    const count = getSavedItemsCount();
    savedNavBtn.textContent = count > 0 ? `Saved (${count})` : "Saved";
  }
}

function getSavedItemsCount() {
  const keys = new Set(localSavedKeys);
  catalogRegistry.forEach((item) => {
    if (item.dbId && savedDbIds.has(Number(item.dbId))) {
      keys.add(item.catalogKey);
    }
  });
  return keys.size;
}

async function syncSavedFromServer() {
  const token = localStorage.getItem("skillconnect_token");
  if (!token) {
    savedDbIds = new Set();
    syncAllSaveButtons();
    return;
  }
  try {
    const data = await apiRequest("/saved?item_type=resource");
    savedDbIds = new Set((data.resources || []).map((r) => Number(r.id)));
  } catch {
    savedDbIds = new Set();
  }
  syncAllSaveButtons();
}

function mergeCategoryWithStarter(type, dbRows) {
  const dbByTitle = new Map(
    (dbRows || []).map((row) => [String(row.title || "").trim().toLowerCase(), row])
  );
  const starterForType = STARTER_CATALOG.filter((s) => s.type === type);
  const merged = starterForType.map((starter) => {
    const key = starter.title.toLowerCase();
    const dbMatch = dbByTitle.get(key) || null;
    if (dbMatch) dbByTitle.delete(key);
    return normalizeOpportunity(starter, dbMatch);
  });

  // Append any extra admin-created rows from DB that are not part of the starter set
  dbByTitle.forEach((extraRow) => {
    merged.push(normalizeOpportunity(null, extraRow));
  });

  return merged;
}

async function loadFilterOptions() {
  try {
    const { categories = [], locations = [] } = await apiRequest("/resources/filters");
    const catSelect = document.getElementById("filterCategory");
    const locSelect = document.getElementById("filterLocation");
    if (catSelect) {
      catSelect.innerHTML = `<option value="all">All Categories</option>` +
        categories.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join("");
    }
    if (locSelect) {
      locSelect.innerHTML = `<option value="all">All Locations</option>` +
        locations.map((l) => `<option value="${escapeHtml(l)}">${escapeHtml(l)}</option>`).join("");
    }
  } catch {
    // Keep default options if API is unavailable
  }
}

async function loadPortalResources() {
  let byType = { skill: [], training: [], internship: [], job: [], scheme: [] };
  try {
    const { resources = [] } = await apiRequest("/resources");
    resources.forEach((item) => {
      if (byType[item.type]) byType[item.type].push(item);
    });
  } catch {
    // Graceful fallback: render full starter catalog even if backend/MySQL is offline
  }

  if (byType.skill.length) {
    renderSection("skills-grid", byType.skill, "No skill development programs found.");
    const trendingGrid = document.getElementById("trending-grid");
    if (trendingGrid) {
      trendingGrid.innerHTML = byType.skill.map((item) => renderResourceCard(item, "trending-card")).join("");
    }
  }

  const mergedTrainings = mergeCategoryWithStarter("training", byType.training);
  const mergedInternships = mergeCategoryWithStarter("internship", byType.internship);
  const mergedJobs = mergeCategoryWithStarter("job", byType.job);

  renderSection("training-grid", mergedTrainings, "No vocational training programs found.", renderOpportunityCard);
  renderSection("internships-grid", mergedInternships, "No internship opportunities found.", renderOpportunityCard);
  renderSection("jobs-grid", mergedJobs, "No employment opportunities found.", renderOpportunityCard);

  if (byType.scheme.length) {
    renderSection("schemes-grid", byType.scheme, "No government schemes found.", renderSchemeCard);
  }

  syncAllSaveButtons();
}

function setupDatabaseSearchAndFilters() {
  const searchInput = document.getElementById("skillSearch");
  const typeSelect = document.getElementById("filterType");
  const catSelect = document.getElementById("filterCategory");
  const locSelect = document.getElementById("filterLocation");
  const clearBtn = document.getElementById("clearFiltersBtn");
  const resultsWrap = document.getElementById("searchResultsWrap");
  const resultsGrid = document.getElementById("search-results-grid");
  const resultsCount = document.getElementById("searchResultsCount");

  if (!searchInput || !resultsWrap || !resultsGrid) return;

  let debounceTimer = null;

  async function runFilterQuery() {
    const search = searchInput.value.trim();
    const type = typeSelect ? typeSelect.value : "";
    const category = catSelect ? catSelect.value : "all";
    const location = locSelect ? locSelect.value : "all";

    const hasActiveFilter = Boolean(search || type || (category && category !== "all") || (location && location !== "all"));
    if (clearBtn) clearBtn.hidden = !hasActiveFilter;

    if (!hasActiveFilter) {
      resultsWrap.hidden = true;
      resultsGrid.innerHTML = "";
      return;
    }

    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (type) params.set("type", type);
    if (category && category !== "all") params.set("category", category);
    if (location && location !== "all") params.set("location", location);

    try {
      const { resources = [] } = await apiRequest(`/resources?${params.toString()}`);
      resultsWrap.hidden = false;
      if (resultsCount) {
        resultsCount.textContent = `${resources.length} matching result(s) from database`;
      }
      renderSection("search-results-grid", resources, "No matching opportunities found in database.");
      syncAllSaveButtons();
    } catch (error) {
      resultsWrap.hidden = false;
      if (resultsCount) resultsCount.textContent = error.message;
    }
  }

  searchInput.addEventListener("input", () => {
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runFilterQuery, 250);
  });
  [typeSelect, catSelect, locSelect].forEach((el) => {
    if (el) el.addEventListener("change", runFilterQuery);
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      searchInput.value = "";
      if (typeSelect) typeSelect.value = "";
      if (catSelect) catSelect.value = "all";
      if (locSelect) locSelect.value = "all";
      clearBtn.hidden = true;
      resultsWrap.hidden = true;
      resultsGrid.innerHTML = "";
    });
  }
}

function buildDetailsBodyHtml(item) {
  const safeUrl = item.link_url && /^https?:\/\//i.test(item.link_url) ? item.link_url : "";
  const verifiedNotice = item.isVerified
    ? `<div class="details-notice notice-verified"><strong>Verified Record:</strong> Source: ${escapeHtml(item.sourceName)}${item.verifiedAt ? ` (Verified: ${escapeHtml(String(item.verifiedAt).slice(0, 10))})` : ""}</div>`
    : `<div class="details-notice notice-example"><strong>${item.type === "training" ? "Starter Catalog Information" : "Example Listing (Unverified)"}:</strong> Provided for career exploration and SkillConnect demonstration. No unverified employer vacancy, salary, or government affiliation is claimed.</div>`;

  if (item.type === "training") {
    const learnList = (item.whatYouLearn || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("");
    const skillChips = (item.skillsGained || []).map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("");
    return `
      ${verifiedNotice}
      <div class="details-section">
        <h4>Short Introduction</h4>
        <p>${escapeHtml(item.description)}</p>
      </div>
      <div class="details-section">
        <h4>What Students Will Learn</h4>
        <ul class="details-list">${learnList}</ul>
      </div>
      <div class="details-section">
        <h4>Skills Gained</h4>
        <div class="skill-chips">${skillChips}</div>
      </div>
      <div class="details-kv-grid">
        <div class="details-kv">
          <span class="details-kv-label">Eligibility</span>
          <p>${escapeHtml(item.eligibility)}</p>
        </div>
        <div class="details-kv">
          <span class="details-kv-label">Duration &amp; Training Mode</span>
          <p>${escapeHtml(item.durationAndMode)}</p>
        </div>
      </div>
      <div class="details-section">
        <h4>Registration Information</h4>
        <p>${escapeHtml(item.registrationInfo)}</p>
        ${item.batchInfo ? `<p style="margin-top:6px;"><strong>Batches:</strong> ${escapeHtml(item.batchInfo)}</p>` : ""}
        ${safeUrl ? `<p style="margin-top:8px;"><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="details-official-link">Visit Official Registration Link →</a></p>` : ""}
      </div>
    `;
  }

  if (item.type === "internship") {
    const objectivesList = (item.learningObjectives || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("");
    const skillChips = (item.requiredSkills || []).map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("");
    return `
      ${verifiedNotice}
      <div class="details-section">
        <h4>Internship Overview</h4>
        <p>${escapeHtml(item.description)}</p>
      </div>
      <div class="details-section">
        <h4>Skills Required</h4>
        <div class="skill-chips">${skillChips}</div>
      </div>
      <div class="details-section">
        <h4>Learning Objectives</h4>
        <ul class="details-list">${objectivesList}</ul>
      </div>
      <div class="details-kv-grid">
        <div class="details-kv">
          <span class="details-kv-label">Eligibility</span>
          <p>${escapeHtml(item.eligibility)}</p>
        </div>
        <div class="details-kv">
          <span class="details-kv-label">Duration &amp; Mode</span>
          <p>${escapeHtml(item.durationAndMode)}</p>
        </div>
      </div>
      <div class="details-section">
        <h4>Application Instructions</h4>
        <p>${escapeHtml(item.applicationInstructions)}</p>
        ${safeUrl ? `<p style="margin-top:8px;"><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="details-official-link">Visit Official Application Link →</a></p>` : ""}
      </div>
    `;
  }

  // Employment Opportunity ("job")
  const respList = (item.responsibilities || []).map((line) => `<li>${escapeHtml(line)}</li>`).join("");
  const skillChips = (item.requiredSkills || []).map((s) => `<span class="skill-chip">${escapeHtml(s)}</span>`).join("");
  return `
    ${verifiedNotice}
    <div class="details-section">
      <h4>Job Description</h4>
      <p>${escapeHtml(item.description)}</p>
    </div>
    ${respList ? `
    <div class="details-section">
      <h4>Responsibilities</h4>
      <ul class="details-list">${respList}</ul>
    </div>` : ""}
    <div class="details-section">
      <h4>Required Skills</h4>
      <div class="skill-chips">${skillChips}</div>
    </div>
    <div class="details-kv-grid">
      <div class="details-kv">
        <span class="details-kv-label">Educational Qualifications</span>
        <p>${escapeHtml(item.qualifications)}</p>
      </div>
      <div class="details-kv">
        <span class="details-kv-label">Experience Level &amp; Location</span>
        <p>${escapeHtml(item.experienceLevel)} &bull; ${escapeHtml(item.location)}</p>
      </div>
    </div>
    <div class="details-section">
      <h4>Application Instructions</h4>
      <p>${escapeHtml(item.applicationInstructions)}</p>
      ${safeUrl ? `<p style="margin-top:8px;"><a href="${escapeHtml(safeUrl)}" target="_blank" rel="noopener noreferrer" class="details-official-link">Visit Official Application Link →</a></p>` : ""}
    </div>
  `;
}

function setupOpportunityModals() {
  // 1. Opportunity / Training Details Modal
  const detailsModal = document.createElement("div");
  detailsModal.id = "detailsModal";
  detailsModal.className = "account-modal";
  detailsModal.hidden = true;
  detailsModal.innerHTML = `
    <div class="account-modal-panel details-modal-panel" role="dialog" aria-modal="true" aria-labelledby="detailsModalTitle">
      <button type="button" id="detailsModalClose" class="modal-close" aria-label="Close">×</button>
      <div id="detailsModalBadges" class="details-badge-row"></div>
      <h2 id="detailsModalTitle"></h2>
      <div id="detailsModalBody" class="details-modal-body"></div>
      <div class="details-modal-footer">
        <button type="button" id="detailsModalBackBtn" class="btn-outline">← Back</button>
        <div class="details-footer-right">
          <button type="button" id="detailsModalSaveBtn" class="btn-outline save-btn" aria-pressed="false">Save / Bookmark</button>
          <button type="button" id="detailsModalPrimaryBtn" class="card-action-btn"></button>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(detailsModal);

  // 2. Vocational Training Registration Modal
  const trainingRegModal = document.createElement("div");
  trainingRegModal.id = "trainingRegModal";
  trainingRegModal.className = "account-modal";
  trainingRegModal.hidden = true;
  trainingRegModal.innerHTML = `
    <div class="account-modal-panel" role="dialog" aria-modal="true" aria-labelledby="trainingRegTitle">
      <button type="button" id="trainingRegClose" class="modal-close" aria-label="Close">×</button>
      <h2 id="trainingRegTitle">Register for Training</h2>
      <p id="trainingRegTarget" style="font-weight:600;color:#176b87;margin-bottom:8px;"></p>
      <p id="trainingRegNote" class="modal-helper-note"></p>
      <form id="trainingRegForm">
        <input type="hidden" id="trainingRegDbId">
        <input type="hidden" id="trainingRegCatalogKey">
        <label>Full Name
          <input id="trainingRegName" type="text" required minlength="2" maxlength="120" placeholder="Your full name">
        </label>
        <label>Contact Phone (optional)
          <input id="trainingRegPhone" type="tel" maxlength="25" placeholder="e.g. 9876543210">
        </label>
        <label>Preferred Batch / Timing (optional)
          <input id="trainingRegBatch" type="text" maxlength="120" placeholder="e.g. Morning, Weekend">
        </label>
        <label>Notes / Background (optional)
          <textarea id="trainingRegNotes" rows="3" maxlength="1500" placeholder="Share any prior experience or questions..."></textarea>
        </label>
        <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
          <button type="submit" class="primary-btn" id="trainingRegSubmitBtn">Submit Registration</button>
          <button type="button" class="btn-outline" id="trainingRegLoginBtn" hidden>Log In to Register</button>
        </div>
        <p id="trainingRegStatus" role="status" class="form-status-msg"></p>
      </form>
    </div>
  `;
  document.body.appendChild(trainingRegModal);

  // 3. Saved Items Modal
  const savedModal = document.createElement("div");
  savedModal.id = "savedModal";
  savedModal.className = "account-modal";
  savedModal.hidden = true;
  savedModal.innerHTML = `
    <div class="account-modal-panel" style="width:min(100%,640px);" role="dialog" aria-modal="true" aria-labelledby="savedModalTitle">
      <button type="button" id="savedModalClose" class="modal-close" aria-label="Close">×</button>
      <h2 id="savedModalTitle">Saved Programs &amp; Opportunities</h2>
      <p id="savedModalSub" class="modal-helper-note"></p>
      <div id="savedModalList" class="my-apps-list"></div>
    </div>
  `;
  document.body.appendChild(savedModal);

  let lastDetailsTrigger = null;
  let lastTrainingTrigger = null;
  let lastSavedTrigger = null;

  function closeDetailsModal() {
    detailsModal.hidden = true;
    if (lastDetailsTrigger && typeof lastDetailsTrigger.focus === "function") lastDetailsTrigger.focus();
  }

  function closeTrainingRegModal() {
    trainingRegModal.hidden = true;
    if (lastTrainingTrigger && typeof lastTrainingTrigger.focus === "function") lastTrainingTrigger.focus();
  }

  function closeSavedModal() {
    savedModal.hidden = true;
    if (lastSavedTrigger && typeof lastSavedTrigger.focus === "function") lastSavedTrigger.focus();
  }

  function openDetailsModal(catalogKey, triggerEl) {
    const item = catalogRegistry.get(catalogKey);
    if (!item) return;
    lastDetailsTrigger = triggerEl || document.activeElement;

    document.getElementById("detailsModalBadges").innerHTML = `
      ${getBadgeHtml(item)}
      <span class="tag">${escapeHtml(item.category)}</span>
      <span class="tag location-tag">${escapeHtml(item.location)}</span>
    `;
    document.getElementById("detailsModalTitle").textContent = `${item.icon} ${item.title}`;
    document.getElementById("detailsModalBody").innerHTML = buildDetailsBodyHtml(item);

    const saveBtn = document.getElementById("detailsModalSaveBtn");
    saveBtn.dataset.catalogKey = item.catalogKey;

    const primaryBtn = document.getElementById("detailsModalPrimaryBtn");
    primaryBtn.dataset.catalogKey = item.catalogKey;
    primaryBtn.disabled = item.isExpired;
    primaryBtn.textContent = item.isExpired
      ? "Closed"
      : item.type === "training"
        ? "Register Now"
        : "Apply Now";

    syncAllSaveButtons();
    detailsModal.hidden = false;
    document.getElementById("detailsModalClose").focus();
  }

  function openTrainingRegistrationModal(catalogKey, triggerEl) {
    const item = catalogRegistry.get(catalogKey);
    if (!item) return;
    lastTrainingTrigger = triggerEl || document.activeElement;

    const token = localStorage.getItem("skillconnect_token");
    const user = JSON.parse(localStorage.getItem("skillconnect_user") || "null");

    document.getElementById("trainingRegDbId").value = item.dbId || "";
    document.getElementById("trainingRegCatalogKey").value = item.catalogKey;
    document.getElementById("trainingRegTarget").textContent = item.title;
    document.getElementById("trainingRegName").value = user?.name || "";
    document.getElementById("trainingRegPhone").value = "";
    document.getElementById("trainingRegBatch").value = item.batchInfo || "";
    document.getElementById("trainingRegNotes").value = "";
    document.getElementById("trainingRegStatus").textContent = "";

    const noteEl = document.getElementById("trainingRegNote");
    const submitBtn = document.getElementById("trainingRegSubmitBtn");
    const loginBtn = document.getElementById("trainingRegLoginBtn");

    if (!token) {
      noteEl.textContent = "Please log in or register an account to submit a vocational training registration.";
      submitBtn.disabled = true;
      loginBtn.hidden = false;
    } else if (!item.dbId) {
      noteEl.textContent = "This is a starter catalog preview program and is not yet stored in your local MySQL database. Add it via Admin Dashboard to enable live database registration.";
      submitBtn.disabled = true;
      loginBtn.hidden = true;
    } else {
      noteEl.textContent = item.durationAndMode;
      submitBtn.disabled = false;
      loginBtn.hidden = true;
    }

    trainingRegModal.hidden = false;
    (token ? document.getElementById("trainingRegName") : loginBtn).focus();
  }

  async function toggleSaveItem(catalogKey) {
    const item = catalogRegistry.get(catalogKey);
    if (!item) return;
    const token = localStorage.getItem("skillconnect_token");
    const currentlySaved = isItemSaved(item);

    if (token && item.dbId) {
      try {
        if (currentlySaved && savedDbIds.has(Number(item.dbId))) {
          await apiRequest(`/saved/resource/${Number(item.dbId)}`, { method: "DELETE" });
          savedDbIds.delete(Number(item.dbId));
          localSavedKeys.delete(item.catalogKey);
          persistLocalSaved();
          syncAllSaveButtons();
          showToast(`Removed "${item.title}" from your saved items.`);
        } else {
          await apiRequest("/saved", {
            method: "POST",
            body: JSON.stringify({ item_type: "resource", item_id: Number(item.dbId) })
          });
          savedDbIds.add(Number(item.dbId));
          localSavedKeys.add(item.catalogKey);
          persistLocalSaved();
          syncAllSaveButtons();
          showToast(`Saved "${item.title}" to your SkillConnect account.`);
        }
        return;
      } catch (error) {
        if (error.code === "MIGRATION_REQUIRED" || error.status === 503) {
          // Fallback cleanly to local browser bookmarks when DB migration 002 has not been run
          if (currentlySaved) {
            localSavedKeys.delete(item.catalogKey);
            showToast(`Removed "${item.title}" from browser bookmarks.`);
          } else {
            localSavedKeys.add(item.catalogKey);
            showToast(`Saved "${item.title}" in browser preview (DB bookmark migration 002 not yet applied).`);
          }
          persistLocalSaved();
          syncAllSaveButtons();
          return;
        }
        showToast(error.message, true);
        return;
      }
    }

    // Guest or starter-catalog item without DB row: persist in browser preview with clear feedback
    if (currentlySaved) {
      localSavedKeys.delete(item.catalogKey);
      persistLocalSaved();
      syncAllSaveButtons();
      showToast(`Removed "${item.title}" from browser bookmarks.`);
    } else {
      localSavedKeys.add(item.catalogKey);
      persistLocalSaved();
      syncAllSaveButtons();
      showToast(
        token
          ? `Saved "${item.title}" in browser preview (starter item not yet stored in database).`
          : `Saved "${item.title}" in browser preview. Log in to sync bookmarks to your account.`
      );
    }
  }

  window.openSavedItemsModal = async (triggerEl) => {
    lastSavedTrigger = triggerEl || document.activeElement;
    const listEl = document.getElementById("savedModalList");
    const subEl = document.getElementById("savedModalSub");
    const token = localStorage.getItem("skillconnect_token");

    subEl.textContent = token
      ? "Showing your saved SkillConnect programs and browser bookmarks."
      : "Showing bookmarks saved in this browser. Log in to sync with your SkillConnect account.";

    const itemsToShow = [];
    const seen = new Set();

    if (token) {
      try {
        const { resources = [] } = await apiRequest("/saved?item_type=resource");
        resources.forEach((r) => {
          const starter = STARTER_CATALOG.find(
            (s) => s.type === r.type && s.title.toLowerCase() === String(r.title || "").trim().toLowerCase()
          );
          const norm = normalizeOpportunity(starter, r);
          savedDbIds.add(Number(r.id));
          itemsToShow.push(norm);
          seen.add(norm.catalogKey);
        });
      } catch {
        // Ignore if unmigrated; browser bookmarks still render below
      }
    }

    localSavedKeys.forEach((key) => {
      if (seen.has(key)) return;
      const item = catalogRegistry.get(key);
      if (item) {
        itemsToShow.push(item);
        seen.add(key);
      }
    });

    if (!itemsToShow.length) {
      listEl.innerHTML = `<p style="color:#64748b;">No saved items yet. Click <strong>Save</strong> on any training, internship, or job card to bookmark it.</p>`;
    } else {
      listEl.innerHTML = itemsToShow.map((item) => `
        <div class="my-app-item">
          <div>
            <strong>${escapeHtml(item.icon)} ${escapeHtml(item.title)}</strong>
            <div style="font-size:13px;color:#64748b;">
              ${escapeHtml(item.type)} &bull; ${escapeHtml(item.category)} &bull; ${item.isVerified ? "Verified" : "Example / Starter"}
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn-outline saved-view-btn" data-catalog-key="${escapeHtml(item.catalogKey)}">Details</button>
            <button type="button" class="btn-outline saved-remove-btn" data-catalog-key="${escapeHtml(item.catalogKey)}" style="color:#b91c1c;border-color:#fca5a5;">Remove</button>
          </div>
        </div>
      `).join("");
    }

    savedModal.hidden = false;
    document.getElementById("savedModalClose").focus();
  };

  document.getElementById("detailsModalClose").addEventListener("click", closeDetailsModal);
  document.getElementById("detailsModalBackBtn").addEventListener("click", closeDetailsModal);
  detailsModal.addEventListener("click", (e) => { if (e.target === detailsModal) closeDetailsModal(); });

  document.getElementById("trainingRegClose").addEventListener("click", closeTrainingRegModal);
  trainingRegModal.addEventListener("click", (e) => { if (e.target === trainingRegModal) closeTrainingRegModal(); });

  document.getElementById("savedModalClose").addEventListener("click", closeSavedModal);
  savedModal.addEventListener("click", (e) => { if (e.target === savedModal) closeSavedModal(); });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!trainingRegModal.hidden) closeTrainingRegModal();
      else if (!savedModal.hidden) closeSavedModal();
      else if (!detailsModal.hidden) closeDetailsModal();
    }
  });

  document.getElementById("detailsModalSaveBtn").addEventListener("click", (e) => {
    toggleSaveItem(e.currentTarget.dataset.catalogKey);
  });

  document.getElementById("detailsModalPrimaryBtn").addEventListener("click", (e) => {
    const key = e.currentTarget.dataset.catalogKey;
    const item = catalogRegistry.get(key);
    if (!item) return;
    detailsModal.hidden = true;
    if (item.type === "training") {
      openTrainingRegistrationModal(key, lastDetailsTrigger);
    } else if (typeof window.openApplyModalForItem === "function") {
      window.openApplyModalForItem(item, lastDetailsTrigger);
    }
  });

  document.getElementById("trainingRegLoginBtn").addEventListener("click", () => {
    trainingRegModal.hidden = true;
    if (typeof openAccountModalFn === "function") {
      openAccountModalFn("login", "Please log in to register for vocational training.");
    }
  });

  document.getElementById("trainingRegForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById("trainingRegStatus");
    const dbId = Number(document.getElementById("trainingRegDbId").value);
    if (!dbId) {
      statusEl.textContent = "This starter program is not yet stored in your MySQL database.";
      return;
    }

    const payload = {
      full_name: document.getElementById("trainingRegName").value.trim(),
      phone: document.getElementById("trainingRegPhone").value.trim(),
      preferred_batch: document.getElementById("trainingRegBatch").value.trim(),
      notes: document.getElementById("trainingRegNotes").value.trim()
    };

    statusEl.textContent = "Submitting registration...";
    try {
      const res = await apiRequest(`/trainings/${dbId}/register`, {
        method: "POST",
        body: JSON.stringify(payload)
      });
      statusEl.textContent = res.message;
      showToast(res.message);
      setTimeout(closeTrainingRegModal, 900);
    } catch (error) {
      if (error.code === "MIGRATION_REQUIRED" || error.status === 503) {
        statusEl.textContent = "Training registration table (migration 003) is not yet applied on your local MySQL database. Please verify with the training center directly.";
      } else {
        statusEl.textContent = error.message;
      }
    }
  });

  document.getElementById("savedModalList").addEventListener("click", async (e) => {
    const viewBtn = e.target.closest(".saved-view-btn");
    if (viewBtn) {
      const key = viewBtn.dataset.catalogKey;
      savedModal.hidden = true;
      openDetailsModal(key, lastSavedTrigger);
      return;
    }
    const removeBtn = e.target.closest(".saved-remove-btn");
    if (removeBtn) {
      await toggleSaveItem(removeBtn.dataset.catalogKey);
      window.openSavedItemsModal(lastSavedTrigger);
    }
  });

  // Delegated click handler for cards, View Details, Save, and Register Now
  document.body.addEventListener("click", (e) => {
    const detailsBtn = e.target.closest(".details-btn");
    if (detailsBtn) {
      openDetailsModal(detailsBtn.dataset.catalogKey, detailsBtn);
      return;
    }

    const saveBtn = e.target.closest(".save-btn");
    if (saveBtn && saveBtn.id !== "detailsModalSaveBtn") {
      toggleSaveItem(saveBtn.dataset.catalogKey);
      return;
    }

    const regBtn = e.target.closest(".register-training-btn");
    if (regBtn) {
      openTrainingRegistrationModal(regBtn.dataset.catalogKey, regBtn);
      return;
    }

    // Clicking anywhere on an opportunity card (excluding buttons/links) opens its details modal
    const card = e.target.closest(".opportunity-card[data-catalog-key]");
    if (card && !e.target.closest("button, a")) {
      openDetailsModal(card.dataset.catalogKey, card);
    }
  });
}

function setupApplicationAndMyAppsModals() {
  const applyModal = document.createElement("div");
  applyModal.id = "applyModal";
  applyModal.className = "account-modal";
  applyModal.hidden = true;
  applyModal.innerHTML = `
    <div class="account-modal-panel" role="dialog" aria-modal="true" aria-labelledby="applyModalTitle">
      <button type="button" id="applyModalClose" class="modal-close" aria-label="Close">×</button>
      <h2 id="applyModalTitle">Apply for Opportunity</h2>
      <p id="applyTargetTitle" style="font-weight:600;color:#176b87;margin-bottom:8px;"></p>
      <p id="applyHelperNote" class="modal-helper-note"></p>
      <form id="applyForm">
        <input type="hidden" id="applyResourceId">
        <label>Short Note / Why are you interested?
          <textarea id="applyMessage" rows="4" maxlength="2000" placeholder="Share your skills or interest..."></textarea>
        </label>
        <button type="submit" class="primary-btn" id="applySubmitBtn">Submit Application</button>
        <p id="applyStatus" role="status" class="form-status-msg"></p>
      </form>
    </div>
  `;
  document.body.appendChild(applyModal);

  const myAppsModal = document.createElement("div");
  myAppsModal.id = "myAppsModal";
  myAppsModal.className = "account-modal";
  myAppsModal.hidden = true;
  myAppsModal.innerHTML = `
    <div class="account-modal-panel" style="width:min(100%,600px);" role="dialog" aria-modal="true" aria-labelledby="myAppsTitle">
      <button type="button" id="myAppsClose" class="modal-close" aria-label="Close">×</button>
      <h2 id="myAppsTitle">My Applications</h2>
      <div id="myAppsContainer" class="my-apps-list"></div>
    </div>
  `;
  document.body.appendChild(myAppsModal);

  let lastApplyTrigger = null;
  let lastMyAppsTrigger = null;

  function closeApplyModal() {
    applyModal.hidden = true;
    if (lastApplyTrigger && typeof lastApplyTrigger.focus === "function") lastApplyTrigger.focus();
  }

  function closeMyAppsModal() {
    myAppsModal.hidden = true;
    if (lastMyAppsTrigger && typeof lastMyAppsTrigger.focus === "function") lastMyAppsTrigger.focus();
  }

  function openApplyModal(resourceId, title, triggerEl) {
    const token = localStorage.getItem("skillconnect_token");
    if (!token) {
      if (typeof openAccountModalFn === "function") {
        openAccountModalFn("login", "Please log in or register to apply for this opportunity.");
      }
      return;
    }
    lastApplyTrigger = triggerEl || document.activeElement;
    document.getElementById("applyResourceId").value = resourceId || "";
    document.getElementById("applyTargetTitle").textContent = title || "";
    document.getElementById("applyMessage").value = "";
    document.getElementById("applyStatus").textContent = "";

    const helperEl = document.getElementById("applyHelperNote");
    const submitBtn = document.getElementById("applySubmitBtn");
    if (!resourceId) {
      helperEl.textContent = "This starter example listing is not yet stored in your local MySQL database. Add it in Admin Dashboard to submit live applications.";
      submitBtn.disabled = true;
    } else {
      helperEl.textContent = "Example Listing: Submits a tracked application in SkillConnect.";
      submitBtn.disabled = false;
    }

    applyModal.hidden = false;
    document.getElementById("applyMessage").focus();
  }

  window.openApplyModalForItem = (item, triggerEl) => {
    openApplyModal(item?.dbId || "", item?.title || "", triggerEl);
  };

  document.getElementById("applyModalClose").addEventListener("click", closeApplyModal);
  document.getElementById("myAppsClose").addEventListener("click", closeMyAppsModal);
  applyModal.addEventListener("click", (e) => { if (e.target === applyModal) closeApplyModal(); });
  myAppsModal.addEventListener("click", (e) => { if (e.target === myAppsModal) closeMyAppsModal(); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!applyModal.hidden) closeApplyModal();
      if (!myAppsModal.hidden) closeMyAppsModal();
    }
  });

  document.body.addEventListener("click", (e) => {
    const btn = e.target.closest(".apply-btn");
    if (!btn) return;
    const item = btn.dataset.catalogKey ? catalogRegistry.get(btn.dataset.catalogKey) : null;
    const resId = item?.dbId || (btn.dataset.resourceId ? Number(btn.dataset.resourceId) : "");
    const title = item?.title || btn.dataset.resourceTitle || "";
    openApplyModal(resId, title, btn);
  });

  document.getElementById("applyForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const statusEl = document.getElementById("applyStatus");
    const resourceId = Number(document.getElementById("applyResourceId").value);
    if (!resourceId) {
      statusEl.textContent = "Starter listing is not yet stored in your MySQL database.";
      return;
    }
    const message = document.getElementById("applyMessage").value.trim();
    statusEl.textContent = "Submitting...";
    try {
      const res = await apiRequest("/applications", {
        method: "POST",
        body: JSON.stringify({ resource_id: resourceId, message })
      });
      statusEl.textContent = res.message;
      showToast(res.message);
      setTimeout(closeApplyModal, 700);
    } catch (error) {
      statusEl.textContent = error.message;
    }
  });

  window.openMyApplicationsModal = async (triggerEl) => {
    lastMyAppsTrigger = triggerEl || document.activeElement;
    const container = document.getElementById("myAppsContainer");
    container.textContent = "Loading your applications...";
    myAppsModal.hidden = false;
    document.getElementById("myAppsClose").focus();
    try {
      const { applications = [] } = await apiRequest("/applications/mine");
      if (!applications.length) {
        container.textContent = "You have not submitted any applications yet.";
        return;
      }
      container.innerHTML = applications.map((app) => `
        <div class="my-app-item">
          <div>
            <strong>${escapeHtml(app.title)}</strong>
            <div style="font-size:13px;color:#64748b;">
              ${escapeHtml(app.type)} &bull; ${escapeHtml(app.location || "Check provider")} &bull; Status: <strong>${escapeHtml(app.status)}</strong>
            </div>
          </div>
          <button type="button" class="secondary-btn withdraw-app-btn" data-app-id="${Number(app.id)}" style="color:#b91c1c;border-color:#b91c1c;padding:6px 12px;">Withdraw</button>
        </div>
      `).join("");
    } catch (error) {
      container.textContent = error.message;
    }
  };

  document.getElementById("myAppsContainer").addEventListener("click", async (e) => {
    const btn = e.target.closest(".withdraw-app-btn");
    if (!btn) return;
    if (!window.confirm("Withdraw this application?")) return;
    try {
      await apiRequest(`/applications/${Number(btn.dataset.appId)}`, { method: "DELETE" });
      window.openMyApplicationsModal(lastMyAppsTrigger);
    } catch (error) {
      window.alert(error.message);
    }
  });
}

function setupContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const statusEl = document.getElementById("contactStatus");
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusEl.textContent = "Sending...";
    try {
      const payload = {
        name: document.getElementById("contactName").value.trim(),
        email: document.getElementById("contactEmail").value.trim(),
        subject: document.getElementById("contactSubject").value.trim(),
        message: document.getElementById("contactMessage").value.trim()
      };
      const res = await apiRequest("/contacts", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      statusEl.textContent = res.message;
      form.reset();
    } catch (error) {
      statusEl.textContent = error.message;
    }
  });
}

function addAccountControls() {
  const nav = document.querySelector(".navbar");
  if (!nav || document.getElementById("accountControls")) return;

  const controls = document.createElement("div");
  controls.id = "accountControls";
  controls.className = "account-controls";
  controls.innerHTML = `
    <button type="button" id="savedOpen" class="nav-button">Saved</button>
    <button type="button" id="loginOpen" class="nav-button">Login</button>
    <button type="button" id="registerOpen" class="nav-button">Register</button>
  `;
  nav.appendChild(controls);

  const modal = document.createElement("div");
  modal.id = "accountModal";
  modal.className = "account-modal";
  modal.hidden = true;
  modal.innerHTML = `
    <div class="account-modal-panel" role="dialog" aria-modal="true" aria-labelledby="accountTitle">
      <button type="button" id="modalClose" class="modal-close" aria-label="Close">×</button>
      <h2 id="accountTitle">Login to SkillConnect</h2>
      <form id="accountForm">
        <label id="nameLabel" hidden>Full name
          <input id="accountName" name="name" autocomplete="name">
        </label>
        <label>Email
          <input id="accountEmail" name="email" type="email" required autocomplete="email">
        </label>
        <label>Password
          <input id="accountPassword" name="password" type="password" minlength="8" required autocomplete="current-password">
        </label>
        <button type="submit" class="primary-btn" id="accountSubmit">Login</button>
        <p id="accountMessage" role="status"></p>
      </form>
    </div>
  `;
  document.body.appendChild(modal);

  let mode = "login";
  let lastTriggerEl = null;
  const title = document.getElementById("accountTitle");
  const nameLabel = document.getElementById("nameLabel");
  const nameInput = document.getElementById("accountName");
  const emailInput = document.getElementById("accountEmail");
  const passwordInput = document.getElementById("accountPassword");
  const submit = document.getElementById("accountSubmit");
  const message = document.getElementById("accountMessage");

  function open(nextMode, infoMessage = "") {
    lastTriggerEl = document.activeElement;
    mode = nextMode;
    title.textContent = mode === "login" ? "Login to SkillConnect" : "Create your account";
    nameLabel.hidden = mode === "login";
    nameInput.required = mode === "register";
    passwordInput.autocomplete = mode === "login" ? "current-password" : "new-password";
    submit.textContent = mode === "login" ? "Login" : "Register";
    message.textContent = infoMessage;
    modal.hidden = false;
    (mode === "register" ? nameInput : emailInput).focus();
  }
  openAccountModalFn = open;

  function close() {
    modal.hidden = true;
    if (lastTriggerEl && typeof lastTriggerEl.focus === "function") {
      lastTriggerEl.focus();
    }
  }

  document.getElementById("modalClose").addEventListener("click", close);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !modal.hidden) {
      close();
    }
  });

  document.getElementById("accountForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    message.textContent = "Please wait...";
    const body = {
      name: nameInput.value.trim(),
      email: emailInput.value.trim(),
      password: passwordInput.value
    };

    try {
      const result = await apiRequest(`/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(body)
      });
      localStorage.setItem("skillconnect_token", result.token);
      localStorage.setItem("skillconnect_user", JSON.stringify(result.user));
      message.textContent = result.message;
      setTimeout(() => {
        close();
        updateAccountControls(open);
        syncSavedFromServer();
      }, 500);
    } catch (error) {
      message.textContent = error.message;
    }
  });

  const storedToken = localStorage.getItem("skillconnect_token");
  if (storedToken) {
    apiRequest("/auth/me")
      .then(({ user }) => {
        localStorage.setItem("skillconnect_user", JSON.stringify(user));
        updateAccountControls(open);
        syncSavedFromServer();
      })
      .catch(() => {
        localStorage.removeItem("skillconnect_token");
        localStorage.removeItem("skillconnect_user");
        updateAccountControls(open);
        syncSavedFromServer();
      });
  } else {
    updateAccountControls(open);
    syncSavedFromServer();
  }
}

function updateAccountControls(openModalFn) {
  const controls = document.getElementById("accountControls");
  if (!controls) return;
  const user = JSON.parse(localStorage.getItem("skillconnect_user") || "null");
  const count = getSavedItemsCount();
  const savedLabel = count > 0 ? `Saved (${count})` : "Saved";

  if (user) {
    controls.innerHTML = `
      <span class="welcome-user">Hi, ${escapeHtml(user.name)}</span>
      <button type="button" id="savedOpen" class="nav-button">${savedLabel}</button>
      <button type="button" id="myAppsOpen" class="nav-button">My Applications</button>
      ${user.role === "admin" ? '<a class="nav-button" href="/admin.html">Admin</a>' : ""}
      <button type="button" id="logoutButton" class="nav-button">Logout</button>
    `;
    document.getElementById("myAppsOpen").addEventListener("click", (e) => {
      if (typeof window.openMyApplicationsModal === "function") {
        window.openMyApplicationsModal(e.currentTarget);
      }
    });
    document.getElementById("logoutButton").addEventListener("click", () => {
      localStorage.removeItem("skillconnect_token");
      localStorage.removeItem("skillconnect_user");
      savedDbIds = new Set();
      updateAccountControls(openModalFn);
      syncAllSaveButtons();
    });
  } else {
    controls.innerHTML = `
      <button type="button" id="savedOpen" class="nav-button">${savedLabel}</button>
      <button type="button" id="loginOpen" class="nav-button">Login</button>
      <button type="button" id="registerOpen" class="nav-button">Register</button>
    `;
    if (typeof openModalFn === "function") {
      document.getElementById("loginOpen").addEventListener("click", () => openModalFn("login"));
      document.getElementById("registerOpen").addEventListener("click", () => openModalFn("register"));
    }
  }

  const savedBtn = document.getElementById("savedOpen");
  if (savedBtn) {
    savedBtn.addEventListener("click", (e) => {
      if (typeof window.openSavedItemsModal === "function") {
        window.openSavedItemsModal(e.currentTarget);
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadLocalSaved();
  seedInitialCatalogRegistry();
  addAccountControls();
  setupDatabaseSearchAndFilters();
  setupOpportunityModals();
  setupApplicationAndMyAppsModals();
  setupContactForm();
  loadFilterOptions();
  loadPortalResources();
});

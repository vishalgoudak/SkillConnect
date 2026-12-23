const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = process.env.JWT_SECRET || "test_milestone2_secret_key";

const pool = require("../config/db");

const sampleResources = [
  { id: 1, type: "skill", title: "Web Development", description: "Learn HTML, CSS, JS", category: "Technical Skills", location: "Online", link_url: "", is_active: 1 },
  { id: 2, type: "training", title: "Solar Technology", description: "Learn solar energy systems", category: "Green Energy", location: "Local", link_url: "", is_active: 1 },
  { id: 3, type: "internship", title: "Web Development Intern", description: "Frontend and backend", category: "Example Listing", location: "Check provider", link_url: "", is_active: 1 },
  { id: 4, type: "job", title: "Junior Web Developer", description: "Entry-level web dev", category: "Example Listing", location: "Local", link_url: "", is_active: 1 },
  { id: 5, type: "scheme", title: "Skill India", description: "National skill initiatives", category: "Government", location: "India", link_url: "https://www.skillindiadigital.gov.in/", is_active: 1 }
];

const originalQuery = pool.query.bind(pool);
pool.query = async (sql, params = []) => {
  const s = String(sql).trim();
  if (s === "SELECT 1") return [[{ 1: 1 }]];
  if (s.startsWith("SELECT DISTINCT category")) {
    return [[...new Set(sampleResources.filter((r) => r.is_active).map((r) => r.category))].map((category) => ({ category }))];
  }
  if (s.startsWith("SELECT DISTINCT location")) {
    return [[...new Set(sampleResources.filter((r) => r.is_active).map((r) => r.location))].map((location) => ({ location }))];
  }
  if (s.startsWith("SELECT id, type, title, description, category, location, link_url, created_at FROM resources WHERE id = ?")) {
    const row = sampleResources.find((r) => r.id === Number(params[0]) && r.is_active === 1);
    return [row ? [row] : []];
  }
  if (s.startsWith("SELECT id, type, title, description, category, location, link_url, created_at FROM resources WHERE is_active = 1")) {
    let rows = sampleResources.filter((r) => r.is_active === 1);
    let idx = 0;
    if (s.includes("AND type = ?")) {
      const typeVal = params[idx++];
      rows = rows.filter((r) => r.type === typeVal);
    }
    if (s.includes("AND category = ?")) {
      const catVal = params[idx++];
      rows = rows.filter((r) => r.category === catVal);
    }
    if (s.includes("AND location = ?")) {
      const locVal = params[idx++];
      rows = rows.filter((r) => r.location === locVal);
    }
    if (s.includes("AND (title LIKE ?")) {
      const term = String(params[idx]).replace(/%/g, "").toLowerCase();
      rows = rows.filter((r) =>
        [r.title, r.description, r.category, r.location].some((v) => String(v).toLowerCase().includes(term))
      );
    }
    return [rows];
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
  if (s.startsWith("UPDATE resources SET type=?")) {
    const id = Number(params[7]);
    const item = sampleResources.find((r) => r.id === id);
    if (!item) return [{ affectedRows: 0 }];
    Object.assign(item, {
      type: params[0],
      title: params[1],
      description: params[2],
      category: params[3],
      location: params[4],
      link_url: params[5],
      is_active: params[6]
    });
    return [{ affectedRows: 1 }];
  }
  if (s.startsWith("UPDATE resources SET is_active = 0 WHERE id = ?")) {
    const item = sampleResources.find((r) => r.id === Number(params[0]));
    if (!item) return [{ affectedRows: 0 }];
    item.is_active = 0;
    return [{ affectedRows: 1 }];
  }
  return [[]];
};

const app = require("../server");

async function run() {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;

  async function req(path, options = {}) {
    const res = await fetch(`${baseUrl}${path}`, {
      ...options,
      headers: { "Content-Type": "application/json", ...(options.headers || {}) }
    });
    const text = await res.text();
    let json = null;
    try { json = JSON.parse(text); } catch { json = text; }
    return { status: res.status, data: json };
  }

  try {
    // 1. Filter options endpoint
    const filters = await req("/api/resources/filters");
    assert.equal(filters.status, 200);
    assert.ok(filters.data.categories.includes("Green Energy"));
    assert.ok(filters.data.locations.includes("Local"));

    // 2. Combined search + type + location filter
    const filtered = await req("/api/resources?type=job&location=Local&search=Developer");
    assert.equal(filtered.status, 200);
    assert.equal(filtered.data.resources.length, 1);
    assert.equal(filtered.data.resources[0].title, "Junior Web Developer");

    // 3. Single resource fetch
    const single = await req("/api/resources/1");
    assert.equal(single.status, 200);
    assert.equal(single.data.resource.title, "Web Development");

    // 4. Admin CRUD cycle (Create -> Read -> Update -> Delete/Deactivate)
    const adminToken = jwt.sign(
      { id: 1, email: "admin@example.com", role: "admin", name: "Admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    const created = await req("/api/resources", {
      method: "POST",
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        type: "training",
        title: "EV Diagnostics",
        description: "Hands-on electric vehicle servicing.",
        category: "Automotive",
        location: "Local"
      })
    });
    assert.equal(created.status, 201);
    const createdId = created.data.id;

    const updated = await req(`/api/resources/${createdId}`, {
      method: "PUT",
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        type: "training",
        title: "EV Diagnostics Updated",
        description: "Updated hands-on electric vehicle servicing.",
        category: "Automotive",
        location: "Local"
      })
    });
    assert.equal(updated.status, 200);

    const verifyUpdated = await req(`/api/resources/${createdId}`);
    assert.equal(verifyUpdated.data.resource.title, "EV Diagnostics Updated");

    const deactivated = await req(`/api/resources/${createdId}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${adminToken}` }
    });
    assert.equal(deactivated.status, 200);

    const afterDelete = await req(`/api/resources/${createdId}`);
    assert.equal(afterDelete.status, 404);

    // 5. Frontend HTML & JS assets include Milestone 2 dynamic hooks
    const html = await (await fetch(`${baseUrl}/`)).text();
    assert.ok(html.includes('id="filterType"'));
    assert.ok(html.includes('id="filterCategory"'));
    assert.ok(html.includes('id="filterLocation"'));
    assert.ok(html.includes('id="skills-grid"'));
    assert.ok(html.includes('id="contactForm"'));

    const adminJs = await (await fetch(`${baseUrl}/admin.js`)).text();
    assert.ok(adminJs.includes("Update resource"));

    console.log("ALL MILESTONE 2 TESTS PASSED!");
  } finally {
    pool.query = originalQuery;
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error("TEST FAILURE:", err);
  process.exit(1);
});

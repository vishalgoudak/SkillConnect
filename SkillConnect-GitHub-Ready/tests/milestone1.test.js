const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");

process.env.JWT_SECRET = process.env.JWT_SECRET || "test_milestone1_secret_key";

const validate = require("../middleware/validate");
const pool = require("../config/db");

// Track simulated applications in-memory so duplicate & ownership checks are exercised without touching MySQL
const appliedPairs = new Set();
const originalQuery = pool.query.bind(pool);
pool.query = async (sql, params = []) => {
  const normalized = String(sql).trim().toUpperCase();
  if (normalized === "SELECT 1") {
    return [[{ 1: 1 }]];
  }
  if (normalized.startsWith("SELECT ID FROM USERS WHERE EMAIL")) {
    return [[]];
  }
  if (normalized.startsWith("INSERT INTO USERS")) {
    return [{ insertId: 101 }];
  }
  if (normalized.startsWith("INSERT INTO CONTACTS")) {
    return [{ insertId: 201 }];
  }
  if (normalized.startsWith("SELECT ID, TYPE FROM RESOURCES")) {
    return [[{ id: 1, type: "job" }]];
  }
  if (normalized.startsWith("SELECT ID, TYPE, TITLE")) {
    return [[{ id: 1, type: "skill", title: "Web Development", description: "Learn HTML, CSS, JS", category: "Technical Skills", location: "Online", link_url: "" }]];
  }
  if (normalized.startsWith("INSERT INTO APPLICATIONS")) {
    const key = `${params[0]}:${params[1]}`;
    if (appliedPairs.has(key)) {
      const dupErr = new Error("Duplicate entry");
      dupErr.code = "ER_DUP_ENTRY";
      throw dupErr;
    }
    appliedPairs.add(key);
    return [{ insertId: 301 }];
  }
  if (normalized.startsWith("SELECT A.ID, A.STATUS") && normalized.includes("WHERE A.USER_ID = ?")) {
    return [[{ id: 301, status: "pending", message: "Interested", title: "Web Dev", type: "job", location: "Local" }]];
  }
  if (normalized.startsWith("DELETE FROM APPLICATIONS WHERE ID = ? AND USER_ID = ?")) {
    // Only user 101 owns application 301
    if (Number(params[0]) === 301 && Number(params[1]) === 101) {
      return [{ affectedRows: 1 }];
    }
    return [{ affectedRows: 0 }];
  }
  if (normalized.startsWith("DELETE FROM APPLICATIONS WHERE ID = ?")) {
    return [{ affectedRows: 1 }];
  }
  return [[]];
};

const app = require("../server");

async function run() {
  // 1. Unit tests for middleware/validate.js
  assert.equal(validate.sanitizeText("  hello  "), "hello");
  assert.equal(validate.sanitizeText(null), "");
  assert.equal(validate.isValidEmail("user@example.com"), true);
  assert.equal(validate.isValidEmail("bad-email"), false);
  assert.equal(validate.isValidHttpUrl(""), true);
  assert.equal(validate.isValidHttpUrl("https://www.skillindiadigital.gov.in/"), true);
  assert.equal(validate.isValidHttpUrl("javascript:alert(1)"), false);
  assert.equal(validate.parsePositiveInt("5"), 5);
  assert.equal(validate.parsePositiveInt("-1"), null);
  assert.equal(validate.parsePositiveInt("abc"), null);
  assert.equal(validate.isWithinLength("hello", 2, 10), true);
  assert.equal(validate.isWithinLength("a", 2, 10), false);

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
    return { status: res.status, headers: res.headers, data: json };
  }

  try {
    // Item 5 & 10: Security headers + health + static frontend + resources GET
    const health = await req("/api/health");
    assert.equal(health.status, 200);
    assert.equal(health.data.success, true);
    assert.equal(health.headers.get("x-content-type-options"), "nosniff");
    assert.equal(health.headers.get("x-frame-options"), "SAMEORIGIN");

    const resourcesGet = await req("/api/resources");
    assert.equal(resourcesGet.status, 200);
    assert.equal(resourcesGet.data.success, true);

    const homeRes = await fetch(`${baseUrl}/`);
    assert.equal(homeRes.status, 200);
    const homeHtml = await homeRes.text();
    assert.ok(homeHtml.includes('href="#jobs" class="nav-button"'));

    const scriptRes = await fetch(`${baseUrl}/script.js`);
    assert.equal(scriptRes.status, 200);
    const scriptText = await scriptRes.text();
    assert.ok(scriptText.includes('event.key === "Escape"'));
    assert.ok(scriptText.includes("lastTriggerEl.focus()"));

    const adminRes = await fetch(`${baseUrl}/admin.html`);
    assert.equal(adminRes.status, 200);

    // Item 4 & 6: Auth rate limiting headers + max length validation
    const badEmailReg = await req("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name: "Test User", email: "not-an-email", password: "Password123" })
    });
    assert.equal(badEmailReg.status, 400);
    assert.ok(badEmailReg.headers.get("ratelimit-limit") || badEmailReg.headers.get("ratelimit"));

    const tooLongNameReg = await req("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name: "A".repeat(121), email: "long@example.com", password: "Password123" })
    });
    assert.equal(tooLongNameReg.status, 400);

    const goodReg = await req("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({ name: "Test User", email: "test@example.com", password: "Password123" })
    });
    assert.equal(goodReg.status, 201);
    const learnerToken = goodReg.data.token;
    const otherLearnerToken = jwt.sign(
      { id: 999, email: "other@example.com", role: "learner", name: "Other User" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );
    const adminToken = jwt.sign(
      { id: 1, email: "admin@example.com", role: "admin", name: "Admin" },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    // Item 8: Admin operations require admin authentication (401 unauth, 403 learner)
    const unauthAdminPost = await req("/api/resources", {
      method: "POST",
      body: JSON.stringify({ type: "skill", title: "Test", description: "Test desc" })
    });
    assert.equal(unauthAdminPost.status, 401);

    const learnerAdminPost = await req("/api/resources", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ type: "skill", title: "Test", description: "Test desc" })
    });
    assert.equal(learnerAdminPost.status, 403);

    const learnerAdminApps = await req("/api/applications", {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(learnerAdminApps.status, 403);

    const learnerAdminContacts = await req("/api/contacts", {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(learnerAdminContacts.status, 403);

    // Item 6: Resource URL XSS + max length rejection
    const badUrlRes = await req("/api/resources", {
      method: "POST",
      headers: { Authorization: `Bearer ${adminToken}` },
      body: JSON.stringify({
        type: "scheme",
        title: "Bad Scheme",
        description: "Testing URL validation",
        link_url: "javascript:alert(1)"
      })
    });
    assert.equal(badUrlRes.status, 400);

    // Item 6: Contact max length + valid submission
    const tooLongContact = await req("/api/contacts", {
      method: "POST",
      body: JSON.stringify({
        name: "Learner",
        email: "learner@example.com",
        subject: "Question",
        message: "M".repeat(3001)
      })
    });
    assert.equal(tooLongContact.status, 400);

    // Item 1, 2, 3, 9: Application auth, ownership, duplicate prevention, and cross-user protection
    const unauthApply = await req("/api/applications", {
      method: "POST",
      body: JSON.stringify({ resource_id: 1, message: "Unauthenticated" })
    });
    assert.equal(unauthApply.status, 401);

    const tooLongAppMsg = await req("/api/applications", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ resource_id: 1, message: "X".repeat(2001) })
    });
    assert.equal(tooLongAppMsg.status, 400);

    const goodApp = await req("/api/applications", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ resource_id: 1, message: "Interested in this role." })
    });
    assert.equal(goodApp.status, 201);

    // Duplicate application by same user for same resource -> 409
    const dupApp = await req("/api/applications", {
      method: "POST",
      headers: { Authorization: `Bearer ${learnerToken}` },
      body: JSON.stringify({ resource_id: 1, message: "Applying again." })
    });
    assert.equal(dupApp.status, 409);

    // Learner views own applications
    const myApps = await req("/api/applications/mine", {
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(myApps.status, 200);
    assert.equal(myApps.data.applications.length, 1);

    // Other user cannot update status (403) or withdraw learner's application (404)
    const otherPatchStatus = await req("/api/applications/301/status", {
      method: "PATCH",
      headers: { Authorization: `Bearer ${otherLearnerToken}` },
      body: JSON.stringify({ status: "accepted" })
    });
    assert.equal(otherPatchStatus.status, 403);

    const otherDeleteApp = await req("/api/applications/301", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${otherLearnerToken}` }
    });
    assert.equal(otherDeleteApp.status, 404);

    // Owner can withdraw own application (200)
    const ownerDeleteApp = await req("/api/applications/301", {
      method: "DELETE",
      headers: { Authorization: `Bearer ${learnerToken}` }
    });
    assert.equal(ownerDeleteApp.status, 200);

    console.log("ALL MILESTONE 1 VERIFICATION AUDIT TESTS PASSED!");
  } finally {
    pool.query = originalQuery;
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error("TEST FAILURE:", err);
  process.exit(1);
});

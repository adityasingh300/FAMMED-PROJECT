/**
 * Automated Node built-in test runner suite for FAMEDD Studio logic, assets & live HTTP server.
 * Run with: npm test  (or node --test tests/famedd.test.js)
 */

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const {
  PROJECTS,
  INSIGHTS,
  filterProjects,
  calculateEstimate,
  validateContactForm,
} = require("../js/famedd-app.js");
const { createServer } = require("../server.js");

const ROOT_DIR = path.resolve(__dirname, "..");

describe("Portfolio Filtering", () => {
  it("returns all projects for 'all' or empty category", () => {
    assert.equal(filterProjects(PROJECTS, "all").length, PROJECTS.length);
    assert.equal(filterProjects(PROJECTS, "").length, PROJECTS.length);
  });

  it("filters projects cleanly by category", () => {
    const branding = filterProjects(PROJECTS, "branding");
    assert.equal(branding.length, 1);
    assert.equal(branding[0].id, "ys-enterprises");
  });

  it("ensures every project & insight asset image exists on disk", () => {
    for (const p of [...PROJECTS, ...INSIGHTS]) {
      const fullPath = path.join(ROOT_DIR, p.image);
      assert.ok(fs.existsSync(fullPath), `Missing image asset: ${p.image}`);
    }
  });
});

describe("Project Budget & Scope Estimator", () => {
  it("computes standard Custom Web App base range accurately", () => {
    const res = calculateEstimate("web", [], "standard");
    assert.equal(res.minBudget, 1500);
    assert.equal(res.maxBudget, 3500);
    assert.equal(res.estimatedWeeks, 4);
    assert.ok(res.formattedRange.includes("$1,500"));
  });

  it("adds optional capabilities and fast-track rush multiplier", () => {
    const res = calculateEstimate("brand", ["cms", "api"], "rush");
    assert.equal(res.minBudget, 2813);
    assert.equal(res.maxBudget, 4688);
    assert.ok(res.estimatedWeeks >= 1);
  });
});

describe("Contact Form & Math Captcha Validation", () => {
  it("passes with valid fields and matching captcha", () => {
    const result = validateContactForm(
      {
        name: "Aditya Kumar",
        email: "aditya.kumar+studio@gmail.com",
        phone: "+91 98765 43210",
        comments: "Looking to redesign our corporate SaaS web presence.",
        verify: "9",
      },
      9
    );
    assert.equal(result.valid, true);
    assert.deepEqual(result.errors, {});
  });

  it("rejects bad email, short comment, and incorrect captcha", () => {
    const result = validateContactForm(
      {
        name: "A",
        email: "not-an-email",
        phone: "abc",
        comments: "Hi",
        verify: "4",
      },
      11
    );
    assert.equal(result.valid, false);
    assert.ok(result.errors.name);
    assert.ok(result.errors.email);
    assert.ok(result.errors.phone);
    assert.ok(result.errors.comments);
    assert.ok(result.errors.verify);
  });
});

describe("Live HTTP Server & Inquiry API", () => {
  it("serves pages, health check, and persists valid inquiries cleanly", async () => {
    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "famedd-test-"));
    const storageFile = path.join(tmpDir, "inquiries.json");
    const server = createServer({ rootDir: ROOT_DIR, storageFile });

    await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
    const { port } = server.address();
    const base = `http://127.0.0.1:${port}`;

    try {
      for (const route of ["/", "/aboutus.html", "/contact.html", "/css/famedd-ui.css", "/js/famedd-app.js"]) {
        const res = await fetch(`${base}${route}`);
        assert.equal(res.status, 200, `Expected 200 for ${route}`);
      }

      const healthRes = await fetch(`${base}/health`);
      assert.equal(healthRes.status, 200);
      assert.equal((await healthRes.json()).status, "healthy");

      // Reject bad inquiry with 400
      const badRes = await fetch(`${base}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: "A", email: "bad", comments: "hi" }),
      });
      assert.equal(badRes.status, 400);

      // Persist valid inquiry
      const okRes = await fetch(`${base}/api/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Aditya Kumar",
          email: "aditya@example.com",
          phone: "+91 98765 43210",
          budget: "$1,500 – $3,500",
          comments: "Build a full-stack digital studio showcase site.",
        }),
      });
      assert.equal(okRes.status, 201);
      const saved = await okRes.json();
      assert.equal(saved.success, true);

      const listRes = await fetch(`${base}/api/inquiries`);
      assert.equal(listRes.status, 200);
      const listData = await listRes.json();
      assert.equal(listData.inquiries.length, 1);
      assert.equal(listData.inquiries[0].name, "Aditya Kumar");
    } finally {
      server.close();
      fs.rmSync(tmpDir, { recursive: true, force: true });
    }
  });
});

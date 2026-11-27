/**
 * Automated Node built-in test runner suite for FAMEDD Studio logic & assets.
 * Run with: node --test tests/famedd.test.js
 */

const { describe, it } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const {
  PROJECTS,
  INSIGHTS,
  filterProjects,
  calculateEstimate,
  validateContactForm,
} = require("../js/famedd-app.js");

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
    // base brand (1000..2500) + cms(500) + api(750) => 2250..3750 * 1.25 => 2813..4688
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

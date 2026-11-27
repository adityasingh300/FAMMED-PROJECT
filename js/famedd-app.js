/**
 * FAMEDD Digital Studio — Interactive UI, Case Studies, Project Estimator & Validation
 */

(function (global) {
  "use strict";

  // ── Domain Data ───────────────────────────────────────────────────────────
  const PROJECTS = [
    {
      id: "ys-enterprises",
      title: "YS Enterprises — Auto Parts Platform",
      category: "branding",
      year: "2023",
      image: "images/yes enterprises.png",
      summary:
        "Complete digital storefront and B2B auto-parts catalog architecture engineered for fast distributor discovery.",
      deliverables: ["Brand Identity", "Responsive Catalog UI", "SEO Architecture"],
      impact: "+145% wholesale quote inquiries in 90 days",
    },
    {
      id: "webaroon",
      title: "Webaroon — Creative Agency Rebrand",
      category: "design",
      year: "2023",
      image: "images/webaroon.png",
      summary:
        "Interactive web presence with editorial typography, WebGL motion transitions, and conversion-focused case studies.",
      deliverables: ["Design System", "Motion UI", "Case Study Hub"],
      impact: "2.4x longer average session duration",
    },
    {
      id: "fueltoys",
      title: "Fueltoys — Automotive Experience",
      category: "automotive",
      year: "2023",
      image: "images/fueltoys.png",
      summary:
        "High-octane showcase site for bespoke automotive tuning and curated performance accessories.",
      deliverables: ["3D Configurator UI", "Performance Tuning", "Visual Direction"],
      impact: "99/100 Lighthouse performance score",
    },
    {
      id: "integrated-solutions",
      title: "Integrated Solutions — Swing Machinery",
      category: "industrial",
      year: "2023",
      image: "images/integrated solutions.png",
      summary:
        "Enterprise industrial machinery showcase featuring spec sheets, lead capture workflows, and multi-region support.",
      deliverables: ["Product Spec Portal", "Lead CRM Integration", "Multilingual Ready"],
      impact: "+68% qualified enterprise demo bookings",
    },
  ];

  const INSIGHTS = [
    {
      id: "agency-year",
      tag: "Insights · Recognition",
      title: "How Performance-First Craft Earned Our Agency Recognition",
      image: "images/news01.jpg",
      body:
        "Modern digital studios must balance bold visual storytelling with sub-second Core Web Vitals. Here is how FAMEDD pairs modular CSS design systems with hardware-accelerated motion.",
    },
    {
      id: "redesign-approach",
      tag: "Engineering · UI/UX",
      title: "How We Approached Our Own Studio Platform Redesign",
      image: "images/news02.jpg",
      body:
        "By stripping 16,000+ lines of duplicate inline styles into a unified token-based theme system supporting Dark & Light modes, we cut initial page weight by over 90%.",
    },
    {
      id: "design-systems",
      tag: "Design Systems · Scale",
      title: "Building Interactive Estimators That Convert Prospects",
      image: "images/news03.jpg",
      body:
        "Transparent scope-and-budget estimators build immediate buyer trust. Learn how interactive add-on selection reduces back-and-forth sales discovery calls.",
    },
  ];

  const SERVICE_BASE_RATES = {
    web: { label: "Custom Web App", min: 1500, max: 3500, weeks: 4 },
    brand: { label: "Brand Identity & UI", min: 1000, max: 2500, weeks: 3 },
    ecommerce: { label: "E-Commerce Platform", min: 2200, max: 5000, weeks: 6 },
    campaign: { label: "Digital Campaign", min: 800, max: 1800, weeks: 2 },
  };

  const ADDON_COSTS = {
    cms: { label: "Headless CMS", cost: 500, weeks: 1 },
    seo: { label: "Technical SEO Audit", cost: 350, weeks: 0.5 },
    analytics: { label: "Analytics Dashboard", cost: 450, weeks: 1 },
    api: { label: "Custom Backend API", cost: 750, weeks: 1.5 },
  };

  // ── Pure Logic Functions (Exported for Automated Tests) ──────────────────
  function filterProjects(projects, category) {
    if (!category || category === "all") return projects.slice();
    return projects.filter((p) => p.category === category);
  }

  function calculateEstimate(serviceKey, addons, timeline) {
    const base = SERVICE_BASE_RATES[serviceKey] || SERVICE_BASE_RATES.web;
    let addonSum = 0;
    let extraWeeks = 0;
    (addons || []).forEach((key) => {
      if (ADDON_COSTS[key]) {
        addonSum += ADDON_COSTS[key].cost;
        extraWeeks += ADDON_COSTS[key].weeks;
      }
    });

    const rushMultiplier = timeline === "rush" ? 1.25 : 1.0;
    const minBudget = Math.round((base.min + addonSum) * rushMultiplier);
    const maxBudget = Math.round((base.max + addonSum) * rushMultiplier);
    const totalWeeks = Math.max(
      1,
      Math.ceil((base.weeks + extraWeeks) * (timeline === "rush" ? 0.65 : 1.0))
    );

    return {
      serviceLabel: base.label,
      minBudget,
      maxBudget,
      formattedRange: `$${minBudget.toLocaleString("en-US")} – $${maxBudget.toLocaleString("en-US")}`,
      estimatedWeeks: totalWeeks,
    };
  }

  function validateContactForm(data, expectedCaptcha) {
    const errors = {};
    const name = String(data.name || "").trim();
    const email = String(data.email || "").trim();
    const phone = String(data.phone || "").trim();
    const comments = String(data.comments || "").trim();
    const verify = String(data.verify || "").trim();

    if (name.length < 2) errors.name = "Please enter your name (at least 2 characters).";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      errors.email = "Please enter a valid email address.";
    }
    if (phone && !/^[+\d\s()-]{7,20}$/.test(phone)) {
      errors.phone = "Please enter a valid phone number.";
    }
    if (comments.length < 10) {
      errors.comments = "Please tell us about your project (at least 10 characters).";
    }
    if (Number(verify) !== Number(expectedCaptcha)) {
      errors.verify = "Incorrect security sum. Please try again.";
    }

    return { valid: Object.keys(errors).length === 0, errors };
  }

  // ── Browser UI Wiring ────────────────────────────────────────────────────
  function initTheme() {
    const saved = localStorage.getItem("famedd_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
    updateThemeIcon(saved);

    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "dark";
        const next = current === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", next);
        localStorage.setItem("famedd_theme", next);
        updateThemeIcon(next);
      });
    }
  }

  function updateThemeIcon(theme) {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.innerHTML =
      theme === "dark"
        ? '<i class="fa-solid fa-sun" aria-hidden="true"></i>'
        : '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
    btn.setAttribute("aria-label", `Switch to ${theme === "dark" ? "light" : "dark"} mode`);
  }

  function initMobileMenu() {
    const toggle = document.getElementById("mobile-menu-toggle");
    const nav = document.getElementById("nav-menu");
    if (toggle && nav) {
      toggle.addEventListener("click", () => nav.classList.toggle("open"));
    }
  }

  function initPortfolio() {
    const grid = document.getElementById("portfolio-grid");
    if (!grid) return;

    function render(category) {
      const items = filterProjects(PROJECTS, category);
      grid.innerHTML = items
        .map(
          (p) => `
          <article class="card" data-project-id="${p.id}">
            <div class="project-thumb">
              <img src="${p.image}" alt="${p.title}" loading="lazy">
              <span class="project-badge">${p.category.toUpperCase()} · ${p.year}</span>
            </div>
            <div class="card-body">
              <div class="card-meta">${p.impact}</div>
              <h3 class="card-title">${p.title}</h3>
              <p class="card-desc">${p.summary}</p>
              <button type="button" class="btn btn-outline view-case-study" data-id="${p.id}">
                View Case Study <i class="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          </article>`
        )
        .join("");

      grid.querySelectorAll(".view-case-study").forEach((btn) => {
        btn.addEventListener("click", () => openProjectModal(btn.getAttribute("data-id")));
      });
    }

    document.querySelectorAll("[data-filter]").forEach((pill) => {
      pill.addEventListener("click", () => {
        document.querySelectorAll("[data-filter]").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        render(pill.getAttribute("data-filter"));
      });
    });

    render("all");
  }

  function initInsights() {
    const grid = document.getElementById("insights-grid");
    if (!grid) return;
    grid.innerHTML = INSIGHTS.map(
      (post) => `
      <article class="card">
        <div class="project-thumb" style="height: 200px;">
          <img src="${post.image}" alt="${post.title}" loading="lazy">
        </div>
        <div class="card-body">
          <div class="card-meta">${post.tag}</div>
          <h3 class="card-title" style="font-size:1.1rem;">${post.title}</h3>
          <p class="card-desc">${post.body}</p>
          <button type="button" class="btn btn-outline read-insight" data-insight="${post.id}">
            Read Story <i class="fa-solid fa-book-open"></i>
          </button>
        </div>
      </article>`
    ).join("");

    grid.querySelectorAll(".read-insight").forEach((btn) => {
      btn.addEventListener("click", () => openInsightModal(btn.getAttribute("data-insight")));
    });
  }

  function openModal(htmlContent) {
    const backdrop = document.getElementById("modal-backdrop");
    const body = document.getElementById("modal-body");
    if (!backdrop || !body) return;
    body.innerHTML = htmlContent;
    backdrop.classList.add("open");
  }

  function openProjectModal(id) {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    openModal(`
      <img src="${project.image}" alt="${project.title}" style="width:100%;height:260px;object-fit:cover;">
      <div style="padding:28px;">
        <div class="card-meta">${project.category.toUpperCase()} · ${project.year}</div>
        <h2 style="margin-bottom:10px;">${project.title}</h2>
        <p style="color:var(--text-secondary);margin-bottom:18px;">${project.summary}</p>
        <div style="margin-bottom:18px;">
          <strong>Key Deliverables:</strong>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px;">
            ${project.deliverables.map((d) => `<span class="chip-toggle selected">${d}</span>`).join("")}
          </div>
        </div>
        <div class="alert alert-success" style="margin-bottom:20px;">
          <i class="fa-solid fa-chart-line"></i> Outcome: ${project.impact}
        </div>
        <a href="contact.html" class="btn btn-primary">Start Similar Project</a>
      </div>
    `);
  }

  function openInsightModal(id) {
    const post = INSIGHTS.find((p) => p.id === id);
    if (!post) return;
    openModal(`
      <img src="${post.image}" alt="${post.title}" style="width:100%;height:240px;object-fit:cover;">
      <div style="padding:28px;">
        <div class="card-meta">${post.tag}</div>
        <h2 style="margin-bottom:12px;">${post.title}</h2>
        <p style="color:var(--text-secondary);margin-bottom:18px;">${post.body}</p>
        <a href="contact.html" class="btn btn-primary">Discuss With Our Team</a>
      </div>
    `);
  }

  function initModalClose() {
    const backdrop = document.getElementById("modal-backdrop");
    const closeBtn = document.getElementById("modal-close");
    if (!backdrop) return;
    if (closeBtn) closeBtn.addEventListener("click", () => backdrop.classList.remove("open"));
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) backdrop.classList.remove("open");
    });
  }

  function initCounters() {
    const els = document.querySelectorAll("[data-counter]");
    if (!els.length) return;
    els.forEach((el) => {
      const target = Number(el.getAttribute("data-counter")) || 0;
      const suffix = el.getAttribute("data-suffix") || "";
      let cur = 0;
      const step = Math.max(1, Math.ceil(target / 35));
      const timer = setInterval(() => {
        cur = Math.min(target, cur + step);
        el.textContent = `${cur}${suffix}`;
        if (cur >= target) clearInterval(timer);
      }, 28);
    });
  }

  function initEstimatorAndContact() {
    const estService = document.getElementById("est-service");
    const estOutput = document.getElementById("est-result");
    const estApply = document.getElementById("est-apply");
    let currentEstimate = null;

    function updateEstimator() {
      if (!estService || !estOutput) return;
      const addons = Array.from(
        document.querySelectorAll("[data-addon].selected")
      ).map((b) => b.getAttribute("data-addon"));
      const timeline =
        document.querySelector('input[name="est-timeline"]:checked')?.value || "standard";
      currentEstimate = calculateEstimate(estService.value, addons, timeline);
      estOutput.innerHTML = `
        <div style="font-size:0.85rem;color:var(--text-secondary);">Estimated Investment</div>
        <div style="font-size:1.75rem;font-weight:700;color:var(--accent);">${currentEstimate.formattedRange}</div>
        <div style="font-size:0.88rem;color:var(--text-secondary);">
          ${currentEstimate.serviceLabel} · Approx. ${currentEstimate.estimatedWeeks} week(s)
        </div>
      `;
    }

    if (estService) {
      estService.addEventListener("change", updateEstimator);
      document.querySelectorAll("[data-addon]").forEach((chip) => {
        chip.addEventListener("click", () => {
          chip.classList.toggle("selected");
          updateEstimator();
        });
      });
      document.querySelectorAll('input[name="est-timeline"]').forEach((r) => {
        r.addEventListener("change", () => {
          document
            .querySelectorAll('input[name="est-timeline"]')
            .forEach((opt) => opt.closest(".chip-toggle")?.classList.toggle("selected", opt.checked));
          updateEstimator();
        });
      });
      if (estApply) {
        estApply.addEventListener("click", () => {
          if (!currentEstimate) return;
          const budgetInput = document.getElementById("contact-budget");
          const commentsInput = document.getElementById("contact-comments");
          if (budgetInput) budgetInput.value = currentEstimate.formattedRange;
          if (commentsInput && !commentsInput.value.trim()) {
            commentsInput.value = `Interested in ${currentEstimate.serviceLabel} (~${currentEstimate.estimatedWeeks} weeks).`;
          }
        });
      }
      updateEstimator();
    }

    // Contact Form + Dynamic Captcha
    const form = document.getElementById("contactform");
    if (!form) return;

    let captchaAnswer = 4;
    function refreshCaptcha() {
      const a = Math.floor(Math.random() * 9) + 1;
      const b = Math.floor(Math.random() * 9) + 1;
      captchaAnswer = a + b;
      const label = document.getElementById("captcha-question");
      if (label) label.textContent = `${a} + ${b} =`;
    }
    refreshCaptcha();

    const refreshBtn = document.getElementById("captcha-refresh");
    if (refreshBtn) refreshBtn.addEventListener("click", refreshCaptcha);

    renderSavedInquiries();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      document.querySelectorAll(".field-error").forEach((el) => (el.textContent = ""));
      const msgBox = document.getElementById("form-status");
      if (msgBox) msgBox.innerHTML = "";

      const payload = {
        name: document.getElementById("contact-name")?.value || "",
        email: document.getElementById("contact-email")?.value || "",
        phone: document.getElementById("contact-phone")?.value || "",
        budget: document.getElementById("contact-budget")?.value || "",
        comments: document.getElementById("contact-comments")?.value || "",
        verify: document.getElementById("contact-verify")?.value || "",
      };

      const check = validateContactForm(payload, captchaAnswer);
      if (!check.valid) {
        Object.entries(check.errors).forEach(([field, msg]) => {
          const errEl = document.getElementById(`err-${field}`);
          if (errEl) errEl.textContent = msg;
        });
        return;
      }

      // Attempt Node API (/api/inquiries) or PHP endpoint, else save locally offline
      let savedViaServer = false;
      try {
        const nodeResp = await fetch("/api/inquiries", {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: payload.name,
            email: payload.email,
            phone: payload.phone,
            budget: payload.budget,
            comments: payload.comments,
          }),
        });
        if (nodeResp.ok) {
          const json = await nodeResp.json().catch(() => null);
          if (json && json.success) savedViaServer = true;
        }
      } catch (_) {
        // Fallback to PHP when hosted under Apache/XAMPP
      }

      if (!savedViaServer) {
        try {
          const formData = new FormData();
          formData.append("name", payload.name);
          formData.append("email", payload.email);
          formData.append("phone", payload.phone);
          formData.append(
            "about",
            payload.budget ? `[Budget: ${payload.budget}] ${payload.comments}` : payload.comments
          );
          const resp = await fetch("php/Php/action.php", {
            method: "POST",
            headers: { Accept: "application/json" },
            body: formData,
          });
          if (resp.ok) {
            const json = await resp.json().catch(() => null);
            if (json && json.success) savedViaServer = true;
          }
        } catch (_) {
          // Static HTML offline fallback handled below
        }
      }

      const history = JSON.parse(localStorage.getItem("famedd_inquiries") || "[]");
      history.unshift({
        name: payload.name,
        budget: payload.budget || "Custom",
        createdAt: new Date().toLocaleTimeString(),
      });
      localStorage.setItem("famedd_inquiries", JSON.stringify(history.slice(0, 5)));
      renderSavedInquiries();

      if (msgBox) {
        msgBox.innerHTML = `<div class="alert alert-success">✅ Thank you, ${payload.name}! Your inquiry was ${
          savedViaServer ? "submitted to our backend" : "saved locally in offline mode"
        }.</div>`;
      }
      form.reset();
      refreshCaptcha();
    });
  }

  async function renderSavedInquiries() {
    const container = document.getElementById("recent-inquiries");
    if (!container) return;
    let history = JSON.parse(localStorage.getItem("famedd_inquiries") || "[]");
    try {
      const resp = await fetch("/api/inquiries", { headers: { Accept: "application/json" } });
      if (resp.ok) {
        const json = await resp.json();
        if (json && Array.isArray(json.inquiries) && json.inquiries.length) {
          history = json.inquiries.slice(0, 5).map((item) => ({
            name: item.name,
            budget: item.budget || "Custom",
            createdAt: new Date(item.createdAt).toLocaleTimeString(),
          }));
        }
      }
    } catch (_) {
      // Offline localStorage list
    }
    if (!history.length) {
      container.innerHTML =
        '<p style="color:var(--text-muted);font-size:0.88rem;">No recent inquiries yet.</p>';
      return;
    }
    container.innerHTML = history
      .map(
        (item) => `
      <div style="padding:10px 14px;border-radius:10px;border:1px solid var(--border-subtle);margin-bottom:8px;font-size:0.88rem;">
        <strong>${item.name}</strong> · <span style="color:var(--accent);">${item.budget}</span>
        <span style="float:right;color:var(--text-muted);">${item.createdAt}</span>
      </div>`
      )
      .join("");
  }

  if (typeof document !== "undefined") {
    document.addEventListener("DOMContentLoaded", () => {
      initTheme();
      initMobileMenu();
      initPortfolio();
      initInsights();
      initModalClose();
      initCounters();
      initEstimatorAndContact();
    });
  }

  // CommonJS export for Node.js automated tests
  if (typeof module !== "undefined" && module.exports) {
    module.exports = {
      PROJECTS,
      INSIGHTS,
      filterProjects,
      calculateEstimate,
      validateContactForm,
    };
  }
})(typeof window !== "undefined" ? window : globalThis);

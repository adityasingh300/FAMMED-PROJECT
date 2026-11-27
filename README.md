# 🎨 FAMEDD — Digital Creative Studio & Interactive Agency Platform

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-Semantic-E34F26?style=for-the-badge&logo=html5&logoColor=white"/>
  <img src="https://img.shields.io/badge/CSS3-Dark_%26_Light_Theme-1572B6?style=for-the-badge&logo=css3&logoColor=white"/>
  <img src="https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black"/>
  <img src="https://img.shields.io/badge/PHP-Prepared_Statements-777BB4?style=for-the-badge&logo=php&logoColor=white"/>
  <img src="https://img.shields.io/badge/Node_Test-passing-6E9F18?style=for-the-badge&logo=node.js&logoColor=white"/>
  <img src="https://img.shields.io/badge/License-MIT-brightgreen?style=for-the-badge"/>
</p>

<p align="center">
  <strong>FAMEDD</strong> is a modern, responsive <strong>Digital Creative Studio &amp; Web Agency</strong> platform featuring a unified Dark/Light glassmorphic UI, filterable portfolio case studies with lightbox modals, animated studio metrics, an interactive project budget &amp; timeline estimator, and a SQL-injection-safe PHP/MySQL backend with offline fallback.
</p>

---

## ✨ Key Features

| Feature | Description |
|---|---|
| 🌗 **Dark & Light Theme Engine** | Instant CSS-variable theme switcher persisted in `localStorage` with sticky glassmorphic navigation. |
| 🎯 **Interactive Portfolio Filters & Case Studies** | Filter projects by category (`All`, `Branding`, `Web Design`, `Automotive`, `Industrial`) and open detailed case study lightbox modals. |
| 🧮 **Project Scope & Budget Estimator** | Interactive calculator lets clients choose service type, delivery pace (`Standard` vs `Fast-Track`), and capability add-ons (`CMS`, `SEO`, `Analytics`, `Custom API`) and auto-fill the inquiry form. |
| 📰 **Studio Insights Reader** | Interactive insight story modals with formatted deep dives. |
| 📬 **Dual-Mode Validated Contact Form** | Client-side validation + dynamic randomized math CAPTCHA; submits to `php/Php/action.php` (MySQLi) or persists inquiries locally offline. |
| 🛡️ **Hardened PHP Backend** | Uses prepared statements (`bind_param`), `FILTER_VALIDATE_EMAIL`, JSON responses, and environment variables (`DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`) — zero hardcoded credentials or SQL injection vectors. |
| 🧪 **Automated Test Suite** | Node.js `node --test` suite validating portfolio filtering, asset existence, estimator math, and contact/CAPTCHA validation. |

---

## 🏗️ Project Structure

```text
FAMMED-PROJECT/
├── index.html                  # Home — Hero, Impact Counters, Filterable Work & Insights
├── aboutus.html                # Studio Story, Strategic Services, Clients & Leadership
├── contact.html                # Project Budget Estimator & Validated Contact Brief
├── index.php                   # PHP entry point
├── css/
│   ├── famedd-ui.css           # Unified Dark/Light CSS token design system
│   └── all.min.css             # FontAwesome icons
├── js/
│   └── famedd-app.js           # Theme toggle, portfolio modals, estimator, validation & fetch
├── php/Php/
│   └── action.php              # Hardened MySQLi prepared-statement contact API
├── images/                     # Portfolio visuals, studio photography, client logos
├── tests/
│   └── famedd.test.js          # Node.js built-in test suite
├── Project Report/             # Project reports
├── Synopsis/                   # Project synopsis documents
├── .env.example                # Environment variable reference
├── package.json
└── LICENSE                     # MIT License
```

---

## 🚀 Getting Started

### Option 1 — One-Command Runnable App (`npm start`)

Start the built-in zero-dependency Node.js server & inquiry persistence API:

```bash
git clone https://github.com/adityasingh300/FAMMED-PROJECT.git
cd FAMMED-PROJECT
npm start
```

Open **[http://localhost:3000](http://localhost:3000)**!
- Serves `index.html`, `aboutus.html`, `contact.html`, and all assets
- Persists contact form submissions via `POST /api/inquiries` & `GET /api/inquiries` (stored in `data/inquiries.json`)
- Health check available at `GET /health`

*(Static `index.html` preview via `python -m http.server 8080` also works 100% offline with `localStorage` fallback.)*

### Option 2 — Full PHP + MySQL Stack (XAMPP / Apache)

1. Copy `.env.example` values into your Apache/PHP environment (`DB_HOST`, `DB_USER`, `DB_PASS`, `DB_NAME`).
2. Create the `famedd.trip` table (`id`, `name`, `email`, `phone`, `about`, `date`).
3. Start Apache & MySQL and visit `http://localhost/FAMMED-PROJECT/index.php`.

### Run Automated Tests

```bash
npm test
# or directly:
node --test tests/famedd.test.js
```

---

## 🔧 Key Upgrades (v2.0.0)

- **Modernized Design System:** Removed ~48,000+ duplicated inline CSS lines across HTML pages into a single reusable `css/famedd-ui.css` with Dark/Light themes, glassmorphism, mobile menu, and modal dialogs.
- **New Interactive Features:** Added live portfolio category filtering, case study & insights modals, animated metrics, interactive Project Scope & Budget Estimator, dynamic math CAPTCHA, and local recent-inquiry history.
- **Fixed HTML/JS Bugs:** Fixed broken navigation links, duplicate `id="name"` / `id="email"` form conflicts, dead author links, and missing `<form action>` behavior.
- **Secured PHP Backend (`php/Php/action.php`):** Replaced raw string SQL concatenation and hardcoded credentials with MySQLi prepared statements and env vars.

---

## 🗂️ My Other Projects

| Project | Description |
|---|---|
| [Resume Screening RAG Pipeline](https://github.com/adityasingh300/Resume-Screening-RAG-Pipeline) | Dual-mode RAG Fusion + RRF resume screening & matchmaking app |
| [Multi-Agent Financial RAG](https://github.com/adityasingh300/financial-rag-system) | Multi-agent RAG pipeline for financial filings with SQLite telemetry |
| [JobPilotAI](https://github.com/adityasingh300/JobPilotAI) | Enterprise Java 21 + JavaFX job application tracker & AI copilot |
| [LinkPilot Flutter](https://github.com/adityasingh300/LinkPilot-Flutter) | Flutter + Isar DB link collector & PDF report scheduler |
| [AI YouTube Assistant](https://github.com/adityasingh300/AI-YouTube-Assistant) | Chat with any YouTube video using hybrid RAG |
| [AI Research Assistant](https://github.com/adityasingh300/AI-Research-Assistant) | Multi-document RAG research tool |
| [DocChatAI](https://github.com/adityasingh300/DocChatAI) | Chat with PDFs, Word docs, and Markdown files |
| [ElectroRec AI](https://github.com/adityasingh300/Ecommerce-Recommender) | AI product recommendations for e-commerce |
| [ShopSense AI](https://github.com/adityasingh300/Ecommerce-product-recommendation-system) | Personalised shopping recommendation engine |
| [Chatter](https://github.com/adityasingh300/chatter) | Real-time full-stack chat application |
| [Airline Booking System](https://github.com/adityasingh300/Airline_Booking_Reservation_System) | Microservices airline reservation backend |
| [Startup Software](https://github.com/adityasingh300/Startup-Software) | Next.js 13 & Tailwind CSS startup/SaaS template |

---

## 👨‍💻 Author

<table>
  <tr>
    <td align="center" width="140">
      <strong>Aditya Kumar</strong><br/>
      <sub>Full-Stack &amp; AI/ML Engineer</sub>
    </td>
    <td>
      <ul>
        <li>🎓 B.Tech Computer Science</li>
        <li>🤖 Passionate about AI, ML, Modern Web UI/UX, and Full-Stack Systems</li>
        <li>🛠️ Experienced with JavaScript/TypeScript, HTML5/CSS3, React, Next.js, Python, FastAPI, PHP, Java</li>
        <li>☁️ Cloud-native enthusiast — Docker, Kubernetes, GCP</li>
      </ul>
      <p>
        <a href="https://www.linkedin.com/in/aditya-kumar6/">
          <img src="https://img.shields.io/badge/LinkedIn-aditya--kumar6-0A66C2?style=flat-square&logo=linkedin&logoColor=white"/>
        </a>
        &nbsp;
        <a href="https://github.com/adityasingh300">
          <img src="https://img.shields.io/badge/GitHub-adityasingh300-181717?style=flat-square&logo=github&logoColor=white"/>
        </a>
      </p>
    </td>
  </tr>
</table>

---

## 📄 License

```text
MIT License

Copyright (c) 2026 Aditya Kumar

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

<p align="center">Made with ❤️ in India &nbsp;|&nbsp; <a href="https://www.linkedin.com/in/aditya-kumar6/">Connect on LinkedIn</a></p>

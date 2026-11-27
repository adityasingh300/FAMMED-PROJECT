/**
 * Zero-dependency runnable HTTP server + Inquiry persistence API for FAMEDD Studio.
 * Start with: npm start  (or node server.js)
 */

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const ROOT_DIR = __dirname;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".ico": "image/x-icon",
};

function readInquiries(storageFile) {
  try {
    if (!fs.existsSync(storageFile)) return [];
    const data = JSON.parse(fs.readFileSync(storageFile, "utf-8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function writeInquiries(storageFile, items) {
  fs.mkdirSync(path.dirname(storageFile), { recursive: true });
  fs.writeFileSync(storageFile, JSON.stringify(items, null, 2), "utf-8");
}

function sendJson(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

function createServer(options = {}) {
  const rootDir = options.rootDir || ROOT_DIR;
  const storageFile =
    options.storageFile || path.join(rootDir, "data", "inquiries.json");

  return http.createServer((req, res) => {
    const reqUrl = new URL(req.url || "/", "http://localhost");
    const pathname = decodeURIComponent(reqUrl.pathname);

    // Health check
    if (req.method === "GET" && pathname === "/health") {
      return sendJson(res, 200, { status: "healthy", app: "FAMEDD Studio" });
    }

    // List saved inquiries
    if (req.method === "GET" && pathname === "/api/inquiries") {
      return sendJson(res, 200, {
        success: true,
        inquiries: readInquiries(storageFile),
      });
    }

    // Save inquiry
    if (req.method === "POST" && pathname === "/api/inquiries") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
        if (body.length > 100_000) req.destroy();
      });
      req.on("end", () => {
        try {
          const payload = JSON.parse(body || "{}");
          const name = String(payload.name || "").trim();
          const email = String(payload.email || "").trim();
          const phone = String(payload.phone || "").trim();
          const budget = String(payload.budget || "Custom").trim();
          const comments = String(payload.comments || "").trim();

          if (
            name.length < 2 ||
            !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ||
            comments.length < 10
          ) {
            return sendJson(res, 400, {
              success: false,
              error: "Valid name, email, and project message are required.",
            });
          }

          const entry = {
            id: Date.now(),
            name,
            email,
            phone,
            budget: budget || "Custom",
            comments,
            createdAt: new Date().toISOString(),
          };
          const list = readInquiries(storageFile);
          list.unshift(entry);
          writeInquiries(storageFile, list.slice(0, 100));
          return sendJson(res, 201, { success: true, inquiry: entry });
        } catch {
          return sendJson(res, 400, { success: false, error: "Invalid JSON body." });
        }
      });
      return;
    }

    // Static file serving with path-traversal protection
    const cleanRel = (pathname === "/" ? "/index.html" : pathname).replace(/^\/+/, "");
    const resolved = path.resolve(rootDir, cleanRel);
    if (!resolved.startsWith(path.resolve(rootDir))) {
      res.writeHead(403);
      return res.end("Forbidden");
    }

    fs.stat(resolved, (err, stats) => {
      if (err || !stats.isFile()) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
        return res.end("Not Found");
      }
      const ext = path.extname(resolved).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
      });
      fs.createReadStream(resolved).pipe(res);
    });
  });
}

if (require.main === module) {
  const port = Number(process.env.PORT) || 3000;
  const server = createServer();
  server.listen(port, () => {
    console.log(`FAMEDD Studio running at http://localhost:${port}`);
  });
}

module.exports = { createServer };

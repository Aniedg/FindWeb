/**
 * SG FIND production web server (Node.js)
 * - Serves the Vite build output from dist/
 * - SPA fallback for routes like /privacy and /terms
 * - No dependencies
 */

import http from "node:http";
import fs from "node:fs";
import path from "node:path";

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "127.0.0.1";

const DIST = path.resolve(process.cwd(), "dist");
const INDEX = path.resolve(DIST, "index.html");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml; charset=utf-8",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
};

function send(res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(body);
}

function safeResolveFromDist(urlPath) {
  const decoded = decodeURIComponent(urlPath.split("?")[0] || "/");
  const clean = decoded.replace(/\0/g, "");
  const rel = clean === "/" ? "/index.html" : clean;
  const abs = path.resolve(DIST, "." + rel);
  if (!abs.startsWith(DIST)) return null;
  return abs;
}

function acceptsHtml(req) {
  const accept = req.headers?.accept || "";
  return accept.includes("text/html") || accept.includes("*/*");
}

function serveFile(res, filePath) {
  const stat = fs.statSync(filePath);
  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME[ext] || "application/octet-stream";
  const cacheControl =
    ext === ".html" ? "no-cache" : "public, max-age=86400, immutable";

  res.writeHead(200, {
    "Content-Type": contentType,
    "Content-Length": stat.size,
    "Cache-Control": cacheControl,
    "X-Content-Type-Options": "nosniff",
  });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  if (!fs.existsSync(DIST) || !fs.existsSync(INDEX)) {
    return send(
      res,
      500,
      { "Content-Type": MIME[".txt"] },
      "Build not found. Run `npm install` and then `npm run build` before `npm start`.\n"
    );
  }

  if (!req.url) return send(res, 400, { "Content-Type": MIME[".txt"] }, "Bad Request");

  const filePath = safeResolveFromDist(req.url);
  if (!filePath) return send(res, 400, { "Content-Type": MIME[".txt"] }, "Bad Request");

  try {
    const stat = fs.statSync(filePath);
    if (stat.isFile()) return serveFile(res, filePath);
  } catch {
    // fall through to SPA fallback
  }

  // SPA fallback: serve index.html for client-side routes
  if (req.method === "GET" && acceptsHtml(req)) {
    try {
      return serveFile(res, INDEX);
    } catch {
      return send(res, 500, { "Content-Type": MIME[".txt"] }, "Server Error");
    }
  }

  return send(res, 404, { "Content-Type": MIME[".txt"] }, "Not Found");
});

server.listen(PORT, HOST, () => {
  console.log(`SG FIND web server running at http://${HOST}:${PORT}`);
  console.log(`Serving: ${DIST}`);
});



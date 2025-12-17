import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const dist = path.resolve(root, "dist");

function copyIfExists(relPath) {
  const src = path.resolve(root, relPath);
  const dst = path.resolve(dist, relPath);

  if (!fs.existsSync(src)) return { relPath, copied: false, reason: "missing" };

  fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(src, dst);
  return { relPath, copied: true };
}

if (!fs.existsSync(dist)) {
  console.error("[copy-static] dist/ not found. Run `npm run build` first.");
  process.exit(1);
}

const files = [
  // screenshots (kept at repo root)
  "Photos1.jpg",
  "Photos2.jpg",
  "Photos3.jpg",
  "Photos4.jpg",
  "Photos5.jpg",

  // optional legacy legal pages (still useful for app store listing links)
  "privacypolicy.html",
  "termsandconditions.html",
  "site.css",
];

const results = files.map(copyIfExists);
const copied = results.filter((r) => r.copied).length;
const missing = results.filter((r) => !r.copied).map((r) => r.relPath);

console.log(`[copy-static] Copied ${copied}/${files.length} file(s) into dist/`);
if (missing.length) {
  console.log(`[copy-static] Missing (skipped): ${missing.join(", ")}`);
}



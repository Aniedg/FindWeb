import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import fs from "node:fs";
import path from "node:path";

function serveRootScreenshots() {
  const exts = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif"]);
  const byName = new Set([
    "/Photos1.jpg",
    "/Photos2.jpg",
    "/Photos3.jpg",
    "/Photos4.jpg",
    "/Photos5.jpg",
  ]);

  return {
    name: "serve-root-screenshots",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        try {
          const url = req.url ? req.url.split("?")[0] : "";
          if (!url) return next();
          if (!byName.has(url)) return next();

          const abs = path.resolve(process.cwd(), "." + url);
          if (!abs.startsWith(process.cwd())) return next();
          if (!fs.existsSync(abs)) return next();

          const ext = path.extname(abs).toLowerCase();
          if (!exts.has(ext)) return next();

          res.statusCode = 200;
          res.setHeader("Content-Type", "image/jpeg");
          fs.createReadStream(abs).pipe(res);
        } catch {
          next();
        }
      });
    },
  };
}

export default defineConfig({
  plugins: [react(), serveRootScreenshots()],
});



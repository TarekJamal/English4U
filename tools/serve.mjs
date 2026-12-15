/* ==========================================================================
   Lingua — خادم تطوير بسيط (بدون اعتماديات)
   التشغيل:  node tools/serve.mjs  [port]
   يضبط Content-Type الصحيح لملفات ES Modules ويمنع الكاش أثناء التطوير.
   ========================================================================== */

import { createServer } from "node:http";
import { createReadStream, statSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
// Render/Heroku inject PORT — it must win over any CLI arg (e.g. `npm start` with a hardcoded 4173).
const PORT = Number(process.env.PORT || process.argv[2] || 4173);
// Must bind 0.0.0.0 in production (Render scans 0.0.0.0, not 127.0.0.1); still reachable via 127.0.0.1 locally.
const HOST = process.env.HOST || "0.0.0.0";

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".mp3": "audio/mpeg",
  ".txt": "text/plain; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

const server = createServer((req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname === "/") pathname = "/index.html";

    // الحماية من الخروج خارج جذر المشروع
    const filePath = normalize(join(ROOT, pathname));
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403).end("Forbidden");
      return;
    }

    let stat;
    try {
      stat = statSync(filePath);
    } catch {
      // SPA fallback للمسارات فقط، وليس للملفات المفقودة (js/css/json/...)
      const hasExt = /\.[a-z0-9]{2,5}$/i.test(pathname);
      if (hasExt) {
        res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 — Not found: " + pathname);
        return;
      }
      const fallback = join(ROOT, "index.html");
      res.writeHead(200, {
        "Content-Type": MIME[".html"],
        "Cache-Control": "no-store",
      });
      createReadStream(fallback).pipe(res);
      return;
    }

    if (stat.isDirectory()) {
      res.writeHead(302, { Location: pathname.replace(/\/?$/, "/") + "index.html" }).end();
      return;
    }

    const type = MIME[extname(filePath).toLowerCase()] || "application/octet-stream";
    res.writeHead(200, {
      "Content-Type": type,
      "Content-Length": stat.size,
      "Cache-Control": "no-store",
      "Service-Worker-Allowed": "/",
    });
    createReadStream(filePath).pipe(res);
  } catch (err) {
    console.error(err);
    res.writeHead(500).end("Internal Server Error");
  }
});

server.listen(PORT, HOST, () => {
  console.log(`\n  Lingua dev server`);
  console.log(`  → http://${HOST === "0.0.0.0" ? "127.0.0.1" : HOST}:${PORT}  (bind ${HOST}:${PORT})\n`);
});

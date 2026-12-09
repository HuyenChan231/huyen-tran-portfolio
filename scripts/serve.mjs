import { createServer } from "node:http";
import { readFileSync, existsSync, statSync, realpathSync } from "node:fs";
import { join, extname, dirname, relative, isAbsolute } from "node:path";
import { fileURLToPath } from "node:url";

const rootDistDir = join(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const port = Number(process.env.PORT || 4173);

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".pdf": "application/pdf",
  ".json": "application/json; charset=utf-8",
};

createServer((req, res) => {
  const urlPath = decodeURIComponent((req.url || "/").split("?")[0]);
  const relPath = urlPath === "/" ? "index.html" : urlPath.replace(/^\/+/, "");
  if (!existsSync(rootDistDir)) {
    res.writeHead(503, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Rebuilding");
    return;
  }
  const distDir = realpathSync(rootDistDir);
  const candidate = join(distDir, relPath);

  if (!existsSync(candidate)) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  const realFile = realpathSync(candidate);
  const relCheck = relative(distDir, realFile);
  if (relCheck.startsWith("..") || isAbsolute(relCheck) || statSync(realFile).isDirectory()) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  const ext = extname(realFile).toLowerCase();
  res.writeHead(200, { "Content-Type": mimeTypes[ext] || "application/octet-stream" });
  res.end(readFileSync(realFile));
}).listen(port, "127.0.0.1", () => {
  console.log(`Serving portfolio at http://127.0.0.1:${port}`);
});

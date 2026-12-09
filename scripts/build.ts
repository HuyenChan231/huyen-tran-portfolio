import { mkdirSync, rmSync, copyFileSync, writeFileSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PORTFOLIO_DATA } from "../src/data/resume.ts";
import { renderPortfolioHtml } from "../src/render.ts";

const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(rootDir, "dist");
const publicDir = join(rootDir, "public");

rmSync(distDir, { recursive: true, force: true });
mkdirSync(distDir, { recursive: true });

const html = renderPortfolioHtml(PORTFOLIO_DATA);
writeFileSync(join(distDir, "index.html"), html, "utf8");
copyFileSync(join(rootDir, "src", "styles", "editorial.css"), join(distDir, "styles.css"));
writeFileSync(join(distDir, ".nojekyll"), "", "utf8");

for (const file of readdirSync(publicDir)) {
  copyFileSync(join(publicDir, file), join(distDir, file));
}

console.log(`Built portfolio -> ${distDir} (${Buffer.byteLength(html, "utf8")} bytes HTML)`);

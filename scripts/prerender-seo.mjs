/**
 * Post-build step: for every page in src/data/pages.json, write a static HTML
 * file at dist/<route>/index.html with the correct <title>, <meta description>,
 * canonical URL, OG tags and JSON-LD schemas baked in.
 *
 * This ensures that search engines (and previewers like LinkedIn / Slack) see
 * the right metadata on the very first HTTP response — without waiting for the
 * React SPA to hydrate and call react-helmet-async.
 *
 * The page body is still rendered client-side by React after hydration; this
 * script only guarantees the SEO surface is correct on initial load.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const DIST = path.join(ROOT, "dist");
const PAGES = JSON.parse(fs.readFileSync(path.join(ROOT, "src/data/pages.json"), "utf-8"));

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildHead(page) {
  const canonical = page.canonical || page.url;
  const desc = page.meta_description || "";
  const og = page.og || {};
  const lines = [
    `<title>${escapeHtml(page.title)}</title>`,
    desc ? `<meta name="description" content="${escapeHtml(desc)}" />` : "",
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    page.robots ? `<meta name="robots" content="${escapeHtml(page.robots)}" />` : "",
    `<meta property="og:title" content="${escapeHtml(og.title || page.title)}" />`,
    (og.description || desc) ? `<meta property="og:description" content="${escapeHtml(og.description || desc)}" />` : "",
    `<meta property="og:url" content="${escapeHtml(og.url || canonical)}" />`,
    `<meta property="og:type" content="${escapeHtml(og.type || "website")}" />`,
    `<meta property="og:site_name" content="${escapeHtml(og.site_name || "HPA Debouchage")}" />`,
    `<meta property="og:locale" content="${escapeHtml(og.locale || "fr_FR")}" />`,
    og.image ? `<meta property="og:image" content="${escapeHtml(og.image)}" />` : "",
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean);

  for (const schema of page.schema_org || []) {
    lines.push(`<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script>`);
  }
  return lines.join("\n    ");
}

const baseHtml = fs.readFileSync(path.join(DIST, "index.html"), "utf-8");

let count = 0;
for (const slug of Object.keys(PAGES)) {
  const page = PAGES[slug];
  const head = buildHead(page);

  // Inject the per-page head right before </head>
  const html = baseHtml.replace(
    /<title>[^<]*<\/title>/,
    "" // remove the default title from index.html
  ).replace(
    "</head>",
    `    ${head}\n  </head>`
  );

  // Where to write the file
  let route = page.route;
  if (!route || route === "/") {
    fs.writeFileSync(path.join(DIST, "index.html"), html);
  } else {
    const cleaned = route.replace(/^\/+|\/+$/g, "");
    const dir = path.join(DIST, cleaned);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
  }
  count++;
}
console.log(`✓ Pre-rendered SEO for ${count} pages into dist/`);

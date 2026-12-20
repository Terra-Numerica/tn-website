// Builds the index of the site search from the HTML written by `next build`.
//
// Reads every page of out/, keeps what is inside <main> (not the menu nor the
// footer) and writes out/search-index.json: for each page its address, title,
// headings and text. The browser loads this file on the first use of the search
// field (src/lib/search.ts); there is no server and no dependency.
//
// Usage: node tools/build-search-index.mjs [site folder] [output file]
//   defaults: out  out/search-index.json
// To try the search with `npm run dev`, write the index into public/ (ignored by git):
//   node tools/build-search-index.mjs out public/search-index.json

import { mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const site = process.argv[2] ?? "out";
const output = process.argv[3] ?? path.join(site, "search-index.json");

/** Pages that are not worth searching: errors, the editor, pages filled in the browser. */
const SKIPPED = [/^\/404\/$/, /^\/_not-found\/$/, /^\/admin\//, /^\/_next\//, /^\/resources\/activities\//, /^\/resources\/search\//];
/** Pages with less text than this (in characters) are left out. */
const MIN_TEXT = 120;

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", laquo: "«", raquo: "»", hellip: "…", rsquo: "’" };

const decode = (text) =>
  text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, name) => {
    if (name[0] === "#") {
      const code = name[1].toLowerCase() === "x" ? parseInt(name.slice(2), 16) : parseInt(name.slice(1), 10);
      return Number.isFinite(code) ? String.fromCodePoint(code) : whole;
    }
    return ENTITIES[name.toLowerCase()] ?? whole;
  });

/** Plain text of an HTML fragment, on one line (no-break spaces become plain spaces). */
const toText = (html) =>
  decode(html.replace(/<[^>]*>/g, " "))
    .replace(/[\u00a0\u202f]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function* htmlFiles(folder) {
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const file = path.join(folder, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(file);
    else if (entry.name.endsWith(".html")) yield file;
  }
}

const pages = [];
for (const file of htmlFiles(site)) {
  const url = "/" + path.relative(site, file).replace(/\\/g, "/").replace(/(^|\/)index\.html$/, "$1").replace(/\.html$/, "/");
  if (SKIPPED.some((pattern) => pattern.test(url))) continue;

  const html = readFileSync(file, "utf8");
  const start = html.indexOf("<main");
  const end = html.lastIndexOf("</main>");
  if (start < 0 || end < start) continue;
  const main = html
    .slice(html.indexOf(">", start) + 1, end)
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/<(script|style|svg|noscript|template)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<br\s*\/?>/gi, " ");

  const rawTitle = html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? "";
  const title = toText(rawTitle).replace(/\s*·\s*Terra Numerica$/, "");
  const headings = [...main.matchAll(/<h[1-3]\b[^>]*>([\s\S]*?)<\/h[1-3]>/gi)].map((m) => toText(m[1])).filter(Boolean);
  const text = toText(main);
  if (text.length < MIN_TEXT) continue;

  pages.push({ u: url, t: title || headings[0] || url, h: headings, x: text });
}

pages.sort((a, b) => a.u.localeCompare(b.u));
mkdirSync(path.dirname(output), { recursive: true });
writeFileSync(output, JSON.stringify(pages));
const kilobytes = Math.round(statSync(output).size / 1024);
console.log(`Search index: ${pages.length} pages, ${kilobytes} KB (${output})`);

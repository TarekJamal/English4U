/* ==========================================================================
   Patch the demo shell: add units 10-12 to every nav and a self-contained
   SVG favicon to every demo page. One-off maintenance script.
   ========================================================================== */

import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DIR = path.resolve("demo");
const FAVICON =
  `<link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='9' fill='%232563EB'/%3E%3Cpath d='M11 8h4v12h7v4H11z' fill='%23F8FAFC'/%3E%3C/svg%3E"/>`;

const navExtra = [
  `      <a href="unit-10.html">10</a>`,
  `      <a href="unit-11.html">11</a>`,
  `      <a href="unit-12.html">12</a>`,
].join("\n");

const files = [
  "index.html",
  ...Array.from({ length: 12 }, (_, i) => `unit-${String(i + 1).padStart(2, "0")}.html`),
];

for (const name of files) {
  const file = path.join(DIR, name);
  let html = await readFile(file, "utf8");
  const before = html;

  if (!html.includes('rel="icon"')) {
    html = html.replace(
      /(<meta name="color-scheme" content="light"\/>)/,
      `$1\n${FAVICON}`
    );
  }

  if (!html.includes('href="unit-12.html"')) {
    html = html.replace(
      /(^[ \t]*<a[^>]*href="unit-09\.html"[^>]*>09<\/a>)$/m,
      `$1\n${navExtra}`
    );
  }

  if (html !== before) {
    await writeFile(file, html, "utf8");
    console.log("patched", name);
  } else {
    console.log("unchanged", name);
  }
}

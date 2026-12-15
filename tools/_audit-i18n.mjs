/* تدقيق i18n: سطور فيها عربية دون غلاف ترجمة (tr / pick / _ar / ar:) */
import { readFileSync, readdirSync } from "node:fs";

const files = [
  ...readdirSync("js/screens").map((f) => `js/screens/${f}`),
  ...readdirSync("js/features").map((f) => `js/features/${f}`),
  "js/animations/player.js",
  "js/app.js",
];
const arabic = /[\u0600-\u06FF]/;
let hits = 0;
for (const file of files) {
  const lines = readFileSync(file, "utf8").split("\n");
  lines.forEach((line, i) => {
    if (!arabic.test(line)) return;
    if (/tr\(|_ar\b|ar:|pick\(|getLang\(\)|title_ar|subtitle_ar|explanation_ar|note_ar|translation|ar =|ar\?/.test(line)) return;
    console.log(`${file}:${i + 1}: ${line.trim().slice(0, 110)}`);
    hits++;
  });
}
console.log(hits ? `UNWRAPPED: ${hits}` : "ALL WRAPPED");

/* إزالة إدخالات المشاهد المكررة في scenes.js (الإبقاء على آخر تعريف — وهو الفعّال وقت التشغيل) */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "js/animations/scenes.js";
const src = readFileSync(PATH, "utf8");
const lines = src.split("\n");

const keyRe = /^  (?:"([a-z][a-z0-9-]*)"|([a-z][a-z0-9-]*)):\s*(\{|cardsScene\(|twoPanelScene\(|barsScene\()/;
const entries = []; // {key, startLine}
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(keyRe);
  if (!m) continue;
  // وسّع البداية لأعلى لتشمل بلوك التعليق التابع لهذا الإدخال
  let start = i;
  while (start > 0 && /^\s*(\/\*|\*|\/\/)/.test(lines[start - 1])) start--;
  entries.push({ key: m[1] || m[2], start, keyLine: i });
}

// نهاية كائن SCENES: آخر سطر "};" قبل export const SCENE_IDS
let regionEnd = lines.length - 1;
for (let i = 0; i < lines.length; i++) {
  if (lines[i].startsWith("export const SCENE_IDS")) { regionEnd = i - 2; break; }
}
while (regionEnd > 0 && lines[regionEnd].trim() !== "};") regionEnd--;
// regionEnd = سطر "};" نفسه؛ الإدخالات تنتهي قبله

const spans = entries.map((e, idx) => ({
  key: e.key,
  from: e.start,
  to: idx + 1 < entries.length ? entries[idx + 1].start : regionEnd,
}));
const lastByKey = new Map();
spans.forEach((s, idx) => lastByKey.set(s.key, idx));
const drop = new Set();
spans.forEach((s, idx) => { if (lastByKey.get(s.key) !== idx) drop.add(idx); });

if (!drop.size) { console.log("لا تكرار"); process.exit(0); }
const removed = [...drop].map((i) => spans[i].key);
const kept = [];
let cursor = 0;
// أبقِ كل شيء قبل أول إدخال، ثم الإدخالات المحفوظة بالترتيب الأصلي
kept.push(...lines.slice(0, spans[0].from));
spans.forEach((s, idx) => { if (!drop.has(idx)) kept.push(...lines.slice(s.from, s.to)); });
kept.push(...lines.slice(regionEnd));
writeFileSync(PATH, kept.join("\n"), "utf8");
console.log("removed duplicates:", [...new Set(removed)].join(", "));
console.log("lines:", lines.length, "->", kept.length);

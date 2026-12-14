/* تدقيق شامل لكل المشاهد: مكتبة Demo (400x300) + مشاهد التطبيق (640x360) */
import { readFileSync, existsSync } from "node:fs";

const hash = (s) => {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0;
  return h;
};

// ---------- 1) مكتبة Demo: animations/unit-01..12 ----------
const demo = [];
const demoByHash = new Map();
for (let n = 1; n <= 12; n++) {
  const nn = String(n).padStart(2, "0");
  const mod = await import(`../animations/unit-${nn}.js`);
  const scene = mod.default;
  const html = scene.render("P");
  const h = hash(html);
  if (!demoByHash.has(h)) demoByHash.set(h, []);
  demoByHash.get(h).push(`demo-${nn}`);
  const missingTargets = (scene.steps || [])
    .map((s) => s.target)
    .filter((t) => {
      const cls = t.startsWith(".") ? t.slice(1).split(",")[0].trim() : t;
      return cls && !html.includes(cls);
    });
  const pagePath = `demo/unit-${nn}.html`;
  const page = existsSync(pagePath) ? readFileSync(pagePath, "utf8") : "";
  const pageImportsScene = page.includes(`unit-${nn}.js`);
  demo.push({
    unit: nn,
    id: scene.id,
    sentence: scene.sentence,
    duration: scene.duration,
    wordStep: scene.wordStep,
    steps: (scene.steps || []).length,
    chars: html.length,
    missingTargets,
    pageExists: existsSync(pagePath),
    pageImportsScene,
  });
}
const demoDups = [...demoByHash.values()].filter((a) => a.length > 1);

// ---------- 2) مشاهد التطبيق: js/animations/scenes.js ----------
const app = (await import("../js/animations/scenes.js")).SCENES;
const appRows = [];
const appByHash = new Map();
for (const [key, scene] of Object.entries(app)) {
  const html = scene.render("P");
  const h = hash(html);
  if (!appByHash.has(h)) appByHash.set(h, []);
  appByHash.get(h).push(key);
  const missingTargets = (scene.steps || [])
    .filter((s) => !html.includes(s.target.replace(/^\./, "").split(",")[0].trim()))
    .map((s) => s.target);
  appRows.push({
    key,
    titleEn: scene.title?.en,
    sentence: scene.sentence,
    duration: scene.duration,
    steps: (scene.steps || []).length,
    chars: html.length,
    missingTargets,
  });
}
const appDups = [...appByHash.values()].filter((a) => a.length > 1);

// ---------- 3) ربط الوحدات في التطبيق ----------
const unitsDoc = JSON.parse(readFileSync("data/units.json", "utf8"));
const unitJs = readFileSync("js/screens/unit.js", "utf8");
const mapBlock = unitJs.match(/UNIT_SCENES = \{([^}]*)\}/)[1];
const unitScenes = {};
for (const m of mapBlock.matchAll(/(u\d+):\s*"([^"]+)"/g)) unitScenes[m[1]] = m[2];

const bindings = [];
const byAnimApp = new Map();
const byAnimData = new Map();
for (const u of unitsDoc.units) {
  bindings.push({
    unit: u.id,
    titleEn: u.title_en,
    dataAnim: u.animation_id,
    jsAnim: unitScenes[u.id],
    match: u.animation_id === unitScenes[u.id],
    sceneExists: !!app[u.animation_id],
  });
  if (!byAnimApp.has(unitScenes[u.id])) byAnimApp.set(unitScenes[u.id], []);
  byAnimApp.get(unitScenes[u.id]).push(u.id);
  if (!byAnimData.has(u.animation_id)) byAnimData.set(u.animation_id, []);
  byAnimData.get(u.animation_id).push(u.id);
}
const sharedApp = [...byAnimApp.entries()].filter(([, v]) => v.length > 1).map(([k, v]) => `${k} <- ${v.join(",")}`);
const sharedData = [...byAnimData.entries()].filter(([, v]) => v.length > 1).map(([k, v]) => `${k} <- ${v.join(",")}`);

console.log("=== DEMO LIBRARY (400x300) ===");
for (const d of demo) {
  console.log(
    `unit-${d.unit} | ${d.id} | steps=${d.steps} chars=${d.chars} dur=${d.duration}s wordStep=${d.wordStep} ` +
      `page=${d.pageExists && d.pageImportsScene ? "OK" : "MISSING"} missingTargets=${JSON.stringify(d.missingTargets)} | ${d.sentence}`
  );
}
console.log("demo duplicates:", JSON.stringify(demoDups));

console.log("\n=== APP SCENES (640x360) ===");
for (const a of appRows) {
  console.log(
    `${a.key} | steps=${a.steps} chars=${a.chars} dur=${a.duration}s missingTargets=${JSON.stringify(a.missingTargets)} | ${a.sentence}`
  );
}
console.log("app scene duplicates (identical render):", JSON.stringify(appDups));

console.log("\n=== APP UNIT BINDINGS ===");
for (const b of bindings) {
  console.log(`${b.unit} | data=${b.dataAnim} js=${b.jsAnim} match=${b.match} exists=${b.sceneExists} | ${b.titleEn}`);
}
console.log("shared in unit.js:", JSON.stringify(sharedApp));
console.log("shared in units.json:", JSON.stringify(sharedData));

const out = { demo, demoDups, appRows, appDups, bindings, sharedApp, sharedData };
import { writeFileSync } from "node:fs";
writeFileSync("tools/_shots/motion/audit.json", JSON.stringify(out, null, 2), "utf8");
console.log("\nsaved: tools/_shots/motion/audit.json");

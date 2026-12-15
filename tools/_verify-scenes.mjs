import { readFileSync } from "node:fs";
import { SCENES } from "../js/animations/scenes.js";

const units = JSON.parse(readFileSync("data/units.json", "utf8")).units;
const unitSrc = readFileSync("js/screens/unit.js", "utf8");
const mapBlock = unitSrc.slice(unitSrc.indexOf("UNIT_SCENES"), unitSrc.indexOf("};", unitSrc.indexOf("UNIT_SCENES")));
const pairRe = /u(\d+):\s*"([^"]+)"/g;
const unitScenes = {};
let m;
while ((m = pairRe.exec(mapBlock))) unitScenes[`u${m[1]}`] = m[2];

let fail = 0;
for (const u of units) {
  const mapped = unitScenes[u.id];
  if (!mapped) { console.log(`${u.id} MISSING UNIT_SCENES`); fail++; continue; }
  if (mapped !== u.animation_id) { console.log(`${u.id} MISMATCH map=${mapped} anim=${u.animation_id}`); fail++; }
  if (!SCENES[mapped]) { console.log(`${u.id} MISSING SCENE ${mapped}`); fail++; }
}
console.log(`units=${units.length} mapped=${Object.keys(unitScenes).length} scenes=${Object.keys(SCENES).length} mappingFailures=${fail}`);

/* تكرار مفاتيح المشاهد في المصدر */
const scenesSrc = readFileSync("js/animations/scenes.js", "utf8");
const body = scenesSrc.slice(scenesSrc.indexOf("export const SCENES"), scenesSrc.indexOf("/** أسماء الأنيميشنات"));
const keyRe = /^\s{2}(?:"([a-z0-9-]+)"|([a-z0-9-]+)):/gm;
const seen = new Map();
let km;
while ((km = keyRe.exec(body))) {
  const k = km[1] || km[2];
  seen.set(k, (seen.get(k) || 0) + 1);
}
const dups = [...seen.entries()].filter(([, n]) => n > 1);
console.log("sourceKeys=", seen.size, "dups=", dups.map(([k, n]) => `${k}x${n}`).join(",") || "none");

/* محاذاة الشروح */
let gFail = 0;
for (const [key, s] of Object.entries(SCENES)) {
  const words = s.sentence.split(/\s+/).filter(Boolean);
  if (!Array.isArray(s.glosses) || s.glosses.length !== words.length) { console.log(`GLOSS FAIL ${key} words=${words.length} glosses=${s.glosses?.length}`); gFail++; }
}
console.log(gFail ? `GLOSS FAILURES ${gFail}` : "GLOSSES ALL OK");

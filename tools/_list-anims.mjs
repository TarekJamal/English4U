import { readFileSync } from "node:fs";
const d = JSON.parse(readFileSync("data/units.json", "utf8"));
for (const u of d.units.slice(95)) console.log(`${u.id} | ${u.animation_id} | ${u.title_en} | ex: ${u.examples[0].en} | ar: ${u.examples[0].ar}`);

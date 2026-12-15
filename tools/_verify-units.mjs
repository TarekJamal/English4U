import { readFileSync } from "node:fs";
const d = JSON.parse(readFileSync("data/units.json", "utf8"));
const bad = d.units.filter((u) => !u.dialogue?.length || u.exercises.length < 8 || !u.examples || u.examples.length < 4);
console.log("units", d.units.length, "incomplete:", bad.map((u) => u.id).join(",") || "none");
const by = {};
for (const u of d.units) (by[u.section] ??= []).push(u.order);
for (const k in by) console.log(k, by[k].length, Math.min(...by[k]), Math.max(...by[k]));
const s = JSON.parse(readFileSync("data/sections.json", "utf8"));
for (const sec of s.sections) console.log(sec.id, sec.range, sec.available);

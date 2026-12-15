import { readFileSync } from "node:fs";
const s = readFileSync("js/animations/scenes.js", "utf8");
const keys = [...s.matchAll(/^  "?([a-z][a-z0-9-]*)"?: (?:\{|cardsScene\(|twoPanelScene\(|barsScene\()/gm)].map((m) => m[1]);
const seen = new Set();
const dups = [];
for (const k of keys) {
  if (seen.has(k)) dups.push(k);
  seen.add(k);
}
console.log("total keys:", keys.length, "unique:", seen.size);
console.log("duplicate keys:", [...new Set(dups)].join(", ") || "none");

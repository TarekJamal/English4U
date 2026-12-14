import { readFile } from "node:fs/promises";
const r = JSON.parse(await readFile("tools/_shots/motion/app-qa.json", "utf8"));
const bySig = new Map();
for (const [id, x] of Object.entries(r.units)) {
  if (!bySig.has(x.sig)) bySig.set(x.sig, []);
  bySig.get(x.sig).push(id);
}
console.log("duplicates:", JSON.stringify([...bySig.values()].filter((a) => a.length > 1)));
for (const [id, x] of Object.entries(r.units)) {
  console.log(
    id,
    "|",
    x.title.split(" — ")[0],
    "| anims",
    x.anims,
    "active",
    x.active,
    "|",
    x.progress,
    "| errors",
    x.exceptions.length + x.consoleErrors.length + x.badRequests.length
  );
}

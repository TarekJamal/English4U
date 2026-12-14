import { readFileSync } from "node:fs";
const r = JSON.parse(readFileSync("tools/_shots/motion-qa-final.json", "utf8"));
const bad = [];
for (const u of r.units) {
  const ok =
    u.ready &&
    u.navCount === 12 &&
    u.navHasAll &&
    !u.errors.length &&
    !u.finalErrors.length &&
    !u.badRequests.length &&
    !u.finalBad.length &&
    u.images === 0 &&
    u.viewBox === "0 0 400 300" &&
    u.paused === u.animations &&
    u.progress.barNow === "23" &&
    u.end.barNow === "100";
  if (!ok) bad.push(u.unit);
  console.log(
    `unit-${String(u.unit).padStart(2, "0")} | ready=${u.ready} viewBox=${u.viewBox} anims=${u.animations} ` +
      `words=${u.words} progress23=${u.progress.barNow} end100=${u.end.barNow} errors=${u.errors.length + u.finalErrors.length} badReq=${u.badRequests.length + u.finalBad.length}`
  );
}
console.log("manual failures:", JSON.stringify(bad));
console.log("autoplay:", JSON.stringify(r.autoplayTest));
const red = Object.values(r.reduced);
console.log(
  "reduced: static-final",
  red.filter((x) => x.barNow === "100" && x.state.elapsed === 5000).length + "/" + red.length,
  "explicit-motion",
  red.filter((x) => x.afterPlay.state.playing && x.afterPlay.maxTime > 100).length + "/" + red.length
);
console.log("index:", r.index.cards + " cards,", r.index.nav + " nav,", r.index.thumbs + " thumbs, overflow=" + r.index.overflow, "errors=" + (r.indexErrors.length + r.indexBad.length));
console.log("narrow overflow:", Object.values(r.narrow).map((x) => x.overflow).join(","));
console.log("shots:", r.shots.length);

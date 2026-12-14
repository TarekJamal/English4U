/* تحقق التعميم: glosses محاذية للكلمات، hotspots موجودة، cues ضمن المدة */
let failures = 0;
for (let n = 1; n <= 12; n++) {
  const nn = String(n).padStart(2, "0");
  const s = (await import(`../animations/unit-${nn}.js`)).default;
  const html = s.render("P");
  const words = s.sentence.split(/\s+/).filter(Boolean);
  const problems = [];
  if (!Array.isArray(s.glosses) || s.glosses.length !== words.length) {
    problems.push(`glosses=${s.glosses?.length} words=${words.length}`);
  }
  for (const hs of s.hotspots || []) {
    const cls = hs.target.replace(/^\./, "").split(/\s+/)[0];
    if (!html.includes(cls)) problems.push(`hotspot missing: ${hs.target}`);
    if (!hs.gloss) problems.push(`hotspot no gloss: ${hs.target}`);
  }
  if (!(s.hotspots || []).length) problems.push("no hotspots");
  for (const c of s.cues || []) {
    if (!(c.at > 0 && c.at < s.duration)) problems.push(`cue out of range: ${c.at}`);
    if (!["flash", "shake"].includes(c.type)) problems.push(`cue bad type: ${c.type}`);
  }
  if (!(s.cues || []).length) problems.push("no cues");
  const particles = (html.match(/data-particles/g) || []).length;
  console.log(
    `unit-${nn} | words=${words.length} glosses=${s.glosses?.length} hotspots=${s.hotspots?.length} cues=${JSON.stringify(s.cues)} particles=${particles}` +
      (problems.length ? ` | FAIL: ${problems.join("; ")}` : " | OK")
  );
  if (problems.length) failures++;
}
console.log(failures ? `FAILURES: ${failures}` : "ALL OK");

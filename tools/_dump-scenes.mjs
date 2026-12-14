/* استخراج بيانات المشاهد لاختيار الترجمات والنقاط الساخنة والإشارات بدقة */
for (let n = 1; n <= 12; n++) {
  const nn = String(n).padStart(2, "0");
  const mod = await import(`../animations/unit-${nn}.js`);
  const s = mod.default;
  const html = s.render("P");
  const classes = [...new Set([...html.matchAll(/class="([^"]+)"/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean))];
  const words = s.sentence.split(/\s+/).filter(Boolean);
  console.log(`\n=== unit-${nn} | ${s.id} | words=${words.length}: ${words.join(" | ")}`);
  console.log("classes:", classes.join(","));
  console.log(
    "steps:",
    (s.steps || []).map((st) => `${st.at}:${st.target}`).join(" ")
  );
  console.log("hasGlosses:", Array.isArray(s.glosses), "hasHotspots:", Array.isArray(s.hotspots), "hasCues:", Array.isArray(s.cues));
}

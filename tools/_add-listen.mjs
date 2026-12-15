/* توليد تمريني إملاء لكل وحدة من أمثلتها + ربط التمارين ببطاقات SRS عبر cardId */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));
const core = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const correctTextOf = (ex) => {
  if (ex.type === "mcq") return ex.options?.[Number(ex.answer)] || "";
  if (ex.type === "fill") return ex.answers?.[0] || "";
  if (ex.type === "drag") return (ex.tokens || []).join(" ");
  if (ex.type === "listen") return ex.answer || "";
  return "";
};

for (const unit of data.units) {
  const examples = unit.examples || [];
  // 1) ربط التمارين القائمة ببطاقة المثال المناسب
  for (const ex of unit.exercises || []) {
    if (ex.cardId) continue;
    const ct = core(correctTextOf(ex));
    if (ct.length < 3) continue;
    const idx = examples.findIndex((e) => core(e.en).includes(ct));
    if (idx >= 0) ex.cardId = `${unit.id}-ex${idx + 1}`;
  }
  // 2) إضافة تمريني إملاء من أول مثالين إن لم يوجد إملاء لهما بعد
  const existingAnswers = new Set((unit.exercises || []).filter((e) => e.type === "listen").map((e) => e.answer));
  let added = 0;
  examples.slice(0, 2).forEach((example, i) => {
    if (!example?.en || existingAnswers.has(example.en)) return;
    unit.exercises.push({
      id: `${unit.id}e${unit.exercises.length + 1}`,
      type: "listen",
      prompt_ar: "استمع واكتب الجملة كما سمعتها.",
      prompt_en: "Listen and write the sentence.",
      answer: example.en,
      cardId: `${unit.id}-ex${i + 1}`,
      explain_ar: "استمع مرة أخرى إن احتجت، ثم قارن بكتابتك كلمة كلمة.",
      explain_en: "Listen again if you need to, then compare word by word.",
    });
    added++;
  });
  const linked = (unit.exercises || []).filter((e) => e.cardId).length;
  console.log(`${unit.id} | exercises=${unit.exercises.length} listenAdded=${added} linked=${linked}`);
}

writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("written", PATH);

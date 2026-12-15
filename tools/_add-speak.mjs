/* إضافة تمرين نطق واحد لكل وحدة من مثالها الثالث (أو الأول) إن لم يوجد */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));

for (const unit of data.units) {
  unit.exercises = unit.exercises || [];
  if (unit.exercises.some((e) => e.type === "speak")) {
    console.log(`${unit.id} لديه تمرين نطق — تخطي`);
    continue;
  }
  const examples = unit.examples || [];
  const idx = examples.length > 2 ? 2 : 0;
  const target = examples[idx];
  if (!target?.en) { console.log(`${unit.id} بلا أمثلة — تخطي`); continue; }
  unit.exercises.push({
    id: `${unit.id}e${unit.exercises.length + 1}`,
    type: "speak",
    prompt_ar: "اقرأ الجملة بصوت عالٍ كما هي.",
    prompt_en: "Read the sentence aloud.",
    answer: target.en,
    cardId: `${unit.id}-ex${idx + 1}`,
    explain_ar: "اضغط الميكروفون وقل الجملة، أو قيّم نفسك بنزاهة إن لم يدعم جهازك التعرف الصوتي.",
    explain_en: "Tap the microphone and say the sentence, or honestly self-check if your device lacks speech recognition.",
  });
  console.log(`${unit.id} أُضيف تمرين نطق: ${target.en}`);
}
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("written", PATH);

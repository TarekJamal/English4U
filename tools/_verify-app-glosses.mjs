import { SCENES } from "../js/animations/scenes.js";
let fail = 0;
for (const [key, s] of Object.entries(SCENES)) {
  const words = s.sentence.split(/\s+/).filter(Boolean);
  const ok = Array.isArray(s.glosses) && s.glosses.length === words.length;
  console.log(`${key} | words=${words.length} glosses=${s.glosses?.length} ${ok ? "OK" : "FAIL"}`);
  if (!ok) fail++;
}
console.log(fail ? `FAILURES ${fail}` : "ALL OK");

/* إضافة وحدتي Reported Speech وConditionals (نفس قالب الوحدات الحالية) + تفعيل قسميهما */
import { readFileSync, writeFileSync } from "node:fs";

const UNITS_PATH = "data/units.json";
const SECTIONS_PATH = "data/sections.json";
const data = JSON.parse(readFileSync(UNITS_PATH, "utf8"));

const reported = {
  id: "u13",
  order: 13,
  section: "reported-speech",
  title_ar: "الكلام المنقول",
  title_en: "Reported Speech",
  subtitle_ar: "انقل كلام غيرك بلا اقتباس",
  subtitle_en: "Pass on words without quoting",
  level: "B1",
  minutes: 10,
  animation_id: "reported-speech",
  tags: ["reported", "say", "tell", "backshift"],
  explanation_ar:
    "الكلام المنقول ينقل ما قاله شخص آخر دون اقتباس حرفي. مع say نضع الجملة كاملة: She said she was tired. ومع tell نحتاج من أُخبر: He told me that he was late.\n\nالقاعدة الذهبية: الزمن يتراجع خطوة واحدة (backshift): am ← was، are ← were، will ← would، can ← could، والمضارع يصبح ماضياً، والماضي يصبح ماضياً تاماً: have finished ← had finished.\n\nوتتغير الضمائر والأحوال بحسب المتحدث والوقت: I تصبح he/she، وtoday تصبح that day، وnow تصبح then، وhere تصبح there، وtomorrow تصبح the next day.",
  explanation_en:
    "Reported speech passes on what someone else said without direct quoting. With say the clause follows directly: She said she was tired. With tell we need a listener: He told me that he was late.\n\nThe golden rule: the tense steps back one notch (backshift): am to was, are to were, will to would, can to could; the present becomes past, and the past becomes past perfect: have finished to had finished.\n\nPronouns and time words shift with the speaker: I becomes he/she, today becomes that day, now becomes then, here becomes there, and tomorrow becomes the next day.",
  examples: [
    { en: "She said she was tired.", ar: "قالت إنها متعبة.", note_ar: "am ← was مع تغيّر المتحدث.", note_en: "am becomes was as the speaker changes." },
    { en: "He said he would call tomorrow.", ar: "قال إنه سيتصل غداً.", note_ar: "will ← would.", note_en: "will becomes would." },
    { en: "They said they were ready.", ar: "قالوا إنهم جاهزون.", note_ar: "are ← were مع الجمع.", note_en: "are becomes were with a plural subject." },
    { en: "Anna said she had finished.", ar: "قالت آنا إنها أنهت العمل.", note_ar: "الماضي ← الماضي التام.", note_en: "The past becomes the past perfect." },
    { en: "Mark said he could swim.", ar: "قال مارك إنه يستطيع السباحة.", note_ar: "can ← could.", note_en: "can becomes could." },
  ],
  key_points: [
    { ar: "say + جملة كاملة، وtell + من أُخبِر (told me).", en: "say + clause, tell + listener (told me)." },
    { ar: "تراجع الزمن خطوة: am←was وwill←would وcan←could.", en: "Step the tense back: am to was, will to would, can to could." },
    { ar: "الضمائر تتبع المتحدث الجديد: I تصبح he/she.", en: "Pronouns follow the new speaker: I becomes he/she." },
    { ar: "today←that day وnow←then وtomorrow←the next day.", en: "today to that day, now to then, tomorrow to the next day." },
  ],
  exercises: [
    {
      id: "u13e1", type: "mcq",
      prompt_ar: "أكمل: He said he ___ busy.", prompt_en: "Complete: He said he ___ busy.",
      options: ["is", "was", "am", "be"], answer: 1,
      explain_ar: "am تتراجع إلى was عند النقل.", explain_en: "am steps back to was when reported.",
    },
    {
      id: "u13e2", type: "mcq",
      prompt_ar: "أكمل: She said she ___ help us.", prompt_en: "Complete: She said she ___ help us.",
      options: ["will", "would", "helps", "helped"], answer: 1,
      explain_ar: "will تتراجع إلى would.", explain_en: "will steps back to would.",
    },
    {
      id: "u13e3", type: "mcq",
      prompt_ar: "أكمل: He ___ me that he was late.", prompt_en: "Complete: He ___ me that he was late.",
      options: ["told", "tell", "says", "telling"], answer: 0,
      explain_ar: "tell تحتاج مفعولاً (told me) عكس say.", explain_en: "tell needs an object (told me), unlike say.",
    },
    {
      id: "u13e4", type: "fill",
      prompt_ar: "أكمل بالزمن المناسب: They said they ___ ready.", prompt_en: "Complete with the correct tense: They said they ___ ready.",
      answers: ["were"],
      explain_ar: "are تتراجع إلى were مع they.", explain_en: "are steps back to were with they.",
    },
    {
      id: "u13e5", type: "fill",
      prompt_ar: "أكمل بالزمن المناسب: He said he ___ swim.", prompt_en: "Complete with the correct tense: He said he ___ swim.",
      answers: ["could"],
      explain_ar: "can تتراجع إلى could عند النقل.", explain_en: "can steps back to could when reported.",
    },
    {
      id: "u13e6", type: "drag",
      prompt_ar: "رتّب الكلمات لتكوين جملة منقولة صحيحة.", prompt_en: "Put the words in order to make a correct reported sentence.",
      tokens: ["She", "said", "she", "was", "tired."],
      explain_ar: "said ثم الضمير الجديد ثم الفعل المتراجع was.", explain_en: "said, then the new pronoun, then the stepped-back verb was.",
    },
  ],
};

const conditionals = {
  id: "u14",
  order: 14,
  section: "if-wish",
  title_ar: "الجمل الشرطية",
  title_en: "Conditionals",
  subtitle_ar: "إذا... فماذا يحدث؟",
  subtitle_en: "If... then what happens?",
  level: "B1",
  minutes: 10,
  animation_id: "conditionals",
  tags: ["conditionals", "if", "wish", "zero", "first", "second"],
  explanation_ar:
    "الجملة الشرطية طرفان: شرط بـ if ونتيجة. صفر: حقائق دائمة، مضارع في الطرفين: If you heat ice, it melts. الأول: احتمال حقيقي في المستقبل، مضارع + will: If it rains, we will stay home. الثاني: خيال أو احتمال بعيد في الحاضر، ماضٍ + would: If I were rich, I would travel.\n\nانتبه: مع الثاني نستخدم were لكل الأشخاص (If I were you). والثالث للماضي الذي لم يحدث: If she had studied, she would have passed.\n\nومع wish نعبّر عن رغبة مخالفة للواقع: I wish I knew the answer (أتمنى لو عرفت).",
  explanation_en:
    "A conditional has two parts: a condition with if and a result. Zero: permanent facts, present in both parts: If you heat ice, it melts. First: a real future possibility, present + will: If it rains, we will stay home. Second: imagination or a remote present possibility, past + would: If I were rich, I would travel.\n\nNote: in the second conditional we use were for every person (If I were you). The third is for an unreal past: If she had studied, she would have passed.\n\nWith wish we express a hope against reality: I wish I knew the answer.",
  examples: [
    { en: "If you heat ice, it melts.", ar: "إذا سخّنتَ الثلج ذاب.", note_ar: "صفر: حقيقة دائمة، مضارع في الطرفين.", note_en: "Zero conditional: a permanent fact, present in both parts." },
    { en: "If it rains tomorrow, we will stay at home.", ar: "إذا أمطرت غداً سنبقى في البيت.", note_ar: "الأول: احتمال حقيقي في المستقبل.", note_en: "First conditional: a real future possibility." },
    { en: "If I were rich, I would travel the world.", ar: "لو كنت غنياً لسافرت حول العالم.", note_ar: "الثاني: خيال في الحاضر بـ were وwould.", note_en: "Second conditional: present imagination with were and would." },
    { en: "If she had studied, she would have passed.", ar: "لو ذاكرت لنجحت.", note_ar: "الثالث: ماضٍ لم يحدث.", note_en: "Third conditional: an unreal past." },
    { en: "I wish I knew the answer.", ar: "ليتني أعرف الإجابة.", note_ar: "wish + ماضٍ لرغبة مخالفة للواقع.", note_en: "wish + past for a hope against reality." },
  ],
  key_points: [
    { ar: "صفر للحقائق: مضارع + مضارع (it melts).", en: "Zero for facts: present + present (it melts)." },
    { ar: "الأول لاحتمال حقيقي: مضارع + will.", en: "First for a real possibility: present + will." },
    { ar: "الثاني للخيال: ماضٍ (were) + would.", en: "Second for imagination: past (were) + would." },
    { ar: "الثالث لماضٍ لم يحدث: had + would have.", en: "Third for an unreal past: had + would have." },
  ],
  exercises: [
    {
      id: "u14e1", type: "mcq",
      prompt_ar: "أكمل (حقيقة علمية): If you heat water to 100°, it ___.", prompt_en: "Complete (a scientific fact): If you heat water to 100°, it ___.",
      options: ["boils", "will boil", "would boil", "boil"], answer: 0,
      explain_ar: "الحقائق الدائمة: مضارع في الطرفين.", explain_en: "Permanent facts take the present in both parts.",
    },
    {
      id: "u14e2", type: "mcq",
      prompt_ar: "أكمل (احتمال حقيقي): If it rains, we ___ at home.", prompt_en: "Complete (a real possibility): If it rains, we ___ at home.",
      options: ["stay", "would stay", "will stay", "stayed"], answer: 2,
      explain_ar: "الشرط الأول: مضارع بعد if ثم will في النتيجة.", explain_en: "First conditional: present after if, then will in the result.",
    },
    {
      id: "u14e3", type: "mcq",
      prompt_ar: "أكمل (نصيحة خيالية): If I ___ you, I would apologize.", prompt_en: "Complete (imaginary advice): If I ___ you, I would apologize.",
      options: ["am", "was", "were", "be"], answer: 2,
      explain_ar: "في الثاني نستخدم were مع جميع الأشخاص.", explain_en: "In the second conditional we use were for every person.",
    },
    {
      id: "u14e4", type: "fill",
      prompt_ar: "أكمل: If she studied harder, she ___ pass the exam.", prompt_en: "Complete: If she studied harder, she ___ pass the exam.",
      answers: ["would"],
      explain_ar: "ماضٍ في الشرط يعني would في النتيجة (ثاني).", explain_en: "A past condition takes would in the result (second conditional).",
    },
    {
      id: "u14e5", type: "fill",
      prompt_ar: "أكمل: If they ___ early, they will catch the bus.", prompt_en: "Complete: If they ___ early, they will catch the bus.",
      answers: ["leave"],
      explain_ar: "بعد if في الأول يأتي المضارع البسيط leave.", explain_en: "After if in the first conditional comes the present simple: leave.",
    },
    {
      id: "u14e6", type: "drag",
      prompt_ar: "رتّب الكلمات لتكوين جملة شرطية صحيحة.", prompt_en: "Put the words in order to make a correct conditional sentence.",
      tokens: ["If", "it", "rains,", "we", "will", "stay."],
      explain_ar: "شرط بمضارع (rains) ثم نتيجة بـ will.", explain_en: "A present condition (rains), then a will result.",
    },
  ],
};

const byId = new Map(data.units.map((u) => [u.id, u]));
for (const unit of [reported, conditionals]) {
  if (byId.has(unit.id)) {
    console.log(`${unit.id} موجودة مسبقاً — تخطي`);
  } else {
    data.units.push(unit);
    console.log(`${unit.id} أُضيفت (${unit.exercises.length} تمارين)`);
  }
}
data.units.sort((a, b) => a.order - b.order);
writeFileSync(UNITS_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");

const sectionsDoc = JSON.parse(readFileSync(SECTIONS_PATH, "utf8"));
for (const s of sectionsDoc.sections || []) {
  if (s.id === "reported-speech" || s.id === "if-wish") s.available = true;
}
writeFileSync(SECTIONS_PATH, JSON.stringify(sectionsDoc, null, 2) + "\n", "utf8");
console.log("sections updated:", sectionsDoc.sections.filter((s) => s.available).map((s) => s.id).join(","));

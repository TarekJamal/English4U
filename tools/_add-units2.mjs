/* إضافة الوحدات الخمس المتبقية من المنهج المخطط: أسئلة، -ing/to، ضمائر، ربط وجر، أفعال مركبة */
import { readFileSync, writeFileSync } from "node:fs";

const UNITS_PATH = "data/units.json";
const SECTIONS_PATH = "data/sections.json";
const data = JSON.parse(readFileSync(UNITS_PATH, "utf8"));

const NEW_UNITS = [
  {
    id: "u15",
    order: 15,
    section: "questions",
    title_ar: "الأسئلة",
    title_en: "Questions",
    subtitle_ar: "اسأل بالترتيب الصحيح",
    subtitle_en: "Ask in the right order",
    level: "A2",
    minutes: 9,
    animation_id: "questions",
    tags: ["questions", "wh", "auxiliary", "inversion"],
    explanation_ar:
      "السؤال الإنجليزي يعكس ترتيب الفاعل والفعل المساعد: Where do you live? وWhat are you doing؟ القالب: كلمة السؤال (Wh) ثم الفعل المساعد do/does/is/are ثم الفاعل ثم الفعل الأصلي.\n\nأسئلة Yes/No تبدأ بالمساعد نفسه: Do you like coffee? — Yes, I do. والجواب المختصر يعيد المساعد فقط: No, she isn't.\n\nكلمات Wh الأساسية: what (ماذا)، where (أين)، when (متى)، why (لماذا)، who (من)، how (كيف) وhow many/much للعدد والكمية.",
    explanation_en:
      "An English question inverts the subject and the auxiliary: Where do you live? and What are you doing? The pattern is: question word (Wh) + auxiliary do/does/is/are + subject + main verb.\n\nYes/No questions start with the auxiliary itself: Do you like coffee? — Yes, I do. Short answers reuse only the auxiliary: No, she isn't.\n\nCore Wh words: what, where, when, why, who, how, and how many/much for number and amount.",
    examples: [
      { en: "Where do you live?", ar: "أين تعيش؟", note_ar: "Where + do + فاعل + فعل.", note_en: "Where + do + subject + verb." },
      { en: "What are you doing now?", ar: "ماذا تفعل الآن؟", note_ar: "سؤال مستمر: Wh + are + فاعل + ing.", note_en: "Continuous question: Wh + are + subject + verb-ing." },
      { en: "Do you like coffee? — Yes, I do.", ar: "هل تحب القهوة؟ — نعم.", note_ar: "جواب مختصر يعيد المساعد do.", note_en: "A short answer repeats the auxiliary do." },
      { en: "How many books do you have?", ar: "كم كتاباً لديك؟", note_ar: "how many للعدد القابل للعد.", note_en: "how many for countable numbers." },
      { en: "Why are you late?", ar: "لماذا تأخرت؟", note_ar: "Why + are + فاعل + صفة.", note_en: "Why + are + subject + adjective." },
    ],
    key_points: [
      { ar: "قالب السؤال: Wh + مساعد + فاعل + فعل أصلي.", en: "Question pattern: Wh + auxiliary + subject + main verb." },
      { ar: "أسئلة نعم/لا تبدأ بالمساعد: Do you…?", en: "Yes/No questions start with the auxiliary: Do you…?" },
      { ar: "الجواب المختصر يعيد المساعد فقط: Yes, I do.", en: "Short answers repeat only the auxiliary: Yes, I do." },
      { ar: "how many للعدد وhow much للكمية غير القابلة للعد.", en: "how many for numbers, how much for amounts." },
    ],
    exercises: [
      { id: "u15e1", type: "mcq", prompt_ar: "أكمل: Where ___ you live?", prompt_en: "Complete: Where ___ you live?", options: ["do", "does", "are", "is"], answer: 0, explain_ar: "مع you نستخدم do في السؤال البسيط.", explain_en: "With you we use do in a simple question." },
      { id: "u15e2", type: "mcq", prompt_ar: "أكمل: ___ you tired?", prompt_en: "Complete: ___ you tired?", options: ["Do", "Are", "Does", "Is"], answer: 1, explain_ar: "سؤال بحالة Are you + صفة.", explain_en: "A state question takes Are you + adjective." },
      { id: "u15e3", type: "fill", prompt_ar: "أكمل: What ___ you doing now?", prompt_en: "Complete: What ___ you doing now?", answers: ["are"], explain_ar: "سؤال مضارع مستمر: are you doing.", explain_en: "A continuous question: are you doing." },
      { id: "u15e4", type: "fill", prompt_ar: "أكمل: How ___ books are there?", prompt_en: "Complete: How ___ books are there?", answers: ["many"], explain_ar: "books عدد قابل للعد ← many.", explain_en: "books is countable, so many." },
      { id: "u15e5", type: "mcq", prompt_ar: "أكمل الجواب المختصر: Is she ready? — No, she ___.", prompt_en: "Complete the short answer: Is she ready? — No, she ___.", options: ["isn't", "is", "aren't", "don't"], answer: 0, explain_ar: "الجواب المختصر يعيد المساعد منفياً: isn't.", explain_en: "Short answers repeat the auxiliary negated: isn't." },
      { id: "u15e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين سؤال صحيح.", prompt_en: "Put the words in order to make a correct question.", tokens: ["Where", "do", "you", "live?"], explain_ar: "Wh ثم المساعد ثم الفاعل ثم الفعل.", explain_en: "Wh word, then auxiliary, then subject, then verb." },
    ],
  },
  {
    id: "u16",
    order: 16,
    section: "ing-to",
    title_ar: "-ing و to",
    title_en: "-ing and to",
    subtitle_ar: "ماذا يتبع الفعل؟",
    subtitle_en: "What follows the verb?",
    level: "B1",
    minutes: 9,
    animation_id: "ing-to",
    tags: ["gerund", "infinitive", "ing", "to-infinitive"],
    explanation_ar:
      "بعض الأفعال يتبعها فعل بصيغة -ing (gerund): enjoy, finish, avoid, mind, keep — مثل: I enjoy reading.\n\nوأفعال أخرى يتبعها to + فعل (infinitive): want, need, decide, hope, plan — مثل: She wants to learn English.\n\nبعض الأفعال تقبل الصيغتين بمعانٍ متقاربة مثل like وlove وstart، لكن enjoy وwant من أكثر الأخطاء شيوعاً لأنهما لا تقبلان إلا صيغة واحدة.",
    explanation_en:
      "Some verbs are followed by the -ing form (gerund): enjoy, finish, avoid, mind, keep — for example I enjoy reading.\n\nOther verbs take to + verb (infinitive): want, need, decide, hope, plan — for example She wants to learn English.\n\nA few verbs accept both with similar meanings, like like, love and start, but enjoy and want are among the most common mistakes because each allows only one form.",
    examples: [
      { en: "I enjoy reading.", ar: "أستمتع بالقراءة.", note_ar: "enjoy يتبعها -ing دائماً.", note_en: "enjoy is always followed by -ing." },
      { en: "She wants to learn English.", ar: "تريد أن تتعلم الإنجليزية.", note_ar: "want يتبعها to + فعل.", note_en: "want is followed by to + verb." },
      { en: "He decided to stay home.", ar: "قرر أن يبقى في البيت.", note_ar: "decide + to.", note_en: "decide + to." },
      { en: "They finished eating.", ar: "أنهوا الأكل.", note_ar: "finish + -ing.", note_en: "finish + -ing." },
      { en: "I like to swim in the morning.", ar: "أحب أن أسبح صباحاً.", note_ar: "like تقبل الصيغتين.", note_en: "like accepts both forms." },
    ],
    key_points: [
      { ar: "enjoy وfinish وavoid يتبعها -ing.", en: "enjoy, finish and avoid take -ing." },
      { ar: "want وneed وdecide وhope يتبعها to.", en: "want, need, decide and hope take to." },
      { ar: "like وlove تقبلان الصيغتين غالباً.", en: "like and love usually accept both forms." },
      { ar: "احفظ الفعل مع صيغته كوحدة واحدة.", en: "Learn each verb together with its form." },
    ],
    exercises: [
      { id: "u16e1", type: "mcq", prompt_ar: "أكمل: I enjoy ___.", prompt_en: "Complete: I enjoy ___.", options: ["reading", "to read", "read", "reads"], answer: 0, explain_ar: "enjoy يتبعها -ing: reading.", explain_en: "enjoy is followed by -ing: reading." },
      { id: "u16e2", type: "mcq", prompt_ar: "أكمل: She wants ___ English.", prompt_en: "Complete: She wants ___ English.", options: ["learn", "to learn", "learning", "learns"], answer: 1, explain_ar: "want يتبعها to + فعل: to learn.", explain_en: "want is followed by to + verb: to learn." },
      { id: "u16e3", type: "fill", prompt_ar: "أكمل: He decided ___ stay home.", prompt_en: "Complete: He decided ___ stay home.", answers: ["to"], explain_ar: "decide يتبعها to.", explain_en: "decide is followed by to." },
      { id: "u16e4", type: "fill", prompt_ar: "أكمل: He avoids ___ mistakes.", prompt_en: "Complete: He avoids ___ mistakes.", answers: ["making"], explain_ar: "avoid يتبعها -ing: making.", explain_en: "avoid takes -ing: making." },
      { id: "u16e5", type: "mcq", prompt_ar: "أكمل: I hope ___ the exam.", prompt_en: "Complete: I hope ___ the exam.", options: ["pass", "passing", "to pass", "passes"], answer: 2, explain_ar: "hope يتبعها to + فعل.", explain_en: "hope is followed by to + verb." },
      { id: "u16e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "want", "to", "learn", "English."], explain_ar: "want ثم to ثم الفعل learn.", explain_en: "want, then to, then the verb learn." },
    ],
  },
  {
    id: "u17",
    order: 17,
    section: "pronouns",
    title_ar: "الضمائر والمحدّدات",
    title_en: "Pronouns & Determiners",
    subtitle_ar: "some وany وmuch وmany",
    subtitle_en: "some, any, much and many",
    level: "A2",
    minutes: 9,
    animation_id: "pronouns",
    tags: ["some", "any", "much", "many", "quantifiers"],
    explanation_ar:
      "some نستخدمها في الجمل المثبتة: I have some money. وany في الأسئلة والنفي: Do you have any money? وI don't have any money.\n\nmuch للأسماء غير القابلة للعد (water, money, time): much water. وmany للأسماء القابلة للعد (books, friends): many books.\n\nوa lot of تناسب الصيغتين في الجمل العادية: a lot of money / a lot of books.",
    explanation_en:
      "We use some in affirmative sentences: I have some money. And any in questions and negatives: Do you have any money? and I don't have any money.\n\nmuch goes with uncountable nouns (water, money, time): much water. And many with countable nouns (books, friends): many books.\n\nAnd a lot of works with both in ordinary sentences: a lot of money / a lot of books.",
    examples: [
      { en: "I have some money.", ar: "لديّ بعض المال.", note_ar: "some في جملة مثبتة.", note_en: "some in an affirmative sentence." },
      { en: "Do you have any money?", ar: "هل لديك أي مال؟", note_ar: "any في سؤال.", note_en: "any in a question." },
      { en: "There isn't much water.", ar: "ليس هناك ماء كثير.", note_ar: "much مع غير القابل للعد.", note_en: "much with uncountables." },
      { en: "She has many friends.", ar: "لديها أصدقاء كثيرون.", note_ar: "many مع القابل للعد.", note_en: "many with countable nouns." },
      { en: "I need a little milk.", ar: "أحتاج قليلاً من الحليب.", note_ar: "a little لكمية صغيرة غير قابلة للعد.", note_en: "a little for a small uncountable amount." },
    ],
    key_points: [
      { ar: "some للمثبت، وany للسؤال والنفي.", en: "some for affirmatives, any for questions and negatives." },
      { ar: "much لغير القابل للعد، وmany للقابل للعد.", en: "much for uncountables, many for countables." },
      { ar: "a lot of تناسب النوعين.", en: "a lot of works with both kinds." },
      { ar: "اسأل: أعدّ الشيء أم أزنه؟ لتختار much/many.", en: "Ask: can I count it? to choose much or many." },
    ],
    exercises: [
      { id: "u17e1", type: "mcq", prompt_ar: "أكمل: I need ___ help.", prompt_en: "Complete: I need ___ help.", options: ["some", "any", "much", "many"], answer: 0, explain_ar: "جملة مثبتة ← some.", explain_en: "An affirmative sentence takes some." },
      { id: "u17e2", type: "mcq", prompt_ar: "أكمل: How ___ books do you have?", prompt_en: "Complete: How ___ books do you have?", options: ["much", "many", "some", "any"], answer: 1, explain_ar: "books قابل للعد ← many.", explain_en: "books is countable, so many." },
      { id: "u17e3", type: "fill", prompt_ar: "أكمل: There isn't ___ time.", prompt_en: "Complete: There isn't ___ time.", answers: ["much"], explain_ar: "time غير قابل للعد ← much.", explain_en: "time is uncountable, so much." },
      { id: "u17e4", type: "fill", prompt_ar: "أكمل: She has ___ friends.", prompt_en: "Complete: She has ___ friends.", answers: ["many"], explain_ar: "friends قابلون للعد ← many.", explain_en: "friends is countable, so many." },
      { id: "u17e5", type: "mcq", prompt_ar: "أكمل: I have ___ money in my bag.", prompt_en: "Complete: I have ___ money in my bag.", options: ["some", "any", "many", "a few"], answer: 0, explain_ar: "money غير قابل للعد ومثبت ← some.", explain_en: "money is uncountable and affirmative, so some." },
      { id: "u17e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين سؤال صحيح.", prompt_en: "Put the words in order to make a correct question.", tokens: ["Do", "you", "have", "any", "money?"], explain_ar: "سؤال بـ any: Do you have any money?", explain_en: "A question with any: Do you have any money?" },
    ],
  },
  {
    id: "u18",
    order: 18,
    section: "conjunctions",
    title_ar: "حروف الربط والجر",
    title_en: "Conjunctions & Prepositions",
    subtitle_ar: "اربط الجمل بدقة",
    subtitle_en: "Link sentences precisely",
    level: "A2",
    minutes: 9,
    animation_id: "conjunctions",
    tags: ["conjunctions", "because", "but", "so", "prepositions"],
    explanation_ar:
      "حروف الربط تصل الجمل: because للسبب (It rained because the sky was dark)، وso للنتيجة (It rained, so we stayed home)، وbut للتعارض (She tried hard but she failed)، وwhen/while للزمان.\n\nوحروف الجر للزمان والمكان: in (in Cairo, in the morning, in summer)، وat (at five, at home, at night)، وon (on Friday, on the table).",
    explanation_en:
      "Conjunctions link sentences: because for a reason (It rained because the sky was dark), so for a result (It rained, so we stayed home), but for contrast (She tried hard but she failed), and when/while for time.\n\nPrepositions handle time and place: in (in Cairo, in the morning, in summer), at (at five, at home, at night), and on (on Friday, on the table).",
    examples: [
      { en: "It rained, so we stayed home.", ar: "أمطرت، فبقينا في البيت.", note_ar: "so للنتيجة.", note_en: "so for a result." },
      { en: "I was tired because I worked late.", ar: "كنت متعباً لأنني عملت متأخراً.", note_ar: "because للسبب.", note_en: "because for a reason." },
      { en: "She tried hard but she failed.", ar: "حاولت بجد لكنها فشلت.", note_ar: "but للتعارض.", note_en: "but for contrast." },
      { en: "The meeting is at five.", ar: "الاجتماع في الخامسة.", note_ar: "at للوقت المحدد.", note_en: "at for a specific time." },
      { en: "We play football on Fridays.", ar: "نلعب الكرة أيام الجمعة.", note_ar: "on للأيام.", note_en: "on for days." },
    ],
    key_points: [
      { ar: "because للسبب وso للنتيجة وbut للتعارض.", en: "because for reason, so for result, but for contrast." },
      { ar: "in للشهور والصباح والأماكن الكبيرة.", en: "in for months, mornings and big places." },
      { ar: "at للساعات وat home/at night.", en: "at for clock times, at home, at night." },
      { ar: "on للأيام والتواريخ والأسطح.", en: "on for days, dates and surfaces." },
    ],
    exercises: [
      { id: "u18e1", type: "mcq", prompt_ar: "أكمل: It rained, ___ we stayed home.", prompt_en: "Complete: It rained, ___ we stayed home.", options: ["because", "so", "but", "when"], answer: 1, explain_ar: "المطر سبب والبقاء نتيجة ← so.", explain_en: "Rain is the cause and staying is the result, so." },
      { id: "u18e2", type: "mcq", prompt_ar: "أكمل: The meeting is ___ 5 p.m.", prompt_en: "Complete: The meeting is ___ 5 p.m.", options: ["in", "at", "on", "to"], answer: 1, explain_ar: "مع الساعة نستخدم at.", explain_en: "With clock times we use at." },
      { id: "u18e3", type: "fill", prompt_ar: "أكمل: I stayed home ___ it rained.", prompt_en: "Complete: I stayed home ___ it rained.", answers: ["because"], explain_ar: "المطر هو السبب ← because.", explain_en: "The rain is the reason, so because." },
      { id: "u18e4", type: "fill", prompt_ar: "أكمل: We travel ___ summer.", prompt_en: "Complete: We travel ___ summer.", answers: ["in"], explain_ar: "مع الفصول نستخدم in.", explain_en: "With seasons we use in." },
      { id: "u18e5", type: "mcq", prompt_ar: "أكمل: We play football ___ Fridays.", prompt_en: "Complete: We play football ___ Fridays.", options: ["in", "at", "on", "to"], answer: 2, explain_ar: "مع أيام الأسبوع نستخدم on.", explain_en: "With days of the week we use on." },
      { id: "u18e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["It", "rained,", "so", "we", "stayed", "home."], explain_ar: "سبب ثم so ثم نتيجة.", explain_en: "Cause, then so, then the result." },
    ],
  },
  {
    id: "u19",
    order: 19,
    section: "phrasal-verbs",
    title_ar: "الأفعال المركبة",
    title_en: "Phrasal Verbs",
    subtitle_ar: "فعل + حرف = معنى جديد",
    subtitle_en: "Verb + particle = new meaning",
    level: "B1",
    minutes: 10,
    animation_id: "phrasal-verbs",
    tags: ["phrasal verbs", "get up", "look after", "turn off"],
    explanation_ar:
      "الفعل المركب = فعل + حرف جر (up, down, off, after...) يصنع معنى جديداً لا يمكن توقعه من الأجزاء: get up يعني يستيقظ، وlook after يعني يعتني بـ.\n\nبعض الأفعال المركبة قابلة للفصل: turn off the light = turn the light off، كما في: Turn down the music. لكن إذا كان المفعول ضميراً فلا نفصل أبداً: turn it off (لا turn off it).\n\nأشهرها في الحوار اليومي: get up, sit down, look after, put off (يؤجل), take after (يشبه).",
    explanation_en:
      "A phrasal verb is a verb + particle (up, down, off, after...) making a new meaning you cannot guess from the parts: get up means wake up, and look after means take care of.\n\nSome phrasal verbs are separable: turn off the light = turn the light off, as in Turn down the music. But with a pronoun object we never separate: turn it off (not turn off it).\n\nThe most common in daily talk: get up, sit down, look after, put off (postpone), take after (resemble).",
    examples: [
      { en: "I get up at six.", ar: "أستيقظ في السادسة.", note_ar: "get up = يستيقظ.", note_en: "get up means wake up." },
      { en: "Please look after the house.", ar: "اعتنِ بالبيت من فضلك.", note_ar: "look after = يعتني بـ.", note_en: "look after means take care of." },
      { en: "Turn down the music.", ar: "اخفض صوت الموسيقى.", note_ar: "turn down = يخفض.", note_en: "turn down means make quieter." },
      { en: "Put off the meeting until Monday.", ar: "أجّل الاجتماع حتى الاثنين.", note_ar: "put off = يؤجل.", note_en: "put off means postpone." },
      { en: "She takes after her mother.", ar: "هي تشبه أمها.", note_ar: "take after = يشبه.", note_en: "take after means resemble." },
    ],
    key_points: [
      { ar: "الفعل المركب معنى واحد جديد لا يُجزَّأ.", en: "A phrasal verb is one new meaning, not parts." },
      { ar: "get up يستيقظ وlook after يعتني بـ.", en: "get up is wake up, look after is take care of." },
      { ar: "مع الضمير لا نفصل: turn it off.", en: "With pronouns never separate: turn it off." },
      { ar: "put off يؤجل وtake after يشبه.", en: "put off postpones, take after resembles." },
    ],
    exercises: [
      { id: "u19e1", type: "mcq", prompt_ar: "أكمل: I get ___ at six.", prompt_en: "Complete: I get ___ at six.", options: ["up", "off", "on", "after"], answer: 0, explain_ar: "get up تعني يستيقظ.", explain_en: "get up means wake up." },
      { id: "u19e2", type: "mcq", prompt_ar: "أكمل: Please look ___ the house.", prompt_en: "Complete: Please look ___ the house.", options: ["up", "after", "off", "down"], answer: 1, explain_ar: "look after تعني يعتني بـ.", explain_en: "look after means take care of." },
      { id: "u19e3", type: "fill", prompt_ar: "أكمل: Please turn ___ the light.", prompt_en: "Complete: Please turn ___ the light.", answers: ["off"], explain_ar: "turn off يعني يطفئ.", explain_en: "turn off means switch off." },
      { id: "u19e4", type: "fill", prompt_ar: "أكمل: We put ___ the meeting.", prompt_en: "Complete: We put ___ the meeting.", answers: ["off"], explain_ar: "put off تعني يؤجل.", explain_en: "put off means postpone." },
      { id: "u19e5", type: "mcq", prompt_ar: "أكمل: She takes ___ her mother.", prompt_en: "Complete: She takes ___ her mother.", options: ["off", "up", "after", "down"], answer: 2, explain_ar: "take after تعني يشبه.", explain_en: "take after means resemble." },
      { id: "u19e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["Please", "look", "after", "the", "house."], explain_ar: "look after وحدة واحدة بمعنى يعتني بـ.", explain_en: "look after is one unit meaning take care of." },
    ],
  },
];

const existing = new Map(data.units.map((u) => [u.id, u]));
for (const unit of NEW_UNITS) {
  if (existing.has(unit.id)) console.log(`${unit.id} موجودة — تخطي`);
  else { data.units.push(unit); console.log(`${unit.id} أُضيفت`); }
}
data.units.sort((a, b) => a.order - b.order);
writeFileSync(UNITS_PATH, JSON.stringify(data, null, 2) + "\n", "utf8");

const sectionsDoc = JSON.parse(readFileSync(SECTIONS_PATH, "utf8"));
for (const s of sectionsDoc.sections || []) {
  if (["questions", "ing-to", "pronouns", "conjunctions", "phrasal-verbs"].includes(s.id)) s.available = true;
}
writeFileSync(SECTIONS_PATH, JSON.stringify(sectionsDoc, null, 2) + "\n", "utf8");
console.log("units:", data.units.length, "| sections available:", sectionsDoc.sections.filter((s) => s.available).map((s) => s.id).join(","));
